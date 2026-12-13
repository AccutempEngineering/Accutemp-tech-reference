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
      truck.cost below, so the truck does not increase the cost side.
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

  /* Truck charge sell price. cost is what Accutemp counts in the margin.
     BuildOps shows the truck charge at $0 cost. Raise cost if the
     branch wants the truck to reduce margin. */
  truck: {
    repair: 65,
    replacement: 100,
    cost: 0
  },

  /* Replacement freight. Prefilled on a new quote. 0% markup means
     the customer pays this amount and Accutemp's cost is the same. */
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

  /* Replacement line markups. These are markups on cost, not margins.
     sell = cost x (1 + percent/100).
     Equipment at 35% on $3,200 is $4,320, and that line's own margin
     is 25.93%, not 35%. See the note at the top of this file.
     Material lines are NOT in this list. Material uses the price book
     (Bow tiers, or State flat 10%). */
  replacementLineMarkups: {
    equipmentPercent: 35,
    cranePercent: 20,
    subcontractorPercent: 20,
    refrigerantPercent: 200,
    recoveryPercent: 0,
    nitrogenPercent: 0,
    brazingPercent: 0,
    evacuationPercent: 0
  },

  /* Starting values on a new replacement quote.
     Refrigerant is a price per pound. Pounds start blank, so nothing
     is charged until someone enters a quantity.
     Recovery, nitrogen, brazing, and evacuation start blank.
     The BuildOps sample quote used R410A at $10/lb, recovery $100,
     nitrogen $100, brazing $50, and evacuation $50. Type those here
     if a new quote should start with them filled in.
     Freight's starting amount is freight.defaultCost above, not here. */
  replacementDefaults: {
    refrigerantUnitCost: 10,
    recoveryCost: 0,
    nitrogenCost: 0,
    brazingCost: 0,
    evacuationCost: 0
  },

  /* Email Estimate sends a mailto to this mailbox.
     This address must stay in this file only. The page never shows it.
     The button text stays "Email Estimate". */
  exportEmail: "jpasters@accutemp-eng.com"
};
