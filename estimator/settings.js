/* Bow Quote Estimator — SETTINGS
   ============================================================
   Branch managers: change numbers in THIS file only.
   You do not need to edit index.html, app.js, or styles.css
   to change a rate, a markup, a truck charge, or the mailbox.

   Page: /estimator/ on the Accutemp tech reference site.
   It is a separate page from the field reference and the supply finder.

   DOLLAR AMOUNTS are plain numbers. 145 means $145.00.
   MARKUPS are percents added to cost.
   150 means sell = cost x (1 + 150/100) = cost x 2.50.
   The page rounds each sell price to the nearest cent.
   Half a cent rounds up: $1.63 x 3.125 = $5.09375, which becomes $5.09.

   TIERS USE THE UNIT COST, not quantity times cost.
   Two pieces at $50 each stay in the under-$99.99 tier.
   The line does not jump tiers just because it totals $100.

   ------------------------------------------------------------
   TWO DIFFERENT 35% NUMBERS — do not treat them as the same
   ------------------------------------------------------------
   1) Equipment LINE MARKUP of 35% (BuildOps style).
      Sell = cost x 1.35.
      $3,200 of equipment becomes $4,320.
      The margin on that line alone is
      ($4,320 - $3,200) / $4,320 = 25.93%.
      A 35% line markup is not a 35% margin.
      Markup divides by the cost. Margin divides by the sell price.
      markup / (1 + markup) = 0.35 / 1.35 = 25.93%.

   2) TARGET MARGIN of 35% on the whole replacement quote.
      Margin = (customer price - Accutemp cost) / customer price.
      The customer total that hits 35% is
      cost / (1 - 0.35) = cost / 0.65.
      $3,200 of cost, with nothing else on the quote, becomes $4,923.08.
      That is $603.08 higher than the $4,320 line-markup price.
      On a real quote the suggested total uses every Accutemp cost
      (equipment, material, freight, fees, and labor at the internal
      rate). The truck charge is part of the line-markup total. Its
      cost stays $0 unless you set truckCost below, so the truck does
      not increase the cost side.
      The suggestion is a replacement bottom line. It is not an extra
      charge added on top of the lines.

   FLOOR AND WARN MARGIN (current rules, Dec 2026)
   Quoted repairs and Replacement / Install:
     - Labor is ALWAYS hours x the price-book hourly rate (plus OT
       hours x the OT rate). Labor is not spread with the job margin.
     - Parts, equipment, vendor quotes, and other lines adjust so
       labor + those lines hit the target margin.
     - The truck charge is added on top. It is NOT counted in the
       target margin or the red flag:
       margin = (sell without truck - cost without truck) / sell without truck.
   Quoted repairs: target quotedTargetMarginPercent (50), red flag
   under quotedFloorMarginPercent (40).
   Replacement / Install: target targetMarginPercent (38), red flag
   under replacementFloorMarginPercent (30).
   Repair / T&M is unchanged: parts sheet, red flag under
   repairFloorMarginPercent (40), truck counted as before.
   Margin = (price - cost) / price.

   (The 35% examples above explain markup vs margin. The live
   replacement target is now 38%.)

   With warnMarginPercent set to null: under the floor red, at or
   above the floor green. The yellow band is off. To turn it back on,
   set warnMarginPercent to a number above the floor (for example 40).
   Do not delete the yellow-flag code. While it is null, the page,
   email, and PDF do not mention that second percent.

   OVERTIME
   Leave overtimeRate as null until the branch sets a dollar amount.
   Each null is marked TODO. Null is not shown on the page.
   Type a number (no quotes) and overtime hours will show up.
*/

