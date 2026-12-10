"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { formatNumber, loadOnce, valid } from "#shared/core";
import { CopyButton, DataTable, Field, Results, Tabs, Toggle, useUrlState } from "#shared/ui";
import {
  calculatePackingMaterials,
  compareMoverQuotes,
  estimateMoveVolume,
  movingCost,
  type MoverQuote,
  type MoveVolumeInputs,
} from "../../lib/life-cost/life";
import { defaultsForCurrency, formatMoney, type CurrencyCode } from "../../lib/life-cost/money";
import { CurrencyToolbar, useMoneyPrefs } from "../_components/life-cost/CurrencyToolbar";

const loadCharts = loadOnce(() => import("../_components/life-cost/Charts"));
const loadPresets = loadOnce(() => import("../../lib/life-cost/presets"));
const loadChecklist = loadOnce(() => import("./ChecklistPanel"));

const LazyDonutChart = lazy(() => loadCharts().then((m) => ({ default: m.DonutChart })));
const LazyChecklistPanel = lazy(() => loadChecklist().then((m) => ({ default: m.ChecklistPanel })));

type MovingForm = {
  distance: string;
  truckPerDay: string;
  truckDays: string;
  efficiency: string;
  fuelPrice: string;
  movers: string;
  hours: string;
  moverRate: string;
  packing: string;
  storagePerMonth: string;
  storageMonths: string;
  insurance: string;
  cleaning: string;
  other: string;
};

function defaultMovingForm(code: CurrencyCode): MovingForm {
  const d = defaultsForCurrency(code).moving;
  return {
    distance: "40",
    truckPerDay: String(d.truckPerDay),
    truckDays: "1",
    efficiency: "7",
    fuelPrice: String(d.fuelPrice),
    movers: "3",
    hours: "6",
    moverRate: String(d.moverRate),
    packing: String(d.packing),
    storagePerMonth: String(d.storagePerMonth),
    storageMonths: "0",
    insurance: String(d.insurance),
    cleaning: String(d.cleaning),
    other: String(d.other),
  };
}

function defaultQuotes(code: CurrencyCode): MoverQuote[] {
  const d = defaultsForCurrency(code).moving;
  return [
    { id: "q1", name: "Mover A (Local Van)", baseFee: d.truckPerDay, labourFee: d.moverRate * 18, packingFee: d.packing, insuranceFee: 0, extraFee: 0 },
    { id: "q2", name: "Mover B (Full Service)", baseFee: Math.round(d.truckPerDay * 1.25), labourFee: d.moverRate * 16, packingFee: Math.round(d.packing * 0.8), insuranceFee: Math.round(d.packing * 0.3), extraFee: 0 },
    { id: "q3", name: "Mover C (Budget)", baseFee: Math.round(d.truckPerDay * 0.9), labourFee: d.moverRate * 15, packingFee: d.packing, insuranceFee: 0, extraFee: d.other },
  ];
}

const URL_DEFAULTS = { ds: "", tp: "", td: "", mv: "", hr: "", mr: "", pk: "" };

