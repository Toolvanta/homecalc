# Home Interior and Moving (toolvanta-homecalc.netlify.app)

Home Interior and Moving is a free, browser-only set of planners for people doing up a home or moving into one: how many tiles, how much paint, will the sofa fit, what the false ceiling will cost and what the move itself will cost. It is written for home owners and renters in Pakistan first, and for anyone who buys tiles by the box and paint by the tin. This README is the build prompt: an AI agent handed only this file must be able to finish the site to a high standard.

## 1. Project at a glance

| Item | Detail |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://toolvanta-homecalc.netlify.app |
| Category | E. Home, Building & Farm |
| Sister projects | buildcalc (Construction Calculator), solarcalc (Energy and Solar), farmcalc (Agriculture Tools) |
| Local dev port | 4188 (`npm run dev`, http://localhost:4188) |
| Tools ready | 1 of 11 (Moving cost estimator is finished; 10 are coming soon) |
| Audience 1: home owners redoing rooms | A couple in Lahore or Karachi re-tiling a bathroom, repainting before Eid or a wedding, or adding a false ceiling to the drawing room. They want quantities to buy and a budget before visiting the market. |
| Audience 2: renters moving | A family shifting from a rented portion in Rawalpindi to a flat in Islamabad, or a student moving cities, who needs a moving budget, a vehicle size and a checklist they can print and stick on the fridge. |
| Audience 3: people furnishing a new place | Someone buying a sofa, bed or cabinets who needs to know whether it fits the room and through the door before paying. |
| Audience 4: overseas families | Families in the Gulf or UK managing a renovation back home by phone, comparing quotes for flooring or a kitchen. |
| One-line promise | Measure your room once and know what to buy, what it costs and whether it fits, before you set foot in the market. |

## 2. Prompt for the AI agent

You are building Home Interior and Moving at toolvanta-homecalc.netlify.app: 11 planners for redoing a home and moving house. One tool, the Moving cost estimator at `/moving-cost-estimator/`, is finished; the Tile quantity calculator lives at `/` and is the home page tool. Your job is to finish the 10 coming-soon tools, bring the finished one up to the same standard, apply the identity in section 5, translate the site into 10 languages and make every page rank.

The users are home owners and renters, not trades people. They stand in a room with a measuring tape and a phone. They want a number they can take to a shop (boxes of tiles, litres of paint, metres of fabric, rolls of wallpaper), a cost they can compare between options, and a clear answer to "will it fit". Results must name the thing to buy in the units the shop sells, show how much spare is included and why, and be easy to send to a family member.

The standard to beat is the typical paint brand calculator (one brand only, one room only, no wastage logic), DIY store tile calculators built for western tile sizes and boxes, and moving cost pages that are lead forms for movers. Your tools are neutral, cover several rooms at once, use local sizes and words (panna, running foot, Shehzore), and never ask for a phone number.

Hard constraints:

- Browser only: no server, no uploads, no database, no paid API. Rates and product sizes come from one dated data file.
- Next.js static export with `trailingSlash: true`; content rendered at build time, tools as client islands.
- English at the root plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh`, as in section 6.
- The "Linen Room" identity in section 5: Cormorant Garamond and Jost, terracotta `#C2410C` on linen beige, the `magazine` layout.
- Technical and on-page SEO from sections 7 and 8, and the quality bar in section 9.
- No invented prices or coverage figures. Paint coverage, tile box contents, fabric widths and all rates are "to verify before launch" against manufacturer datasheets and dated market quotes.

Order of work:

1. Read `site.config.ts`, `app/moving-cost-estimator/` and `lib/life-cost/`.
2. Set `site.theme.accent` to `#C2410C`, build `app/theme.css`, the magazine home and the swatch-tag result card.
3. Write a shared `lib/room.ts` (rooms, walls, openings, areas) with tests; every surface tool builds on it.
4. Build tools in the section 3 build order, each to the definition of done.
5. Apply the Moving cost estimator upgrades.
6. Add locales in the rollout order, then blog posts, legal pages, logo and the section 10 checklist.

## 3. Tools and features

| Tool | Route | Status | Priority |
|---|---|---|---|
| Tile quantity calculator | `/` | Coming soon | P1 (home page tool) |
| Paint quantity calculator | `/paint-quantity-calculator/` | Coming soon | P1 |
| Furniture fit planner | `/furniture-fit-planner/` | Coming soon | P2 |
| Wallpaper roll calculator | `/wallpaper-roll-calculator/` | Coming soon | P2 |
| Curtain fabric calculator | `/curtain-fabric-calculator/` | Coming soon | P2 |
| Moving cost estimator | `/moving-cost-estimator/` | Finished | P0 (live, upgrade) |
| Ceiling fan size guide | `/ceiling-fan-size-guide/` | Coming soon | P2 |
| False ceiling cost calculator | `/false-ceiling-cost-calculator/` | Coming soon | P1 |
| Room flooring cost comparer | `/room-flooring-cost-comparer/` | Coming soon | P2 |
| Kitchen cabinet cost estimator | `/kitchen-cabinet-cost-estimator/` | Coming soon | P2 |
| Moving checklist printable | `/moving-checklist-printable/` | Coming soon | P1 |

Every price and product figure (tile box contents, paint coverage per litre, wallpaper roll size, fabric width, false ceiling rate per sq ft, cabinet rate per running foot, flooring rates, fan sweep tables) lives in `lib/rates.ts` with `lastChecked` and `source` per entry, and is **to verify before launch**. Source types: manufacturer datasheets and box labels (tile, paint and wallpaper makers), published guidance from fan makers and from Pakistan's National Energy Efficiency and Conservation Authority (NEECA), and dated written quotes from at least two shops per city. The page shows "Prices last checked: <date>" under every cost.

### Tile quantity calculator (`/`, Coming soon)

- **Default flow:** a 12 x 14 ft room floor with 2 x 2 ft tiles is preloaded; the result tag shows tiles, boxes to buy, spare tiles and cost, with a plan of the tile layout.
- **Inputs and controls:**
  - Surfaces list: floor or wall; length and width (or height) in ft and in, or m and cm; several surfaces per project (bathroom floor plus four walls).
  - Openings on walls: doors, windows, a bath tub area; subtracted.
  - Tile size: presets 12 x 12 in, 16 x 16 in, 24 x 24 in, 12 x 24 in, 24 x 48 in, 30 x 60 cm, 60 x 60 cm, 60 x 120 cm, or custom.
  - Grout joint: 1 to 10 mm, default 2 mm.
  - Laying pattern: straight, brick bond, diagonal, herringbone (each raises wastage).
  - Tiles per box or sq ft per box (from the box label; defaults to verify).
  - Wastage: auto by pattern (editable 0 to 25%).
  - Price per box or per sq ft (optional).
  - Skirting: on or off, height, room perimeter minus door widths.
- **Outputs:** area per surface, total area, tiles needed, boxes (rounded up), spare tiles, cost; adhesive bags and grout kg using rates per sq ft from the adhesive maker's label (to verify); a top-view layout showing cut tiles along the edges; table, copy, CSV, print, share link.
- **Advanced options:** start the layout from the room centre or a corner; border tiles of a different size; save several rooms in one project with a combined shopping list.
- **Validation and edge cases:** a tile bigger than the room in either direction is shown as "one cut tile" with a note; openings larger than the wall refused; zero area is an empty state; decimal commas accepted in `de`, `fr`, `es`, `pt`, `id`, `ru`; mixing ft and m in one project converted, never summed raw.
- **Presets and examples:** a 5 x 8 ft bathroom floor and walls to 7 ft; a 12 x 14 ft bedroom with 24 x 24 in tiles; a kitchen backsplash of 10 running ft at 2 ft high.
- **Formula or method:** tiles = ceil(area / (tile length + joint) x (tile width + joint) x (1 + wastage)); boxes = ceil(tiles / tiles per box). The layout view counts full and cut tiles on the actual grid, and when that count is higher than the area method, the higher figure is used and explained.
- **Privacy note:** rooms stay in the browser and are saved as `homecalc:tile:projects` with a "Clear saved data" control.

### Paint quantity calculator (`/paint-quantity-calculator/`, Coming soon)

- **Default flow:** one 12 x 14 ft room, 10 ft ceiling, one door, two windows, two coats of emulsion; the tag shows litres, the tin mix to buy and the cost.
- **Inputs and controls:**
  - Rooms list: length, width, height; include ceiling on or off.
  - Openings: doors and windows by count and size (defaults 3 x 7 ft and 4 x 4 ft, editable).
  - Paint type: emulsion, weather coat (exterior), enamel (doors and grills), primer, putty (wall filler).
  - Coverage per litre per coat for each type (from the manufacturer datasheet, to verify).
  - Coats: 1 to 4, default 2; surface: new plaster, repaint, rough exterior (adjusts coverage).
  - Tin sizes offered by the shop (for example litre, quarter gallon, gallon, drum; actual sizes to verify per brand).
- **Outputs:** paintable area per room, litres per product (paint, primer, putty), the cheapest tin combination with leftover, cost; table, copy shopping list, CSV, print, share.
- **Advanced options:** different colour per wall (feature wall); exterior walls by elevation; labour per sq ft.
- **Validation and edge cases:** openings larger than wall area refused; coverage of 0 refused; ceilings over 20 ft flagged; very small jobs suggest the smallest tin rather than "0.3 litres".
- **Presets and examples:** a 10 x 12 ft bedroom, a whole 5 marla house interior, the front elevation of a house, a set of iron grills in enamel.
- **Formula or method:** wall area = 2 x (L + W) x H minus openings, plus ceiling L x W; litres = area x coats / coverage; tins chosen by a small integer search minimising cost and leftover.
- **Privacy note:** saved as `homecalc:paint:rooms`.

### Furniture fit planner (`/furniture-fit-planner/`, Coming soon)

- **Default flow:** a 12 x 14 ft room with a 3 ft door and a three-seater sofa; the plan shows the sofa placed with walking clearance and a "fits through the door: yes, tilted" verdict.
- **Inputs and controls:**
  - Room: length and width (ft/in or cm), door width and height, door position, window positions.
  - Path to the room: corridor widths and turns (up to 3), stair width.
  - Furniture list: presets (single bed, double bed, king bed, three-seater sofa, L-shaped sofa, dining table for 6, wardrobe, fridge, washing machine) with editable width, depth and height, or custom.
  - Clearance target: default walkway 30 in (to verify against interior design guidance), editable.
- **Outputs:** 2D top-view plan with drag, rotate (90 degree steps and free), snap to wall; clearance warnings drawn between items; per item "through the door" and "around the corner" verdicts with the tightest point named; PNG export of the plan, print, share link.
- **Advanced options:** multiple rooms; save layouts; show swing of doors; furniture from a moving inventory sent to the Moving cost estimator volume tab.
- **Validation and edge cases:** items larger than the room flagged before placement; overlapping items shown with a hatched area (not colour alone); zero-size items refused; very small rooms still render at a readable scale.
- **Presets and examples:** a double bed and two side tables in a 10 x 12 ft room; an L-shaped sofa in a 14 x 16 ft lounge; a fridge through a 30 inch kitchen door.
- **Formula or method:** door test: straight if the two smallest dimensions fit the door opening, tilted if the depth fits the width and the item's height fits the door diagonal; corner test: numerically rotate the item's footprint through the right-angled turn in 1 degree steps and check it never crosses the walls. Tests include a known pass and a known fail.
- **Privacy note:** layouts saved as `homecalc:fit:layouts` (up to 10, each deletable).

### Wallpaper roll calculator (`/wallpaper-roll-calculator/`, Coming soon)

- **Default flow:** one 12 ft feature wall, 10 ft high, standard roll, no pattern repeat; the tag shows strips, rolls and cost.
- **Inputs and controls:**
  - Walls list: width and height; openings.
  - Roll size: standard (0.53 x 10.05 m, to verify), wide (1.06 m), or custom width and length.
  - Pattern repeat: none, straight match or offset (drop) match, with repeat in cm.
  - Trim allowance top and bottom (default 5 cm each).
  - Price per roll.
- **Outputs:** strips per wall, strips per roll, rolls to buy (plus one spare if the batch number matters), cost; a wall elevation with strips drawn; copy, CSV, print, share.
- **Advanced options:** ceiling wallpaper; sloped walls; buy-by-area wallpapers sold per sq m.
- **Validation and edge cases:** repeat larger than roll length refused; walls taller than one roll flagged; openings counted only when they remove whole strips (otherwise a note).
- **Presets and examples:** bedroom headboard wall, a 3D panel wall, a TV wall.
- **Formula or method:** strips per wall = ceil(width / roll width); strip length = height + trim rounded up to the next repeat; strips per roll = floor(roll length / strip length); rolls = ceil(total strips / strips per roll).
- **Privacy note:** saved as `homecalc:wallpaper:walls`.

### Curtain fabric calculator (`/curtain-fabric-calculator/`, Coming soon)

- **Default flow:** a 6 ft wide window, 8 ft drop, eyelet header, 2 x fullness, two panels; the tag shows panna count, metres or gaz of fabric, lining and cost.
- **Inputs and controls:**
  - Windows list: rod or track width, drop (rod to floor or sill), panels (1 or 2).
  - Header: eyelet, pinch pleat, rod pocket, tab top, with default fullness per header (editable 1.2 to 3).
  - Fabric width (panna): presets 54 in and 108 in, plus custom (to verify against local fabric shops).
  - Pattern repeat; hems (top and bottom) and side hems.
  - Units: metres or gaz (yards).
  - Lining on or off; price per metre or gaz.
- **Outputs:** fabric widths (panna) needed per panel, cut length, total fabric, lining, eyelet rings count, cost; a sketch of the window and panels; copy, CSV, print, share.
- **Advanced options:** railroaded fabric (wide fabric turned sideways for no joins); blackout lining; stitching charge per panel.
- **Validation and edge cases:** drop over the fabric roll length impossible; zero width refused; fullness under 1 refused; mixing gaz and metres converted.
- **Presets and examples:** a bedroom window 5 x 5 ft, a drawing room double window, sliding glass doors 10 ft wide.
- **Formula or method:** finished width = rod width x fullness; widths = ceil(finished width / panna) per panel; cut length = drop + hems + header allowance rounded up to the repeat; fabric = widths x cut length.
- **Privacy note:** saved as `homecalc:curtain:windows`.

### Moving cost estimator (`/moving-cost-estimator/`, Finished)

Existing features (from `app/moving-cost-estimator/Tool.tsx`, `ChecklistPanel.tsx` and `lib/life-cost/`):

- Inputs: driving distance (km, "Set 0 if fuel is included in truck quote"), truck or van rental per day and rental days, truck fuel economy (km per litre) and fuel price per litre, movers or helpers (0 for DIY), hours of work and rate per mover per hour, packing supplies, storage per month and months, transit insurance, end-of-lease cleaning, and other costs (tips, utility setup, AC).
- Home size presets: Studio / 1 Room, 2-Bed Apartment, 3-Bed / 5 Marla, 4-5 Bed / 1 Kanal, which also set truck cost, movers and hours. Route presets: local shift 25 km, Lahore to Islamabad 380 km, Karachi to Lahore 1,200 km.
- Currency: PKR, USD, GBP, EUR, AED, SAR or INR with matching default prices, and Lakh/Crore or thousands digit grouping.
- Validation message: "Enter amounts of 0 or more, and truck fuel economy above 0 when driving distance is above 0."
- Calculation: total = truck (rate x days) + fuel (distance / economy x price) + movers (count x hours x rate) + packing + storage (rate x months) + insurance + cleaning + other. Results show total cost, suggested vehicle with volume in cu ft and m3, and estimated boxes.
- **Cost Breakdown tab:** lazy-loaded donut chart and a table of each item with cost and share; CSV download (`moving-cost.csv`).
- **Volume & Packing Calc tab:** volume from bedrooms (80 cu ft each), living rooms (90), kitchen (55), dining room (50), study or store rooms (45), sofas (40), beds (45), wardrobes (40) and large appliances (20), with kitchen and dining toggles. Boxes use 12, 10, 14, 6 and 10 per bedroom, living room, kitchen, dining room and study room. Vehicle suggestion: up to 200 cu ft Suzuki Pickup or compact van, up to 620 Hyundai Shehzore or 14 ft truck, up to 1,300 a 20 ft container or large truck, above that a 40 ft container or two-truck convoy. Packing materials split into small (35%), large (20%) and medium boxes, tape rolls (1 per 10 boxes) and bubble wrap (1 per 18 boxes), costed from editable unit prices.
- **Compare 3 mover quotes tab:** editable name, base, labour, packing, insurance and extra fee for three movers; totals, a "Lowest" badge and the spread between lowest and highest.
- **8-Week Checklist tab:** phases from "8 weeks before" to "Moving day", a "Move readiness" progress bar and a "Reset checklist" button, saved in `localStorage` as `moving-checklist.v1`.
- Output and storage: "Copy summary", "Save inputs to URL" (distance, truck, days, movers, hours, rate, packing), share and print, reset to defaults. Currency preferences saved as `life-cost.money.v1`. Five visible FAQs on the page. Everything runs in the browser.

Upgrades:

1. **Prefix storage keys** to `homecalc:moving:checklist` and `homecalc:money:prefs` (rule A10), migrating the old `moving-checklist.v1` and `life-cost.money.v1` values once and then deleting them; list both in the cookie policy.
2. **Date-aware checklist.** Ask for the move date and turn "8 weeks before" into real dates, with an ICS export of the tasks.
3. **Inventory from the Furniture fit planner.** Import a room's furniture list into the volume tab instead of counting sofas and beds again.
4. **Verify the volume and box constants.** The per-room cu ft and boxes-per-room numbers and the vehicle thresholds are working assumptions; mark them "to verify before launch" against at least two moving companies' published guides and show the source on the page.
5. **Floors and lift.** Add stairs-without-lift at each end as a labour multiplier the user sets, because carrying a fridge to a third-floor flat in Karachi changes the quote.
6. **Share the whole state.** Extend the URL state to currency, storage and insurance, and the quote comparison.
7. **Intercity checklist items** for Pakistani moves: gas and electricity meter readings, NADRA address change reminder, school leaving certificates; written plainly and verified for wording.
8. **Swatch-tag result card** and magazine styling from section 5, and the 360 px layout where the tabs become a segmented control.

### Ceiling fan size guide (`/ceiling-fan-size-guide/`, Coming soon)

- **Default flow:** a 12 x 14 ft bedroom with a 10 ft ceiling gives a recommended sweep, the number of fans, the mounting height and a running cost line for AC and DC motor fans.
- **Inputs and controls:**
  - Room length and width (ft or m); ceiling height.
  - Room type: bedroom, lounge, kitchen, veranda (outdoor).
  - Fan motor: standard AC, inverter or DC (BLDC).
  - Fan wattage (from the box, defaults to verify) and hours per day; unit price per kWh (or a link to solarcalc's slab saver).
- **Outputs:** recommended sweep (for example 36, 48, 56 in) and count, downrod length to keep blades at the recommended height above the floor, monthly units and cost per motor type, payback of a DC fan over an AC fan; copy, print, share.
- **Advanced options:** long rooms split into zones; false ceiling depth subtracts from downrod.
- **Validation and edge cases:** ceilings under 8 ft suggest a hugger fan; very large halls suggest several fans; zero hours shows no running cost.
- **Presets and examples:** 10 x 12 ft bedroom, 16 x 20 ft drawing room, 8 x 10 ft kitchen.
- **Formula or method:** sweep from a room-area table and blade height from published fan maker and NEECA guidance, all to verify before launch; running cost = watts x hours x days / 1,000 x price per unit.
- **Privacy note:** saved as `homecalc:fan:inputs`.

### False ceiling cost calculator (`/false-ceiling-cost-calculator/`, Coming soon)

- **Default flow:** a 12 x 14 ft room in gypsum board with a 1 ft cove around the edge and 6 downlights; the tag shows area, materials, cove running feet and cost.
- **Inputs and controls:**
  - Rooms list: length and width; drop depth.
  - Material: gypsum board, gypsum 2 x 2 ft tiles on a T-bar grid, PVC panels, wooden or WPC panels.
  - Design: flat, single-step cove, double step, island; cove width; perimeter running feet worked out automatically.
  - Lights: downlights count, LED strip running feet.
  - Rates per sq ft for each material, per running ft for cove, per point for lights, and paint (all to verify before launch).
- **Outputs:** ceiling area, boards or tiles count, framing channels, cove running ft, lights, cost per line and total, cost per sq ft; reflected ceiling plan drawing; copy, CSV, print, share.
- **Advanced options:** moisture-resistant board for kitchens and baths; access panels; compare two materials side by side.
- **Validation and edge cases:** drop depth larger than ceiling height minus 7 ft refused; cove wider than half the room refused; zero rates flagged as "rate missing".
- **Presets and examples:** a drawing room with a double cove, a bedroom flat ceiling, a shop with T-bar tiles.
- **Formula or method:** area = L x W; cove length = perimeter of the inner step; boards = ceil(area / board area x (1 + wastage)); cost = sum of quantities x rates.
- **Privacy note:** saved as `homecalc:ceiling:rooms`.

### Room flooring cost comparer (`/room-flooring-cost-comparer/`, Coming soon)

- **Default flow:** a 12 x 14 ft room compared across porcelain tile, marble and laminate wood; the page shows installed cost, cost per year of life and a ranked table.
- **Inputs and controls:**
  - Rooms list with areas (or import from the Tile quantity calculator).
  - Up to 4 options from: ceramic tile, porcelain tile, local marble, imported marble, granite, laminate, vinyl (SPC), engineered wood, solid wood, terrazzo (chips).
  - Per option: material rate per sq ft, laying labour, underlay or adhesive, finishing (polish), expected life in years, maintenance per year (all rates and lifespans to verify before launch).
  - Wastage per option.
- **Outputs:** installed cost per option, cost per sq ft, cost per year of life, a bar chart, pros and cons notes written for local conditions (dust, damp ground floors, termites for wood); CSV, print, share.
- **Advanced options:** removal of old flooring; levelling screed; years you expect to stay in the home (renters see a shorter horizon).
- **Validation and edge cases:** life of 0 refused; more than 4 options asks to remove one; unset rates do not rank.
- **Presets and examples:** a ground floor bedroom in Lahore, a first-floor lounge, a rented flat in Karachi (cheap and removable options).
- **Formula or method:** installed = area x (1 + wastage) x (material + labour + extras); cost per year = (installed + maintenance x years) / years.
- **Privacy note:** saved as `homecalc:flooring:compare`.

### Kitchen cabinet cost estimator (`/kitchen-cabinet-cost-estimator/`, Coming soon)

- **Default flow:** an L-shaped kitchen, 10 ft plus 8 ft of base cabinets and 10 ft of wall cabinets in laminated board with a granite top; the tag shows running feet, cost per line and the total.
- **Inputs and controls:**
  - Layout: straight, L, U, parallel, island; wall lengths in ft.
  - Base cabinet running ft, wall cabinet running ft, tall units count.
  - Carcass material: MDF, laminated chipboard, plywood, solid wood (such as sheesham or diyar, to verify local names and prices).
  - Shutter finish: laminate, acrylic, UV gloss, lacquer, solid wood.
  - Countertop: granite, quartz, marble, laminate, by running ft and depth.
  - Hardware: hinges, drawer channels, baskets, handles by count or per running ft.
  - Rates per running ft for each choice (to verify before launch).
- **Outputs:** running ft by type, cost per line, total, cost per running ft; an elevation sketch; compare two specifications; CSV, print, share.
- **Advanced options:** appliances space (hob, oven, fridge gap) subtracted from cabinet runs; sink cut-outs; installation and transport.
- **Validation and edge cases:** cabinet run longer than the walls refused; corner overlap in L and U shapes counted once and explained.
- **Presets and examples:** a small straight kitchen in a flat, an L kitchen in a 5 marla house, a U kitchen in a 1 kanal house.
- **Formula or method:** running ft per type x rate, plus countertop area x rate, plus hardware counts x unit price.
- **Privacy note:** saved as `homecalc:kitchen:inputs`.

### Moving checklist printable (`/moving-checklist-printable/`, Coming soon)

- **Default flow:** choose a move date; get an A4 checklist from 8 weeks before to the first week after the move, with dates filled in, ready to print or save as PDF.
- **Inputs and controls:**
  - Move date; type of move: within city, intercity, abroad.
  - Household: renter or owner, children (school transfer items), pets, vehicles.
  - Sections on or off: utilities, documents, packing by room, moving day, first week after.
  - Paper size: A4 (default) or Letter; one or two columns; tick boxes or blank lines.
  - Add your own tasks.
- **Outputs:** a printable checklist with dated tasks, a room-by-room packing list, an "open first" box list; print, PDF via the browser, ICS export of dated tasks, and an interactive tick list that shares its data with the Moving cost estimator checklist tab.
- **Advanced options:** language of the printout independent of the page locale (an Urdu printout from the English page); large print mode.
- **Validation and edge cases:** a move date in the past shows the "after the move" section first; moves less than 8 weeks away compress the early tasks into a "do this week" block.
- **Presets and examples:** renters moving within Lahore, a family moving from Karachi to Islamabad, a student moving to a hostel.
- **Formula or method:** each task has an offset in days from the move date; dates computed with `Intl.DateTimeFormat` in the page locale. Task wording reviewed for accuracy (for example utility and NADRA steps) before launch.
- **Privacy note:** ticks and custom tasks saved as `homecalc:moving:checklist`, shared with the Moving cost estimator; nothing is uploaded.

### Build order

1. Tile quantity calculator (home page tool, high demand, builds the shared room module).
2. Paint quantity calculator (reuses rooms and openings).
3. Moving checklist printable (reuses the existing checklist data, fast win).
4. False ceiling cost calculator (strong local demand).
5. Wallpaper roll calculator and Curtain fabric calculator (simple maths, clear queries).
6. Ceiling fan size guide.
7. Room flooring cost comparer and Kitchen cabinet cost estimator (need verified rates).
8. Furniture fit planner (the heaviest UI, plan view and corner test).
9. Moving cost estimator upgrades alongside items 3 and 8.

## 4. UI and UX

**Home page (magazine).** A featured guide sits at the top: a short, hand-written article block ("Re-tiling a bathroom: what to buy and how much to keep spare") beside the Tile quantity calculator in a compact card. Below it, tools are grouped like magazine sections:

- **Floors and walls:** Tile quantity calculator, Paint quantity calculator, Wallpaper roll calculator, Room flooring cost comparer.
- **Rooms and furnishing:** Furniture fit planner, Curtain fabric calculator, Ceiling fan size guide, False ceiling cost calculator, Kitchen cabinet cost estimator.
- **Moving house:** Moving cost estimator, Moving checklist printable.

Each section has a one-line standfirst and cards with a line drawing of the room element. Then the two blog posts, an FAQ and the sponsor list.

**Tool page anatomy (stacked):** H1 and intro in a narrow reading column; then the input card (rooms list); then the result tag (the swatch tag from section 5) with the shopping list; then the drawing (layout, elevation or plan); then "How we work it out", "How to use", FAQ and related tools. On desktop the sponsor list is a sticky right column beside the content from the result tag downwards; on mobile it sits below the tool and above "How to use".

**States:**

- **Empty state:** each tool opens with one real room filled in (12 x 14 ft) and a "Start with my own room" button.
- **Loading:** calculations are instant; PNG export of plans and the PDF print view show a short progress line; the corner test in the Furniture fit planner runs in a Web Worker when more than 10 items are checked.
- **Errors:** next to the field and written as advice: "This window is wider than the wall. Check the wall width or the window width."
- **Success:** the result tag names what to buy ("9 boxes of 24 x 24 in tiles, 3 spare tiles") and offers the next step: "Cost the grout and adhesive" or "Compare with marble".

**Mobile at 360 px:** single column; the rooms list collapses each room into a summary row that expands on tap; the result tag sticks to the bottom as a slim bar showing the main number, expanding on tap; drawings fit the width with pinch zoom.

**Accessibility (WCAG 2.2 AA):** labels with units on every field; results announced with `aria-live="polite"`; drawings have a text summary; the furniture plan supports arrow-key moves and R to rotate, with a visible focus ring in terracotta on linen; colour is never the only cue (overlaps are hatched).

**Autosave and reset:** every tool saves to `homecalc:<tool>:...` keys and has "Reset to example" and "Clear saved data".

**Undo:** room lists, furniture moves and checklist edits have undo and redo (Ctrl+Z, Ctrl+Shift+Z).

**Sharable URLs:** each tool encodes its rooms and choices in the query string, so a shopping list can be sent to a relative.

**Print:** a print style that produces a clean shopping list with the room sketch, quantities, assumptions and the prices date; the checklist printable has its own A4 and Letter templates.

**Performance budget:** under 150 KB gzip JS per tool route, LCP under 2.5 s on 4G, CLS under 0.1, INP under 200 ms. The donut chart and plan editor load on demand only.

## 5. Visual identity

**Theme name: Linen Room.** Warm, calm and editorial: terracotta pots on a linen tablecloth, a home magazine read on a Sunday morning. Spacious and unhurried, but every page leads quickly to a number.

**Fonts** (exactly two families):

| Role | Family | Weights | Use |
|---|---|---|---|
| Headings, standfirsts, the big result figure | Cormorant Garamond | 500, 700 | H1 to H3, section standfirsts, result numbers at 40 px and up |
| Body, labels, inputs, tables | Jost | 400, 500 | Paragraphs, form labels, tables with `tabular-nums`, buttons |

Cormorant Garamond has `latin`, `latin-ext` and `cyrillic`; Jost has `latin`, `latin-ext` and `cyrillic` (checked in font-data.json). Cormorant is never used below 20 px.

```ts
import { Cormorant_Garamond, Jost } from "next/font/google";

export const heading = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--tk-font-heading",
});

export const body = Jost({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--tk-font-body",
});
```

**Colour tokens** (`app/theme.css`; change `site.theme.accent` from `#d3ea7b` to `#C2410C`):

| Token | Light | Dark | Role |
|---|---|---|---|
| `--tk-brand` | `#C2410C` | `#C2410C` | Terracotta: primary buttons, tag string, active tab |
| `--tk-brand-ink` | `#FFFFFF` | `#FFFFFF` | Text on terracotta |
| `--tk-accent-2` | `#6D3B5E` | `#D9A3C4` | Plum: links, section labels |
| `--tk-bg` | `#FAF5EC` | `#1E1712` | Linen beige page |
| `--tk-surface` | `#FFFDF8` | `#2A211A` | Cards and the swatch tag |
| `--tk-ink` | `#2B1D14` | `#F4EBDD` | Body text |
| `--tk-muted` | `#6B5545` | `#BFAE9A` | Hints and units |
| `--tk-border` | `#E6DACB` | `#4A3B30` | Hairlines and stitched borders |
| `--tk-success` | `#3F6B3A` | `#8FC98A` | Fits, within budget |
| `--tk-warning` | `#9A5B00` | `#E8B04B` | Tight fit, assumption notes |
| `--tk-danger` | `#B42318` | `#F2876F` | Does not fit, errors |

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | 15.01:1 | 14.98:1 |
| muted on bg | 6.42:1 | 8.21:1 |
| accent-2 on bg | 7.93:1 | 8.42:1 |
| accent-2 on surface | 8.48:1 | 7.50:1 |
| brand-ink on brand | 5.18:1 | 5.18:1 |
| success / warning / danger on surface | 6.12 / 5.34 / 6.47:1 | 8.18 / 8.07 / 6.36:1 |
| brand `#C2410C` as text on bg (large headings only) | 4.77:1 | not used |

**Layout: `magazine`.**

- **Header:** centred logo mark with "Home Interior and Moving" in Cormorant Garamond 700 below it on desktop; a thin rule under the header; a text menu of the three sections ("Floors and walls", "Rooms and furnishing", "Moving house") centred under the rule; the language switcher as a small text link at the inline end ("English" with a chevron).
- **Home page:** featured guide plus main tool, then three magazine sections with standfirsts and tool cards, blog, FAQ, sponsors.
- **Tool page grid:** a 680 px reading column for text and inputs, the result tag and drawings widening to 880 px, and a 280 px sponsor column on desktop.
- **Cards:** radius 10 px, 1 px `--tk-border`, a soft shadow `0 1px 2px rgba(43,29,20,0.06)`. Icons are thin 1.25 px line drawings with rounded ends: a sofa, a paint tin, a curtain, a fan, a box.
- **Signature detail: the swatch tag.** Every result appears on a card styled as a fabric or paint sample tag: a stitched dashed border inset 6 px, a punched hole at the top inline-start corner with a terracotta string, and the main quantity set in Cormorant Garamond. The tag is also what prints. No other project uses it.
- **Motion:** when the result changes, the tag swings by 2 degrees and settles over 260 ms; section cards fade up 8 px over 200 ms on first view. With `prefers-reduced-motion: reduce`, both are off.

**How this differs from its sisters.** buildcalc (Construction Calculator) is grey stone and hazard yellow with condensed type and a full-width measured drawing canvas; solarcalc (Energy and Solar) is a midnight blue data dashboard with sunlight yellow tiles; farmcalc (Agriculture Tools) is an olive and soil reference book with searchable tables. Home Interior and Moving is the only warm, serif-led, editorial one, with reading-width pages and the swatch tag.

**Logo prompt:**

> A flat vector logo mark: a simple house outline with a pitched roof, drawn as one continuous line, holding inside it a small two-seater sofa on the left and a closed moving box with a taped top on the right. Line colour terracotta #C2410C on linen #FAF5EC, the sofa cushion filled with plum #6D3B5E, the box filled with a light linen #E6DACB. Geometric and friendly, 2 px stroke at 64 px with rounded caps, no gradients, no shadows, no text. Must read at 16 px: at that size the sofa and box merge into two simple blocks inside the house shape.

Negative prompt: no words, no letters, no people, no keys, no truck, no 3D, no gradient, no glossy effect, no clip art, no photorealism, no extra colours.

Variants:

- **Favicon:** the house outline with the box only, terracotta on linen, at 16, 32 and 48 px.
- **Horizontal lockup:** the mark plus "Home Interior and Moving" in Cormorant Garamond 700 in `#2B1D14`.
- **Dark mode:** outline in `#E9A27F`, fills in `#D9A3C4` and `#4A3B30`, on `#1E1712`.

Deliverables in `public/brand/`: `mark.svg`, `lockup.svg`, `mark-dark.svg`, `favicon.ico`, `apple-touch-icon.png` (180), `og-default.png` (1200 x 630, linen background, the swatch tag holding the lockup). Copy `icon.png` (512) and `apple-icon.png` (180) into `app/`.

## 6. Languages

English stays at the root. Ten locales use prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing:** `app/[locale]/...` with `generateStaticParams`; English served at the root from the same components; English slugs in every locale (`/ar/paint-quantity-calculator/`). No automatic redirects; a dismissible language suggestion bar compares `navigator.language` with the page and saves the choice as `homecalc:locale`.

**Messages:** typed JSON in `messages/<locale>.json`; missing keys fall back to English and fail CI; a locale is published only when the whole page is translated.

**Formatting:** `Intl.NumberFormat` and `Intl.DateTimeFormat` for every number, price and date. `ar` offers Arabic-Indic or Latin digits as a user setting; `ur` offers lakh and crore grouping for PKR (the existing Lakh/Crore option is kept and made locale-aware); `hi` uses lakh grouping (`en-IN` style). Measurements in ft and in are shown alongside cm where the locale leans metric.

**RTL for `ar` and `ur`:** `dir="rtl"`, logical CSS properties, mirrored chevrons and the swatch tag hole moved to the inline start; room drawings, plans, charts and number inputs stay LTR.

**Fonts per script:** Arabic pages use Noto Naskh Arabic; Urdu uses Noto Nastaliq Urdu for headings and short UI with Noto Naskh Arabic for tables and labels, with line height 1.9; Hindi uses Noto Sans Devanagari with Cormorant Garamond for Latin headings; Chinese uses the system stack and no web font; Russian keeps both families (both have Cyrillic).

**Localised content beyond words:**

| Tool | What changes |
|---|---|
| Tile quantity calculator | Tile size presets in inches for `ur` and `hi`, in cm for others; box sizes vary by market. |
| Paint quantity calculator | Tin sizes (gallon and quarter in Pakistan, litres elsewhere), to verify per market. |
| Curtain fabric calculator | Gaz and panna in `ur` and `hi`; metres and fabric width in cm elsewhere. |
| Ceiling fan size guide | Sweep in inches (`ur`, `hi`) or cm; running cost uses the visitor's own tariff. |
| Moving cost estimator | Currency and vehicle names (Shehzore and Suzuki Pickup in `ur`; generic van and truck sizes elsewhere); route presets per country. |
| Moving checklist printable | Paper size (A4 everywhere, Letter as an option), local admin tasks reviewed per locale; Pakistani tasks shown only for `ur` and English. |

**Rollout order:**

| Order | Locale | Reason |
|---|---|---|
| 1 | `ur` | Home market, Urdu searches for tile, paint and shifting. |
| 2 | `ar` | Gulf renters move often; AED and SAR already supported. |
| 3 | `hi` | Same tile and fabric vocabulary, INR supported. |
| 4 | `es` | Large DIY and renting audience. |
| 5 | `pt` | Brazil, big home improvement searches. |
| 6 | `fr` | France and North Africa. |
| 7 | `de` | High-value DIY traffic, metric. |
| 8 | `id` | Mobile-first renters and new homes. |
| 9 | `ru` | Renovation searches are common, metric. |
| 10 | `zh` | Lowest fit for local terms; last. |

**SEO per locale:** native titles, descriptions, H1, intro and FAQ built around local terms (for example "ٹائلز کا حساب" in Urdu, "calcular azulejos" in Spanish, "Tapetenrechner" in German), hreflang for all 11 plus `x-default`, and a locale sitemap.

## 7. Technical SEO

- **Rendering:** static export; H1, intro, method, steps, FAQ and JSON-LD rendered in the server `page.tsx`; tools are client islands. The featured guide on the home page is static HTML.
- **URLs:** `trailingSlash: true`, lowercase, one canonical per page, query-string state excluded from canonicals.
- **Robots and sitemap:** `robots.txt` allows all and points to the sitemap; `sitemap.xml` lists ready tools, posts and site pages with hreflang alternates and real dates; coming-soon tools stay `noindex` and out of the sitemap.
- **Metadata:** Open Graph and Twitter cards; a generated OG image per tool on linen with the swatch tag showing the tool name in Cormorant Garamond.
- **JSON-LD:** `WebSite` and `Organization` on home (plus `ItemList` of ready tools); `WebApplication` per tool (`applicationCategory: "LifestyleApplication"`, `operatingSystem: "Any"`, price 0); `BreadcrumbList`; `FAQPage` where the FAQ is visible (the Moving cost estimator already has 5); `HowTo` on tile, paint, wallpaper and curtain pages where steps are shown.
- **Error pages:** a custom 404 ("This room is empty") with a client-side tool search and links to the three sections.
- **Performance:** `next/font` with `display: "swap"`, preload only Cormorant Garamond; line illustrations as inline SVG; any raster images AVIF or WebP with width and height; the chart, plan editor and print helpers loaded with dynamic `import()`.
- **Headers (`netlify.toml`):** immutable caching for `/_next/static/*`, revalidation for HTML; a CSP allowing `self` plus `https://www.googletagmanager.com` for scripts and Google Analytics hosts for `connect-src` and `img-src`, `frame-ancestors 'none'`, `nosniff`, `strict-origin-when-cross-origin` and a restrictive `Permissions-Policy`.
- **Internal links:** tile to flooring comparer and paint; curtain to fan and false ceiling; moving cost to checklist printable and furniture fit; each tool to its blog post and section; footer links to buildcalc, solarcalc and farmcalc.
- **Monitoring:** Search Console and Bing verification files, Lighthouse CI at 95 or above in every category, and a link checker in CI.

## 8. On-page SEO

### Tile quantity calculator (`/`)

- **Intent:** know how many tiles and boxes to buy for a floor or wall.
- **Keywords:** tile calculator, how many tiles do i need, tiles calculator for floor, tile box calculator, bathroom tile calculator, 2x2 tiles calculator.
- Title (48 chars): Tile Calculator: How Many Tiles and Boxes to Buy
- Meta description (148 chars): Work out tiles and boxes for floors and walls, with doors and windows taken off, wastage by laying pattern and spare tiles. Free and private to use.
- **H1:** Tile Quantity Calculator
- **Intro:** Enter your room size and tile size to get the number of tiles and boxes to buy, with spare tiles included. The layout drawing shows where cut tiles fall so you can check the count.
- **How to use:** 1. Add the floor or walls. 2. Take off doors and windows. 3. Pick the tile size and pattern. 4. Enter tiles per box. 5. Read boxes and print the list.
- **FAQ:** How many extra tiles should I buy? Why does diagonal laying need more tiles? How many 2 x 2 tiles in 100 sq ft? Do I count the skirting? How much grout and adhesive do I need?
- **Related:** Room flooring cost comparer, Paint quantity calculator, False ceiling cost calculator.

### Paint quantity calculator (`/paint-quantity-calculator/`)

- **Intent:** litres and tins of paint for rooms.
- **Keywords:** paint calculator, how much paint do i need, paint calculator for room, litres of paint per sq ft, emulsion paint calculator.
- Title (48 chars): Paint Calculator: Litres and Tins for Every Room
- Meta description (146 chars): Find how much paint, primer and putty you need for each room, with doors and windows deducted and the cheapest tin mix. Free and works in browser.
- **H1:** Paint Quantity Calculator
- **Intro:** Add your rooms and openings to get litres of paint, primer and putty, and the tins to buy. Coverage comes from the paint maker's label, so the result matches the product you choose.
- **How to use:** 1. Add rooms. 2. Add doors and windows. 3. Choose paint type and coats. 4. Check coverage on the tin. 5. Read litres and tins.
- **FAQ:** How much paint for a 12 x 12 room? Do I need primer? How many coats? Why is exterior paint different? How much putty?
- **Related:** Tile quantity calculator, Wallpaper roll calculator, False ceiling cost calculator.

### Furniture fit planner (`/furniture-fit-planner/`)

- **Intent:** check if furniture fits a room and through a door.
- **Keywords:** will my sofa fit, furniture fit calculator, sofa through door calculator, room planner furniture, bed size room fit.
- Title (50 chars): Furniture Fit Planner: Will Your Sofa Fit the Room
- Meta description (149 chars): Place beds, sofas and wardrobes on a room plan, keep walking space and test if each piece fits through the door and around corners. Free and private.
- **H1:** Furniture Fit Planner
- **Intro:** Draw your room, add your furniture and see whether everything fits with space to walk. Each piece is also tested against your door and corridor so delivery day has no surprises.
- **How to use:** 1. Enter room and door sizes. 2. Add furniture. 3. Drag and rotate. 4. Read clearance and door checks. 5. Save or print the plan.
- **FAQ:** Will a sofa fit through a 30 inch door? How much space should I leave around a bed? Can I tilt a sofa through a door? What about stairs? Can I save several layouts?
- **Related:** Moving cost estimator, Curtain fabric calculator, Kitchen cabinet cost estimator.

### Wallpaper roll calculator (`/wallpaper-roll-calculator/`)

- **Intent:** rolls of wallpaper for walls.
- **Keywords:** wallpaper calculator, how many rolls of wallpaper, wallpaper roll calculator with pattern repeat, wallpaper quantity, 3d wallpaper calculator.
- Title (46 chars): Wallpaper Calculator: Rolls Needed with Repeat
- Meta description (151 chars): Calculate wallpaper rolls for each wall from roll size, pattern repeat and trim, with strips drawn on the wall. Free, private and runs in your browser.
- **H1:** Wallpaper Roll Calculator
- **Intro:** Enter your walls, roll size and pattern repeat to get strips and rolls to buy. A wall drawing shows each strip so you can see where joins fall.
- **How to use:** 1. Add walls. 2. Enter roll size. 3. Set pattern repeat. 4. Add trim. 5. Read rolls to buy.
- **FAQ:** How many rolls for a feature wall? What is pattern repeat? Should I buy a spare roll? Do I subtract windows? What is a standard roll size?
- **Related:** Paint quantity calculator, Tile quantity calculator, Curtain fabric calculator.

### Curtain fabric calculator (`/curtain-fabric-calculator/`)

- **Intent:** fabric needed for curtains.
- **Keywords:** curtain fabric calculator, how much fabric for curtains, curtain cloth calculator in gaz, eyelet curtain fabric, curtain panna calculator.
- Title (51 chars): Curtain Fabric Calculator: Metres or Gaz per Window
- Meta description (147 chars): Work out curtain fabric in metres or gaz from window width, drop, header style, fullness and fabric width, with lining and rings. Free and private.
- **H1:** Curtain Fabric Calculator
- **Intro:** Enter your window and choose a header style to get fabric widths, cut length and total cloth to buy. Pattern repeat and lining are included.
- **How to use:** 1. Enter rod width and drop. 2. Choose header and fullness. 3. Pick fabric width. 4. Add repeat and hems. 5. Read fabric and rings.
- **FAQ:** How much fabric for a 6 ft window? What fullness for eyelet curtains? What is panna? Do I need lining? How long should curtains be?
- **Related:** Furniture fit planner, Wallpaper roll calculator, Ceiling fan size guide.

### Moving cost estimator (`/moving-cost-estimator/`)

- **Intent:** budget a house move.
- **Keywords:** moving cost calculator, house shifting cost calculator pakistan, how many moving boxes do i need, mover quote comparison, moving checklist timeline.
- Title (53 chars): Moving Cost Calculator: House Shifting Budget Planner
- Meta description (152 chars): Estimate house shifting cost: truck, fuel, movers, boxes and storage, with vehicle size, a 3-mover quote comparison and checklist. Runs in your browser.
- **H1:** Moving Cost Calculator: House Shifting Budget
- **Intro:** Estimate every cost of shifting house, from truck rental and fuel to movers, boxes and storage. Size the vehicle from your rooms, compare three mover quotes and track an 8-week checklist.
- **How to use:** 1. Choose a home size and route preset. 2. Adjust truck, fuel and movers. 3. Estimate volume and boxes. 4. Compare quotes. 5. Copy, share or print.
- **FAQ:** (existing) How much does it cost to move house? How many boxes do I need to move? What size vehicle do I need for my move? What should I ask movers before booking? What moving costs are easy to forget? (add) How do I move to a flat without a lift?
- **Related:** Moving checklist printable, Furniture fit planner.

### Ceiling fan size guide (`/ceiling-fan-size-guide/`)

- **Intent:** pick fan sweep for a room and see running cost.
- **Keywords:** ceiling fan size for room, fan sweep size guide, 56 inch fan room size, dc fan vs ac fan, ceiling fan size calculator.
- Title (51 chars): Ceiling Fan Size Guide: Sweep by Room Size and Cost
- Meta description (150 chars): Find the right fan sweep and number of fans for your room, the downrod length and the monthly running cost of AC and DC fans. Free and private to use.
- **H1:** Ceiling Fan Size Guide
- **Intro:** Enter your room size and ceiling height to get the right fan sweep, how many fans and how long the downrod should be. Compare what a standard and a DC fan cost to run each month.
- **How to use:** 1. Enter room size. 2. Enter ceiling height. 3. Choose motor type. 4. Enter hours and unit price. 5. Read sweep and cost.
- **FAQ:** What size fan for a 12 x 12 room? How high should a fan hang? Are DC fans worth it? How many fans for a big hall? Does a false ceiling change the downrod?
- **Related:** False ceiling cost calculator, Curtain fabric calculator, Room flooring cost comparer.

### False ceiling cost calculator (`/false-ceiling-cost-calculator/`)

- **Intent:** cost of a gypsum or PVC false ceiling.
- **Keywords:** false ceiling cost calculator, gypsum ceiling rate per sq ft, pvc ceiling cost, false ceiling design cost, cove ceiling cost.
- Title (52 chars): False Ceiling Cost Calculator: Gypsum, PVC and Tiles
- Meta description (147 chars): Estimate false ceiling cost by room for gypsum board, 2 x 2 tiles or PVC, with cove, lights and paint, and compare two materials. Free and private.
- **H1:** False Ceiling Cost Calculator
- **Intro:** Enter your room and choose a material and design to get boards, cove length, lights and the total cost. Compare gypsum with PVC before you call a contractor.
- **How to use:** 1. Add rooms. 2. Choose material and design. 3. Add lights. 4. Enter rates. 5. Compare and print.
- **FAQ:** How much does a gypsum ceiling cost per sq ft? Gypsum or PVC for a kitchen? What is a cove? How much height does a false ceiling take? Does it include paint?
- **Related:** Ceiling fan size guide, Paint quantity calculator, Kitchen cabinet cost estimator.

### Room flooring cost comparer (`/room-flooring-cost-comparer/`)

- **Intent:** compare flooring options by cost and lifespan.
- **Keywords:** tiles vs marble cost, flooring cost comparison, laminate vs tiles, marble vs porcelain, best flooring for home cost.
- Title (47 chars): Flooring Cost Comparer: Tiles vs Marble vs Wood
- Meta description (143 chars): Compare tiles, marble, granite, laminate and vinyl for your room by installed cost, cost per sq ft and cost per year of life. Free and private.
- **H1:** Room Flooring Cost Comparer
- **Intro:** Enter your room and up to four flooring choices to see installed cost and cost per year side by side. Notes on damp, dust and wear help you pick for your home, not just your budget.
- **How to use:** 1. Enter room area. 2. Pick up to four options. 3. Enter rates and lifespan. 4. Read the ranked table. 5. Print or share.
- **FAQ:** Is marble cheaper than tiles in the long run? Is laminate good for ground floors? How long does vinyl last? What about polishing? Which floor is best for a rented flat?
- **Related:** Tile quantity calculator, Kitchen cabinet cost estimator, False ceiling cost calculator.

### Kitchen cabinet cost estimator (`/kitchen-cabinet-cost-estimator/`)

- **Intent:** cost a new kitchen by running foot.
- **Keywords:** kitchen cabinet cost per running foot, kitchen cabinets price calculator, kitchen cost estimator, granite countertop cost, modular kitchen cost.
- Title (47 chars): Kitchen Cabinet Cost Estimator per Running Foot
- Meta description (150 chars): Estimate kitchen cabinet cost by running foot for base, wall and tall units, with board, shutters, countertop and hardware. Free and works in browser.
- **H1:** Kitchen Cabinet Cost Estimator
- **Intro:** Choose your kitchen layout and cabinet runs, then pick materials, shutters and countertop to get a line-by-line cost. Compare two specifications before you ask for quotes.
- **How to use:** 1. Choose layout. 2. Enter cabinet running feet. 3. Pick materials and finish. 4. Add countertop and hardware. 5. Compare and print.
- **FAQ:** How much does a kitchen cost per running foot? MDF or chipboard? Is granite or quartz better? How are corners counted? Does it include installation?
- **Related:** Room flooring cost comparer, False ceiling cost calculator, Furniture fit planner.

### Moving checklist printable (`/moving-checklist-printable/`)

- **Intent:** a dated, printable moving checklist.
- **Keywords:** moving checklist printable, house shifting checklist, moving house checklist pdf, moving timeline checklist, packing checklist by room.
- Title (52 chars): Moving Checklist Printable: Dated Tasks on A4 or PDF
- Meta description (149 chars): Print a moving checklist with real dates from 8 weeks before to the week after, plus a room-by-room packing list and ICS reminders. Free and private.
- **H1:** Moving Checklist Printable
- **Intro:** Enter your move date to get a checklist with every task dated, ready to print or save as PDF. Ticks are saved in your browser and shared with the moving cost tool.
- **How to use:** 1. Enter your move date. 2. Choose move type and household. 3. Pick sections. 4. Add your own tasks. 5. Print or export reminders.
- **FAQ:** When should I start packing? What goes in the open-first box? Can I print in Urdu? Can I add my own tasks? Does it work if I move next week?
- **Related:** Moving cost estimator, Furniture fit planner.

### Site pages

| Page | Title (chars) | Description (chars) |
|---|---|---|
| Home | Home Interior and Moving: Tiles, Paint and Move Costs (53) | Free planners for redoing and moving home: tiles, paint, curtains, false ceilings, kitchens and moving costs, in your browser with no sign-up or upload. (152) |
| About | About Home Interior and Moving (30) | Who makes Home Interior and Moving, why every planner runs in your browser and how coverage figures and prices are checked before they appear on the site. (154) |
| Contact | Contact Home Interior and Moving (32) | Email Shoaib Arif about Home Interior and Moving: report a wrong price, suggest a planner or ask about a result. Links to GitHub, LinkedIn and portfolio. (153) |
| Privacy | Privacy Policy - Home Interior and Moving (41) | How Home Interior and Moving treats your data: room sizes stay in your browser, settings sit in localStorage and analytics load only after you consent. (151) |
| Cookies | Cookie Policy - Home Interior and Moving (40) | Every cookie and localStorage key on Home Interior and Moving, what each one stores, how long it lasts and how to clear it from your browser at any time. (153) |
| Sponsors | Sponsor Home Interior and Moving (32) | Place your brand beside free planners used by people redoing and moving home. Plain text slots with no tracking pixels, pop-ups or third-party ad scripts. (154) |

### Blog post outlines

**1. `retiling-a-bathroom-how-many-tiles-to-buy`**

- **Angle:** a real 5 x 8 ft bathroom re-tiled floor to ceiling, with the box count, the spare tiles kept for later repairs, and what went wrong with the first estimate.
- **Sections:** measuring walls with the door and window; choosing tile size and pattern; boxes versus loose tiles; spare for future repairs; grout and adhesive; common mistakes (forgetting skirting, mixing batches); FAQ.
- **Links to:** Tile quantity calculator, Paint quantity calculator, Room flooring cost comparer; sister site buildcalc for cement and plaster.
- **Verify first:** tile box contents and adhesive coverage from the maker's label, photos of the real job, any prices with a date and shop city.

**2. `shifting-house-lahore-to-islamabad-cost`**

- **Angle:** a family budget for an intercity move: truck size, movers, boxes and the hidden costs, built with the Moving cost estimator.
- **Sections:** counting rooms and furniture; picking the vehicle; getting three quotes and comparing them; packing material; moving day; the first week after; common mistakes; FAQ.
- **Links to:** Moving cost estimator, Moving checklist printable, Furniture fit planner; sister site solarcalc for fuel cost.
- **Verify first:** truck rental and mover quotes from at least two companies with dates, fuel price on the day, motorway toll figures from the official source.

## 9. Quality bar: not vibe coded

**Writing:**

- No em dashes or en dashes anywhere (this includes the current Moving cost intro and any copy carried over: replace them).
- None of the banned phrases in `docs/PROJECT_RULES.md`: "unlock", "seamless", "elevate", "delve", "robust", "in today's fast-paced world" and the rest.
- No fake testimonials, review stars, user counts or invented statistics.
- A warm, plain voice with real rooms and places: a 10 x 12 ft bedroom in Gulberg, a flat in Clifton without a lift, a drawing room repainted before a wedding. Local words (panna, gaz, running foot, mistri) explained once.
- Every result says what is assumed: "2 coats, 100 sq ft per litre per coat (from the tin), 10% spare".

**Design:**

- No gradient hero, no stock interior photos, no emoji icons, no lorem ipsum.
- No default component-library look: serif headings, the swatch tag and magazine sections must be visible on every page.
- 8 px spacing scale (8, 16, 24, 32, 48, 64), with 4 px only inside form controls.
- Real empty states with an example room loaded.

**Code:**

- Typed; pure functions in `lib/` (`room.ts`, `tile.ts`, `paint.ts`, `wallpaper.ts`, `curtain.ts`, `fit.ts`, `ceiling.ts`, `flooring.ts`, `kitchen.ts`, `checklist.ts`, and the existing `life-cost/`), each with tests from real worked examples: a 12 x 14 ft room with 2 x 2 ft tiles, a 6 ft window at 2x fullness with 54 in fabric, a sofa that fails a 28 inch door.
- Edge cases tested: zero, negative, openings bigger than walls, tile bigger than room, repeat bigger than roll.
- No dead code or commented-out blocks; inline `style` props in `ChecklistPanel.tsx` moved to CSS with tokens.
- Bundle check passes.

**Accuracy:**

- Each formula has a test and a source comment.
- Coverage rates, box contents, roll sizes, fabric widths, fan tables and all prices live in `lib/rates.ts` with a `lastChecked` date shown on the page. Until verified, the UI asks for the figure from the label or the shop.
- Disclaimer on cost tools: "Prices change by city and season. Use your own quotes for the final figure."

## 10. Definition of done

- [ ] All 11 tools finished and `ready: true` with `h1`, `intro`, `keywords`, `related` and `lastModified`.
- [ ] Moving cost estimator upgrades shipped, storage keys prefixed and migrated, constants verified.
- [ ] `lib/rates.ts` filled from verified sources with dates.
- [ ] All 11 locales published with native review; RTL checked for `ar` and `ur`; missing-key check at 0.
- [ ] hreflang with `x-default` on every page; locale sitemaps.
- [ ] Titles, descriptions, H1s, intros, steps and FAQs from section 8; JSON-LD validated.
- [ ] `robots.txt`, `sitemap.xml`, per-tool OG images, custom 404 with search.
- [ ] Cache and security headers in `netlify.toml`.
- [ ] Linen Room identity applied: fonts, tokens, magazine layout, swatch tag, `site.theme.accent` = `#C2410C`.
- [ ] Logo files in `public/brand/` and icons in `app/`.
- [ ] Accessibility checks pass (axe clean, keyboard-only furniture plan, screen reader pass).
- [ ] `npm test`, typecheck, build and the bundle check pass.
- [ ] Lighthouse CI 95 or more in every category on home and three tool pages.
- [ ] Legal pages, cookie policy listing every `homecalc:` key, and the sponsor list on every tool.
- [ ] Two blog posts published with verified figures.
- [ ] Deployed to https://toolvanta-homecalc.netlify.app and checked on a phone.
