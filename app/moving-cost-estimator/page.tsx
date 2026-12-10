import { pageMetadata, type Faq } from "#shared/seo";
import { ToolPage, type Step } from "#shared/ui";
import { site } from "../../site.config";
import { Tool } from "./Tool";

const SLUG = "moving-cost-estimator";
export const metadata = pageMetadata(site, SLUG);

const STEPS: Step[] = [
  {
    title: "Select home size or rooms to estimate volume and boxes",
    text: "Enter your home size (studio to 5+ bedrooms) to estimate cubic volume, suggested pickup/truck size, cardboard boxes, tape rolls, and bubble wrap.",
  },
  {
    title: "Add vehicle rental, fuel distance, movers, and storage",
    text: "Switch between local city-to-city or long-distance shifting presets and enter truck days, route distance, movers count/rate, and storage or cleaning.",
  },
  {
    title: "Compare up to three mover quotes side by side",
    text: "Enter bids from up to 3 moving companies (including deposit and insurance terms) to compare true total door-to-door outlay.",
  },
  {
    title: "Follow and save the 8-week moving checklist",
    text: "Track packing milestones, utility transfers, and moving-day essentials saved locally in your browser.",
  },
];

const FAQS: Faq[] = [
  {
    q: "How much does it cost to move house?",
    a: "Local house shifting within a city depends mainly on home size (truck size plus 2–6 helpers) and packing supplies. Inter-city moves add per-kilometre diesel costs, multi-day driver/crew charges, transit insurance, and temporary storage if possession dates overlap.",
  },
  {
    q: "How many boxes do I need to move?",
    a: "As a rule of thumb, allow roughly 15–20 mixed small/medium/large cartons for a 1-bedroom flat, 30–45 boxes for a 2-bedroom home, and 55–80+ boxes for 3- to 4-bedroom houses—plus wardrobe cartons, tape rolls, and bubble wrap for fragile kitchenware and electronics.",
  },
  {
    q: "What size vehicle do I need for my move?",
    a: "Studio or light 1-bedroom loads typically fit in a Suzuki pickup / compact van; 2-bedroom flats usually require a Mazda/Shehzore truck; and 3–5+ bedroom homes often need a 20-ft container truck or multiple trips.",
  },
  {
    q: "What should I ask movers before booking?",
    a: "Always confirm whether loading/unloading stairs, furniture disassembly/reassembly, appliance uninstallation (AC/geysers), packing cartons, toll taxes, and transit damage liability are included in the quoted flat rate or billed separately.",
  },
  {
    q: "What moving costs are easy to forget?",
    a: "Commonly overlooked expenses include old/new home deep cleaning, security deposit overlaps, AC/internet/utility disconnection and reinstallation charges, tips/meals for crew on moving day, and extra temporary storage.",
  },
];

const ABOUT = (
  <>
    <h2>House Shifting Budget Components, Volume &amp; Vehicle Sizing</h2>
    <p>
      Relocation quotes often look deceptively cheap when a transporter only prices truck hire. Adding packing cartons, bubble wrap, labour hours, fuel for inter-city mileage, utility re-installations, and deep cleaning gives a realistic all-in house shifting budget before moving week arrives.
    </p>

    <h3>Vehicle Sizing &amp; Packing Box Guidelines</h3>
    <table>
      <thead>
        <tr>
          <th>Home Size</th>
          <th>Approx. Volume</th>
          <th>Typical Vehicle (PK / Global)</th>
          <th>Estimated Boxes</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Studio / 1 Bed</td><td>~150–300 cu ft</td><td>Suzuki Pickup / Cargo Van</td><td>15–25 boxes</td></tr>
        <tr><td>2 Bedroom</td><td>~450–650 cu ft</td><td>Shehzore / Light Box Truck</td><td>35–45 boxes</td></tr>
        <tr><td>3–4 Bedroom</td><td>~900–1,400+ cu ft</td><td>20-ft Container Truck</td><td>60–85+ boxes</td></tr>
      </tbody>
    </table>

    <h3>Comparing Quotes &amp; Related Planners</h3>
    <p>
      Request written itemized quotes from three movers separating vehicle rent, fuel, crew labour, packing materials, and insurance. Compare quotes from at least three movers before you book.
    </p>
  </>
);

export default function Page() {
  return (
    <ToolPage site={site} slug={SLUG} steps={STEPS} faqs={FAQS} about={ABOUT}>
      <Tool />
    </ToolPage>
  );
}