export function Tool() {
  const { prefs, setCurrency, setGrouping } = useMoneyPrefs();
  const [urlParams, setUrlParams] = useUrlState(URL_DEFAULTS);
  const [dirty, setDirty] = useState(false);

  const [form, setForm] = useState<MovingForm>(() => {
    const base = defaultMovingForm(prefs.currency);
    return {
      ...base,
      distance: urlParams.ds || base.distance,
      truckPerDay: urlParams.tp || base.truckPerDay,
      truckDays: urlParams.td || base.truckDays,
      movers: urlParams.mv || base.movers,
      hours: urlParams.hr || base.hours,
      moverRate: urlParams.mr || base.moverRate,
      packing: urlParams.pk || base.packing,
    };
  });

  const [volume, setVolume] = useState<MoveVolumeInputs>({
    bedrooms: 2,
    livingRooms: 1,
    kitchen: true,
    diningRoom: false,
    studyOrStore: 0,
    sofas: 1,
    beds: 2,
    wardrobes: 2,
    appliances: 2,
  });

  const [packPrices, setPackPrices] = useState(() => {
    const d = defaultsForCurrency(prefs.currency).moving;
    return {
      smallBox: d.boxSmallPrice,
      mediumBox: d.boxMediumPrice,
      largeBox: d.boxLargePrice,
      tapeRoll: d.tapeRollPrice,
      bubbleWrapRoll: d.bubbleWrapPrice,
    };
  });

  const [quotes, setQuotes] = useState<MoverQuote[]>(() => defaultQuotes(prefs.currency));

  const hasUrlOverrides = Object.values(urlParams).some(Boolean);
  useEffect(() => {
    if (!dirty && !hasUrlOverrides) {
      setForm(defaultMovingForm(prefs.currency));
      const d = defaultsForCurrency(prefs.currency).moving;
      setPackPrices({
        smallBox: d.boxSmallPrice,
        mediumBox: d.boxMediumPrice,
        largeBox: d.boxLargePrice,
        tapeRoll: d.tapeRollPrice,
        bubbleWrapRoll: d.bubbleWrapPrice,
      });
      setQuotes(defaultQuotes(prefs.currency));
    }
  }, [prefs.currency, dirty, hasUrlOverrides]);

  const update = (key: keyof MovingForm, value: string) => {
    setDirty(true);
    setForm((p) => ({ ...p, [key]: value }));
  };

  const applyHomePreset = async (presetId: string) => {
    const mod = await loadPresets();
    const found = mod.HOME_SIZE_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setVolume({ ...found.volume });
    const est = estimateMoveVolume(found.volume);
    const d = defaultsForCurrency(prefs.currency).moving;
    const truckMult =
      est.vehicle.id === "pickup" ? 0.6 : est.vehicle.id === "shehzore" ? 1 : est.vehicle.id === "container20" ? 1.8 : 2.6;
    setDirty(true);
    setForm((p) => ({
      ...p,
      truckPerDay: String(Math.round(d.truckPerDay * truckMult)),
      movers: est.vehicle.id === "pickup" ? "2" : est.vehicle.id === "shehzore" ? "3" : "5",
      hours: est.vehicle.id === "pickup" ? "4" : est.vehicle.id === "shehzore" ? "6" : "9",
    }));
  };

  const applyRoutePreset = (distanceKm: number, days: number) => {
    setDirty(true);
    setForm((p) => ({
      ...p,
      distance: String(distanceKm),
      truckDays: String(days),
    }));
  };

  const handleReset = () => {
    setDirty(false);
    setForm(defaultMovingForm(prefs.currency));
    setQuotes(defaultQuotes(prefs.currency));
    setUrlParams(URL_DEFAULTS);
  };

  const saveToUrl = () => {
    setUrlParams({
      ds: form.distance,
      tp: form.truckPerDay,
      td: form.truckDays,
      mv: form.movers,
      hr: form.hours,
      mr: form.moverRate,
      pk: form.packing,
    });
  };

  const num = (s: string) => (s.trim() === "" ? NaN : Number(s));
  const vals = [
    num(form.distance), num(form.truckPerDay), num(form.truckDays), num(form.efficiency),
    num(form.fuelPrice), num(form.movers), num(form.hours), num(form.moverRate),
    num(form.packing), num(form.storagePerMonth), num(form.storageMonths),
    num(form.insurance), num(form.cleaning), num(form.other),
  ];
  const [
    distance, truckPerDay, truckDays, efficiency, fuelPrice, movers, hours, moverRate,
    packing, storagePerMonth, storageMonths, insurance, cleaning, other,
  ] = vals;

  const ok = valid(...vals) && vals.every((v) => v >= 0) && (distance === 0 || efficiency > 0);
  const m = ok
    ? movingCost({
        distance, truckPerDay, truckDays, efficiency, fuelPrice, movers, hours, moverRate,
        packing, storagePerMonth, storageMonths, insurance, cleaning, other,
      })
    : null;

  const volEst = estimateMoveVolume(volume);
  const packRes = calculatePackingMaterials(volEst.estimatedBoxes, packPrices);
  const quoteCmp = compareMoverQuotes(quotes);

  const summaryText = m
    ? [
        `Moving Cost Estimate (${distance} km, ~${volEst.volumeCuFt} cu ft, ${volEst.vehicle.name})`,
        `Total: ${formatMoney(m.total, prefs)}`,
        ...m.items.filter((i) => i.amount > 0).map((i) => `- ${i.name}: ${formatMoney(i.amount, prefs)}`),
      ].join("\n")
    : "";

  return (
    <div>
      <CurrencyToolbar
        prefs={prefs}
        onCurrencyChange={(code) => {
          setCurrency(code);
          if (!dirty) {
            setForm(defaultMovingForm(code));
            setQuotes(defaultQuotes(code));
          }
        }}
        onGroupingChange={setGrouping}
        onResetDefaults={handleReset}
        extraActions={
          <>
            <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={saveToUrl}>
              Save inputs to URL
            </button>
            {m && <CopyButton text={summaryText} label="Copy summary" />}
          </>
        }
      />

      <div className="lc-presets">
        <span className="lc-presets-label">Home size:</span>
        <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => void applyHomePreset("studio")}>
          Studio / 1 Room
        </button>
        <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => void applyHomePreset("2bed")}>
          2-Bed Apartment
        </button>
        <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => void applyHomePreset("3bed")}>
          3-Bed / 5 Marla
        </button>
        <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => void applyHomePreset("5bed")}>
          4–5 Bed / 1 Kanal
        </button>
      </div>

      <div className="lc-presets">
        <span className="lc-presets-label">Route preset:</span>
        <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => applyRoutePreset(25, 1)}>
          Local shift (25 km)
        </button>
        <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => applyRoutePreset(380, 2)}>
          Lahore ↔ Islamabad (380 km)
        </button>
        <button type="button" className="tk-btn tk-btn-ghost tk-btn-sm" onClick={() => applyRoutePreset(1200, 3)}>
          Karachi ↔ Lahore (1,200 km)
        </button>
      </div>

      <div className="tk-fields">
        <Field label="Driving distance (total)" unit="km" hint="Set 0 if fuel is included in truck quote">
          <input type="number" min={0} step="any" value={form.distance} onChange={(e) => update("distance", e.target.value)} />
        </Field>
        <Field label="Truck / van rental" unit="/ day">
          <input type="number" min={0} step="any" value={form.truckPerDay} onChange={(e) => update("truckPerDay", e.target.value)} />
        </Field>
        <Field label="Rental days">
          <input type="number" min={0} step="any" value={form.truckDays} onChange={(e) => update("truckDays", e.target.value)} />
        </Field>
        <Field label="Truck fuel economy" unit="km / litre">
          <input type="number" min={0} step="any" value={form.efficiency} onChange={(e) => update("efficiency", e.target.value)} />
        </Field>
        <Field label="Fuel price" unit="/ litre">
          <input type="number" min={0} step="any" value={form.fuelPrice} onChange={(e) => update("fuelPrice", e.target.value)} />
        </Field>
        <Field label="Movers / helpers" hint="Use 0 if DIY">
          <input type="number" min={0} step={1} value={form.movers} onChange={(e) => update("movers", e.target.value)} />
        </Field>
        <Field label="Hours of work">
          <input type="number" min={0} step="any" value={form.hours} onChange={(e) => update("hours", e.target.value)} />
        </Field>
        <Field label="Rate per mover" unit="/ hour">
          <input type="number" min={0} step="any" value={form.moverRate} onChange={(e) => update("moverRate", e.target.value)} />
        </Field>
        <Field label="Packing supplies">
          <input type="number" min={0} step="any" value={form.packing} onChange={(e) => update("packing", e.target.value)} />
        </Field>
        <Field label="Storage" unit="/ month">
          <input type="number" min={0} step="any" value={form.storagePerMonth} onChange={(e) => update("storagePerMonth", e.target.value)} />
        </Field>
        <Field label="Storage months">
          <input type="number" min={0} step="any" value={form.storageMonths} onChange={(e) => update("storageMonths", e.target.value)} />
        </Field>
        <Field label="Transit insurance">
          <input type="number" min={0} step="any" value={form.insurance} onChange={(e) => update("insurance", e.target.value)} />
        </Field>
        <Field label="End-of-lease cleaning">
          <input type="number" min={0} step="any" value={form.cleaning} onChange={(e) => update("cleaning", e.target.value)} />
        </Field>
        <Field label="Other (tips, utility setup, AC)">
          <input type="number" min={0} step="any" value={form.other} onChange={(e) => update("other", e.target.value)} />
        </Field>
      </div>

      {!ok && (
        <p className="tk-error" role="alert">
          Enter amounts of 0 or more, and truck fuel economy above 0 when driving distance is above 0.
        </p>
      )}

      {m && (
        <>
          {m.total === 0 && (
            <p className="lc-warn" role="status">
              All moving amounts are currently 0 — enter your costs or click a Home size preset above to populate estimates.
            </p>
          )}
          <Results
            items={[
              { label: "Total moving cost", value: formatMoney(m.total, prefs), main: true },
              {
                label: "Suggested vehicle",
                value: volEst.vehicle.name,
                hint: `~${volEst.volumeCuFt} cu ft (${volEst.volumeM3} m³)`,
              },
              {
                label: "Estimated boxes",
                value: `${volEst.estimatedBoxes} boxes`,
                hint: `Packing calc: ${formatMoney(packRes.totalCost, prefs)}`,
              },
            ]}
          />
        </>
      )}

      <Tabs
        label="Moving planning tools"
        items={[
          {
            id: "breakdown",
            label: "Cost Breakdown",
            content: m ? (
              <div>
                <Suspense fallback={<p className="tk-muted">Loading chart…</p>}>
                  <LazyDonutChart
                    title="Moving Cost Share"
                    slices={m.items.map((i) => ({ label: i.name, value: i.amount }))}
                    centerLabel="Total Move"
                    centerValue={formatMoney(m.total, prefs)}
                    prefs={prefs}
                  />
                </Suspense>
                <DataTable
                  columns={["Item", "Cost", "Share"]}
                  rows={m.items.map((i) => [
                    i.name,
                    formatMoney(i.amount, prefs),
                    m.total > 0 ? `${formatNumber((i.amount / m.total) * 100, 1)}%` : "—",
                  ])}
                  csvName="moving-cost.csv"
                />
              </div>
            ) : null,
          },
          {
            id: "volume",
            label: "Volume & Packing Calc",
            content: (
              <div>
                <div className="lc-card" style={{ marginTop: 0 }}>
                  <h4>Rooms &amp; Bulky Items → Vehicle &amp; Box Estimator</h4>
                  <div className="tk-fields">
                    <Field label="Bedrooms">
                      <input type="number" min={0} step={1} value={volume.bedrooms} onChange={(e) => setVolume((v) => ({ ...v, bedrooms: Math.max(0, Number(e.target.value) || 0) }))} />
                    </Field>
                    <Field label="Living rooms">
                      <input type="number" min={0} step={1} value={volume.livingRooms} onChange={(e) => setVolume((v) => ({ ...v, livingRooms: Math.max(0, Number(e.target.value) || 0) }))} />
                    </Field>
                    <Field label="Study / store rooms">
                      <input type="number" min={0} step={1} value={volume.studyOrStore} onChange={(e) => setVolume((v) => ({ ...v, studyOrStore: Math.max(0, Number(e.target.value) || 0) }))} />
                    </Field>
                    <Field label="Sofas / couches">
                      <input type="number" min={0} step={1} value={volume.sofas} onChange={(e) => setVolume((v) => ({ ...v, sofas: Math.max(0, Number(e.target.value) || 0) }))} />
                    </Field>
                    <Field label="Beds">
                      <input type="number" min={0} step={1} value={volume.beds} onChange={(e) => setVolume((v) => ({ ...v, beds: Math.max(0, Number(e.target.value) || 0) }))} />
                    </Field>
                    <Field label="Wardrobes / cupboards">
                      <input type="number" min={0} step={1} value={volume.wardrobes} onChange={(e) => setVolume((v) => ({ ...v, wardrobes: Math.max(0, Number(e.target.value) || 0) }))} />
                    </Field>
                    <Field label="Large appliances (fridge, washer, AC)">
                      <input type="number" min={0} step={1} value={volume.appliances} onChange={(e) => setVolume((v) => ({ ...v, appliances: Math.max(0, Number(e.target.value) || 0) }))} />
                    </Field>
                  </div>
                  <div className="lc-two-col">
                    <Toggle label="Include kitchen" checked={volume.kitchen} onChange={(c) => setVolume((v) => ({ ...v, kitchen: c }))} />
                    <Toggle label="Include dining room" checked={volume.diningRoom} onChange={(c) => setVolume((v) => ({ ...v, diningRoom: c }))} />
                  </div>
                  <div className="lc-card is-winner">
                    <strong>Recommended vehicle: {volEst.vehicle.name}</strong>
                    <p className="tk-muted" style={{ margin: "4px 0 0" }}>
                      Estimated volume: {volEst.volumeCuFt} cu ft ({volEst.volumeM3} m³) · {volEst.vehicle.note}
                    </p>
                  </div>
                </div>

                <div className="lc-card">
                  <div className="lc-chart-head">
                    <h4>Packing Materials Calculator ({volEst.estimatedBoxes} total boxes)</h4>
                    <button
                      type="button"
                      className="tk-btn tk-btn-sm"
                      onClick={() => update("packing", String(Math.round(packRes.totalCost)))}
                    >
                      Apply {formatMoney(packRes.totalCost, prefs)} to Packing supplies
                    </button>
                  </div>
                  <div className="tk-fields">
                    <Field label="Small box price">
                      <input type="number" min={0} step="any" value={packPrices.smallBox} onChange={(e) => setPackPrices((p) => ({ ...p, smallBox: Number(e.target.value) || 0 }))} />
                    </Field>
                    <Field label="Medium box price">
                      <input type="number" min={0} step="any" value={packPrices.mediumBox} onChange={(e) => setPackPrices((p) => ({ ...p, mediumBox: Number(e.target.value) || 0 }))} />
                    </Field>
                    <Field label="Large box price">
                      <input type="number" min={0} step="any" value={packPrices.largeBox} onChange={(e) => setPackPrices((p) => ({ ...p, largeBox: Number(e.target.value) || 0 }))} />
                    </Field>
                    <Field label="Tape roll price">
                      <input type="number" min={0} step="any" value={packPrices.tapeRoll} onChange={(e) => setPackPrices((p) => ({ ...p, tapeRoll: Number(e.target.value) || 0 }))} />
                    </Field>
                    <Field label="Bubble wrap roll price">
                      <input type="number" min={0} step="any" value={packPrices.bubbleWrapRoll} onChange={(e) => setPackPrices((p) => ({ ...p, bubbleWrapRoll: Number(e.target.value) || 0 }))} />
                    </Field>
                  </div>
                  <DataTable
                    columns={["Supply", "Estimated Cost"]}
                    rows={[
                      ...packRes.items.map((i) => [i.name, formatMoney(i.amount, prefs)]),
                      ["Total packing materials", formatMoney(packRes.totalCost, prefs)],
                    ]}
                  />
                </div>
              </div>
            ),
          },
          {
            id: "quotes",
            label: "Compare 3 Mover Quotes",
            content: (
              <div className="lc-card" style={{ marginTop: 0 }}>
                <h4>Side-by-Side Mover Quote Comparison</h4>
                <p className="tk-muted">
                  Enter up to 3 quotes from local movers or shifting companies to uncover hidden packing/stair charges and spot the lowest total.
                </p>
                <div className="tk-table-wrap">
                  <table className="tk-table">
                    <thead>
                      <tr>
                        <th scope="col">Company</th>
                        <th scope="col">Vehicle / Base</th>
                        <th scope="col">Labour</th>
                        <th scope="col">Packing</th>
                        <th scope="col">Insurance</th>
                        <th scope="col">Stair / Extra</th>
                        <th scope="col">Total</th>
                        <th scope="col">Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      {quoteCmp.quotes.map((q, idx) => (
                        <tr key={q.id}>
                          <td>
                            <input
                              className="lc-cell-input"
                              aria-label="Mover name"
                              value={q.name}
                              onChange={(e) =>
                                setQuotes((prev) => prev.map((x, j) => (j === idx ? { ...x, name: e.target.value } : x)))
                              }
                            />
                          </td>
                          <td>
                            <input
                              className="lc-cell-input"
                              type="number"
                              min={0}
                              aria-label={`${q.name} base fee`}
                              value={q.baseFee}
                              onChange={(e) =>
                                setQuotes((prev) => prev.map((x, j) => (j === idx ? { ...x, baseFee: Number(e.target.value) || 0 } : x)))
                              }
                            />
                          </td>
                          <td>
                            <input
                              className="lc-cell-input"
                              type="number"
                              min={0}
                              aria-label={`${q.name} labour fee`}
                              value={q.labourFee}
                              onChange={(e) =>
                                setQuotes((prev) => prev.map((x, j) => (j === idx ? { ...x, labourFee: Number(e.target.value) || 0 } : x)))
                              }
                            />
                          </td>
                          <td>
                            <input
                              className="lc-cell-input"
                              type="number"
                              min={0}
                              aria-label={`${q.name} packing fee`}
                              value={q.packingFee}
                              onChange={(e) =>
                                setQuotes((prev) => prev.map((x, j) => (j === idx ? { ...x, packingFee: Number(e.target.value) || 0 } : x)))
                              }
                            />
                          </td>
                          <td>
                            <input
                              className="lc-cell-input"
                              type="number"
                              min={0}
                              aria-label={`${q.name} insurance fee`}
                              value={q.insuranceFee}
                              onChange={(e) =>
                                setQuotes((prev) => prev.map((x, j) => (j === idx ? { ...x, insuranceFee: Number(e.target.value) || 0 } : x)))
                              }
                            />
                          </td>
                          <td>
                            <input
                              className="lc-cell-input"
                              type="number"
                              min={0}
                              aria-label={`${q.name} extra fee`}
                              value={q.extraFee}
                              onChange={(e) =>
                                setQuotes((prev) => prev.map((x, j) => (j === idx ? { ...x, extraFee: Number(e.target.value) || 0 } : x)))
                              }
                            />
                          </td>
                          <td>
                            <strong>{formatMoney(q.total, prefs)}</strong>{" "}
                            {q.isCheapest && <span className="lc-badge">Lowest</span>}
                          </td>
                          <td>
                            <button
                              type="button"
                              className="tk-btn tk-btn-ghost tk-btn-sm"
                              onClick={() => {
                                setDirty(true);
                                setForm((p) => ({
                                  ...p,
                                  truckPerDay: String(q.baseFee),
                                  truckDays: "1",
                                  distance: "0",
                                  movers: q.labourFee > 0 ? "1" : "0",
                                  hours: "1",
                                  moverRate: String(q.labourFee),
                                  packing: String(q.packingFee),
                                  insurance: String(q.insuranceFee),
                                  other: String(q.extraFee),
                                }));
                              }}
                            >
                              Apply
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="tk-muted" style={{ marginTop: "10px" }}>
                  Spread between lowest and highest quote: {formatMoney(quoteCmp.spread, prefs)}.
                </p>
              </div>
            ),
          },
          {
            id: "checklist",
            label: "8-Week Checklist",
            content: (
              <Suspense fallback={<p className="tk-muted">Loading checklist…</p>}>
                <LazyChecklistPanel />
              </Suspense>
            ),
          },
        ]}
      />
    </div>
  );
}