var ESTIMATOR_SETTINGS = {

  /* Which price book is selected on a new estimate. */
  defaultPriceBook: "bow",

  /* Labor sell rates. The internal cost of an hour is NOT here;
     it is internalLaborCostPerHour below. */
  priceBooks: [
    {
      id: "state",
      label: "State",
      laborRate: 99,
      overtimeRate: null, // TODO: State overtime $/hr. Null hides the field.
      partsMarkup: "flat",
      flatPartsMarkupPercent: 10,
      note: "Flat 10% markup on parts and material, any unit cost."
    },
    {
      id: "bow",
      label: "Bow",
      laborRate: 145,
      overtimeRate: null, // TODO: Bow overtime $/hr. Null hides the field.
      partsMarkup: "tiers",
      note: "Parts and material use the Bow unit-cost tiers."
    },
    {
      id: "contract",
      label: "Contract Commercial",
      laborRate: 172,
      overtimeRate: null, // TODO: Contract Commercial overtime $/hr. Null hides the field.
      /* Same parts tiers as Bow. MA-origin accounts such as Tuscan in Salem NH. */
      partsMarkup: "tiers",
      note: "Same parts tiers as Bow. MA-origin accounts such as Tuscan in Salem NH."
    }
  ],

  /* What an hour of tech labor costs Accutemp. Used for margin only.
     Customer labor is billed at the price-book rate above.
     16 Bow hours bill at 16 x $145 = $2,320. */
  internalLaborCostPerHour: 85,

  /* Bow and Contract Commercial parts tiers, picked from the UNIT cost.
     upTo is the highest unit cost in that band, in dollars.
     The next cent uses the next band. The last band has upTo: null
     and covers everything above the previous band.

       under $99.99         212.5%    $1.63   -> $5.09
       $99.99 to $169.98    183.2%    $162.45 -> $460.06
       $169.99 to $239.98   166%      $216.49 -> $575.86
       $239.99 to $749.98   150%      $495.16 -> $1,237.90
       $749.99 and up       125%      $951.92 -> $2,141.82

     State does not use this list. It uses flatPartsMarkupPercent (10%).
     State example: $216.49 -> $238.14. */
  partsMarkupTiers: [
    { upTo: 99.98, markupPercent: 212.5 },
    { upTo: 169.98, markupPercent: 183.2 },
    { upTo: 239.98, markupPercent: 166 },
    { upTo: 749.98, markupPercent: 150 },
    { upTo: null, markupPercent: 125 }
  ],

  /* Truck charge by price book and mode.
     The key is the price book id (bow, state, contract).
     contract is Contract Commercial / MA.
     tm is Repair / T&M. quoted is Replacement / Install.
     Amount is $100 when the truck is on. There is no $65 option.
     State has no truck charge and no on/off control (both modes 0).
     Bow and Contract Commercial are optional: default on, matching
     today's charged behavior. Off leaves the truck off the total. */
  truckCharge: {
    bow: { tm: 100, quoted: 100, optional: true },
    state: { tm: 0, quoted: 0, optional: false },
    contract: { tm: 100, quoted: 100, optional: true }
  },

  /* Truck Yes/No default on a new estimate, per section. Each section
     remembers its own choice. State ignores this (no truck, no toggle).
     repair = Repair / T&M, quoted = Quoted repairs,
     replacement = Replacement / Install. */
  truckDefaults: {
    repair: false,
    quoted: true,
    replacement: true
  },

  /* What Accutemp counts for the truck in the margin.
     $0 matches BuildOps. Raise it if the truck should reduce margin. */
  truckCost: 0,

  /* Freight is not on a new quote. It is added from replacementExtras.
     defaultCost prefills the cost when a tech adds Freight. 0% markup
     means the customer pays that amount and Accutemp's cost is the same. */
  freight: {
    defaultCost: 50,
    markupPercent: 0
  },

  /* Floor margin. margin = (price - cost) / price.
     Repair / T&M uses repairFloorMarginPercent (40).
     Quoted repairs price labor + parts to quotedTargetMarginPercent
     (50) and red-flag under quotedFloorMarginPercent (40).
     Replacement / Install (including vendor-quote jobs) prices labor +
     equipment / parts / vendor quotes to targetMarginPercent (38) and
     red-flags under replacementFloorMarginPercent (30).
     Labor stays at the hourly rate. The truck is not in these margins.
     Under the floor: red flag only, with the price that hits the floor
     and bullets pointing at lines that pull the margin down. At or
     above the floor: margin is hidden. warnMarginPercent is the
     optional yellow band. It is off while null. Leave the yellow-flag
     code in place. */
  repairFloorMarginPercent: 40,
  quotedTargetMarginPercent: 50,
  quotedFloorMarginPercent: 40,
  targetMarginPercent: 38,
  replacementFloorMarginPercent: 30,
  warnMarginPercent: null,

  /* Quoted (replacement) labor buffer. 0 means billable hours equal
     the hours the tech enters, for both the customer price-book charge
     and Accutemp's internal labor cost. Repair / T&M never uses this.
     Leave at 0 unless the branch turns a buffer back on. */
  laborBufferPercent: 0,

  /* Default equipment cost multiplier shown before a tech overrides.
     Replacement / Install prices the job to targetMarginPercent
     (38% margin ≈ 61.3% markup, about 1.61x). Because labor stays at
     the hourly rate, the multiplier a line actually gets can differ;
     the line preview shows it. This stores that
     margin-equivalent markup so the multiplier box matches the default
     total. A tech can still change a line; that override changes that
     line and the total (no padding on other lines).
     The old 35% LINE markup (1.35x, ~25.9% margin) is not the default
     total anymore — see the note at the top. */
  replacementLineMarkups: {
    equipmentPercent: 61.3
  },

  /* Refrigerant gases. Each gas has a BuildOps price book unit cost per
     pound (defaultUnitCost). null means the cost box starts blank so the
     tech enters the actual cost.
     Markup on a refrigerant line, in every quote section:
       Bow and Contract Commercial: 212.5% (cost x 3.125), the BuildOps
         refrigerant markup, at any $/lb.
       State: flat 10% (cost x 1.10).
     Refrigerant is not repriced with the job margin. The tech can still
     override the multiplier on a line. */
  refrigerantMarkupPercent: 212.5,
  refrigerants: [
    { id: "r454b", label: "R-454B", defaultUnitCost: 40.97 },
    { id: "r32", label: "R-32", defaultUnitCost: null },
    { id: "r410a", label: "R-410A", defaultUnitCost: 12.20 },
    { id: "r22", label: "R-22", defaultUnitCost: 39.00 },
    { id: "r407c", label: "R-407C", defaultUnitCost: 20.00 },
    { id: "r404a", label: "R-404A", defaultUnitCost: 19.00 },
    { id: "r134a", label: "R-134a", defaultUnitCost: 14.66 },
    { id: "r448a", label: "R-448A", defaultUnitCost: 12.00 },
    { id: "r449a", label: "R-449A", defaultUnitCost: 13.35 },
    { id: "r502", label: "R-502", defaultUnitCost: 18.30 },
    { id: "r507", label: "R-507", defaultUnitCost: 10.00 },
    { id: "r500", label: "R-500", defaultUnitCost: 20.58 },
    { id: "r513a", label: "R-513A", defaultUnitCost: 20.00 },
    { id: "r414b", label: "R-414B", defaultUnitCost: 9.80 },
    { id: "r416a", label: "R-416A", defaultUnitCost: 10.24 },
    { id: "r438a", label: "R-438A", defaultUnitCost: 29.52 },
    { id: "r417c", label: "R-417C", defaultUnitCost: 20.00 },
    { id: "r417a", label: "R-417A", defaultUnitCost: 22.76 },
    { id: "mo99", label: "MO99", defaultUnitCost: 21.58 },
    { id: "other", label: "Other", defaultUnitCost: null }
  ],

  /* Vendor-quote lines on Replacement / Install join the same job
     margin pricing as the rest of that category (no separate vendor
     bands). These rows remain for older helpers and tests; the live
     replacement path uses targetMarginPercent (38) for every job. */
  vendorQuote: {
    marginTiers: [
      { maxJobCost: 5000, targetMarginPercent: 38, floorMarginPercent: 30, label: "Vendor quote job" },
      { maxJobCost: null, targetMarginPercent: 38, floorMarginPercent: 30, label: "Vendor quote job" }
    ]
  },

  /* Optional replacement lines. Hidden until a tech adds one.
     To add a new type, copy a block. kind is:
       refrigerant     gas, pounds, and $/lb
       lump            one cost field (recovery, freight, crane, ...)
       described-lump  a name plus a cost (subcontractors)
       material        description, qty, unit cost, price-book tiers
       vendor-quote    vendor name, optional quote #, total cost from
                       the supply-house quote. No per-part markup.
                       When present, the whole job uses vendorQuote
                       margin-tier pricing above.
     markupPercent is ignored for material (the price book sets it),
     for refrigerant (each gas has its own markup), and for
     vendor-quote (margin pricing).
     defaultCost prefills a lump when it is added. null starts blank.
     group is "installation" or "electrician".
     repeatable items can be added more than once. */
  replacementExtras: [
    { id: "vendorQuote", label: "Vendor quote", kind: "vendor-quote", repeatable: true, group: "installation" },
    { id: "refrigerant", label: "Refrigerant", kind: "refrigerant", repeatable: true, group: "installation" },
    { id: "recovery", label: "Recovery", kind: "lump", markupPercent: 0, defaultCost: null, repeatable: true, group: "installation" },
    { id: "nitrogen", label: "Nitrogen", kind: "lump", markupPercent: 0, defaultCost: null, repeatable: true, group: "installation" },
    { id: "brazing", label: "Acetylene / brazing / solder", kind: "lump", markupPercent: 0, defaultCost: null, repeatable: true, group: "installation" },
    { id: "evacuation", label: "Refrigerant evacuation", kind: "lump", markupPercent: 0, defaultCost: null, repeatable: true, group: "installation" },
    /* Cost and markup come from freight above ($50 at 0%). */
    { id: "freight", label: "Freight", kind: "lump", flat: true, repeatable: true, group: "installation" },
    { id: "crane", label: "Crane", kind: "lump", markupPercent: 20, defaultCost: null, repeatable: true, group: "installation" },
    { id: "subcontractor", label: "Subcontractor", kind: "described-lump", markupPercent: 20, defaultCost: null, repeatable: true, group: "electrician" },
    { id: "material", label: "Other material", kind: "material", repeatable: true, group: "installation" }
  ],

  /* Office mailbox for internal use only. The page never shows it.
     Share opens the native share sheet; the tech picks the recipient.
     Kept here so older mailto helpers and tests can still read it. */
  exportEmail: "jpasters@accutemp-eng.com"
};
