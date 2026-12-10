import type { SiteConfig } from "#shared/seo";

// Project #19 · Home, Building & Farm · local: http://localhost:4188
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Home Interior and Moving",
  tagline: "Free Home Interior and Moving tools that run in your browser",
  description: "Home Interior and Moving for home owners and renters doing up a home: Tile quantity calculator, Paint quantity calculator, Furniture fit planner, Wallpaper roll calculator, Curtain fabric calculator, Moving cost estimator, Ceiling fan size guide, False ceiling cost calculator, Room flooring cost comparer, Kitchen cabinet cost estimator, Moving checklist printable. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-homecalc.netlify.app",
  theme: { accent: "#d3ea7b" },
  tools: [
    { slug: "", name: "Tile quantity calculator", description: "Tile quantity calculator — Floor and wall tiles. Free, private and works in your browser; nothing is uploaded." },
    { slug: "paint-quantity-calculator", name: "Paint quantity calculator", description: "Paint quantity calculator — Litres per room. Free, private and works in your browser; nothing is uploaded." },
    { slug: "furniture-fit-planner", name: "Furniture fit planner", description: "Furniture fit planner — Will it fit in the room. Free, private and works in your browser; nothing is uploaded." },
    { slug: "wallpaper-roll-calculator", name: "Wallpaper roll calculator", description: "Wallpaper roll calculator — Rolls per wall. Free, private and works in your browser; nothing is uploaded." },
    { slug: "curtain-fabric-calculator", name: "Curtain fabric calculator", description: "Curtain fabric calculator — Fabric per window. Free, private and works in your browser; nothing is uploaded." },
    {
      slug: "moving-cost-estimator",
      name: "Moving cost estimator",
      h1: "Moving Cost Calculator – House Shifting Budget",
      description: "Estimate house shifting costs: truck rental, fuel, movers, packing boxes and storage, with a 3-mover quote comparison and moving checklist. Runs in your browser.",
      intro: "Estimate every cost of shifting house—truck rental, fuel, movers, packing boxes, storage and cleaning—alongside a room-based vehicle size estimator, 3-mover quote comparison and 8-week moving checklist.",
      keywords: ["moving cost calculator","house shifting cost calculator pakistan","how many moving boxes do i need","mover quote comparison","moving checklist timeline"],
      related: ["moving-checklist-printable"],
      lastModified: "2026-12-09",
      ready: true,
    },
    { slug: "ceiling-fan-size-guide", name: "Ceiling fan size guide", description: "Ceiling fan size guide — By room size. Free, private and works in your browser; nothing is uploaded." },
    { slug: "false-ceiling-cost-calculator", name: "False ceiling cost calculator", description: "False ceiling cost calculator — Gypsum/PVC per sq ft. Free, private and works in your browser; nothing is uploaded." },
    { slug: "room-flooring-cost-comparer", name: "Room flooring cost comparer", description: "Room flooring cost comparer — Tiles vs marble vs wood. Free, private and works in your browser; nothing is uploaded." },
    { slug: "kitchen-cabinet-cost-estimator", name: "Kitchen cabinet cost estimator", description: "Kitchen cabinet cost estimator — Per running foot. Free, private and works in your browser; nothing is uploaded." },
    { slug: "moving-checklist-printable", name: "Moving checklist printable", description: "Moving checklist printable — Before, during and after the move. Free, private and works in your browser; nothing is uploaded." },
  ],
};
