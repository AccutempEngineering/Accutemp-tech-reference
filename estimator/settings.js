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
      rate, including the hour buffer). The truck charge is part of
      the line-markup total. Its cost stays $0 unless you set
      truckCost below, so the truck does not increase the cost side.
      The suggestion is a replacement bottom line. It is not an extra
      charge added on top of the lines.

   FLOOR AND WARN MARGIN
   targetMarginPercent (35) is the floor.
   Margin = (price - cost) / price.
   The customer total that hits a margin M is cost / (1 - M/100).

   With warnMarginPercent set to null, there are two states:
   Under 35%: red flag, and the customer total that hits 35%.
   35% and above: green. No warning.
   The yellow band is off. To turn it back on, set warnMarginPercent
   to a number above the floor (for example 40). Do not delete the
   yellow-flag code. While it is null, the page, email, and PDF do
   not mention that second percent.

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
     contract is Contract Commercial.
     tm is Repair / T&M. quoted is Replacement / Install.
     Contract Commercial is $100 in both modes.
     Bow is $65 on T&M and $100 on quoted work.
     State is $0 on T&M, so the truck line is left off the quote,
     and $100 on quoted work. A tm of 0 hides the line. It is not shown as $0.
     Changing the price book on the page updates the truck line. */
  truckCharge: {
    bow: { tm: 65, quoted: 100 },
    state: { tm: 0, quoted: 100 },
    contract: { tm: 100, quoted: 100 }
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
     Under the floor: red, with the price that hits the floor.
     At or above the floor: green. No warning.
     warnMarginPercent is the optional yellow band. It is off while
     null. To re-enable it, set a number above the floor, for example
     40. A margin from the floor up to but not including that number
     then shows a yellow flag and the price that would hit it.
     Leave the yellow-flag code in place. */
  targetMarginPercent: 35,
  warnMarginPercent: null,

  /* Added to estimated replacement hours before billing.
     25 means billable hours = estimated hours x 1.25.
     Those billable hours are what the customer is charged (price-book
     rate) and what Accutemp's labor cost uses (internal rate), because
     the quote is carrying those hours. Repair / T&M does not use this. */
  laborBufferPercent: 25,

  /* Equipment line markup. Not a margin. See the note at the top.
     $3,200 at 35% sells for $4,320, and that line's own margin is 25.93%.
     Other replacement extras are in replacementExtras below, not here. */
  replacementLineMarkups: {
    equipmentPercent: 35
  },

  /* Refrigerant gases. markupPercent is on the $/lb the tech enters.
     Only R-410A at 200% is confirmed. Every other gas defaults to
     200% until the branch confirms a different markup. Change one
     gas here without touching the page.
     defaultUnitCost prefills $/lb when that gas is chosen. null means
     the cost box starts blank so the tech enters the actual cost.
     The old BuildOps example used R-410A at $10/lb. Leave this null
     unless you want that cost filled in automatically. */
  refrigerantDefaultMarkupPercent: 200,
  refrigerants: [
    { id: "r454b", label: "R-454B", markupPercent: 200, defaultUnitCost: null },
    { id: "r32", label: "R-32", markupPercent: 200, defaultUnitCost: null },
    { id: "r410a", label: "R-410A", markupPercent: 200, defaultUnitCost: null },
    { id: "r22", label: "R-22", markupPercent: 200, defaultUnitCost: null },
    { id: "r407c", label: "R-407C", markupPercent: 200, defaultUnitCost: null },
    { id: "r404a", label: "R-404A", markupPercent: 200, defaultUnitCost: null },
    { id: "r134a", label: "R-134a", markupPercent: 200, defaultUnitCost: null },
    { id: "r448a", label: "R-448A", markupPercent: 200, defaultUnitCost: null },
    { id: "r449a", label: "R-449A", markupPercent: 200, defaultUnitCost: null },
    { id: "other", label: "Other", markupPercent: 200, defaultUnitCost: null }
  ],

  /* When a replacement quote has at least one Vendor quote line, the
     whole job is priced to a margin target on total Accutemp cost
     (vendor quote totals + labor at the internal rate with the hour
     buffer + other lines at cost + truck cost). Sell = cost /
     (1 - targetMarginPercent/100). The tier is picked from job cost
     in dollars: the first row whose maxJobCost is null or >= job cost
     wins. targetMarginPercent is the price; floorMarginPercent is the
     red-flag floor for that quoted job. Per-part markup tiers are not
     used on those jobs. Edit the rows here to change the bands. */
  vendorQuote: {
    marginTiers: [
      { maxJobCost: 5000, targetMarginPercent: 42, floorMarginPercent: 40, label: "Small quoted job" },
      { maxJobCost: null, targetMarginPercent: 38, floorMarginPercent: 35, label: "Install / large job" }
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

  /* Email Estimate uses this mailbox.
     With vendor-quote attachments, the page opens the share sheet and
     copies this address to the clipboard (never shown on screen).
     Without attachments, or when file sharing is unavailable, it falls
     back to mailto. This address must stay in this file only.
     The button text stays "Email Estimate". */
  exportEmail: "jpasters@accutemp-eng.com"
};
