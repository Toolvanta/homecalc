"use client";

import { ProgressBar, useLocalState } from "#shared/ui";
import { MOVING_CHECKLIST } from "../../lib/life-cost/presets";

const CHECKLIST_KEY = "moving-checklist.v1";

export function ChecklistPanel() {
  const [doneIds, setDoneIds] = useLocalState<string[]>(CHECKLIST_KEY, []);

  const totalTasks = MOVING_CHECKLIST.reduce((s, g) => s + g.tasks.length, 0);
  const completedCount = doneIds.filter((id) =>
    MOVING_CHECKLIST.some((g) => g.tasks.some((t) => t.id === id)),
  ).length;

  const toggle = (id: string) => {
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="lc-card" style={{ marginTop: 0 }}>
      <div className="lc-chart-head">
        <h4>8-Week Moving Checklist (saved in your browser)</h4>
        <button
          type="button"
          className="tk-btn tk-btn-ghost tk-btn-sm"
          onClick={() => setDoneIds([])}
        >
          Reset checklist
        </button>
      </div>

      <ProgressBar value={completedCount} max={totalTasks} label="Move readiness" />

      <div style={{ display: "grid", gap: "18px", marginTop: "18px" }}>
        {MOVING_CHECKLIST.map((phase) => (
          <div key={phase.phase}>
            <h5 style={{ margin: "0 0 8px", fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              {phase.phase}
            </h5>
            <ul className="lc-checklist">
              {phase.tasks.map((task) => {
                const checked = doneIds.includes(task.id);
                return (
                  <li key={task.id}>
                    <label className={`lc-check-item ${checked ? "is-done" : ""}`}>
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(task.id)}
                      />
                      <span>{task.text}</span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
