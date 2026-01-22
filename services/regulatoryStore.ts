/**
 * Regulatory Store - Comprehensive validation rules for food label compliance
 * This module contains detailed regulatory requirements for different standards (FSSAI, FDA, EU FIC)
 */

import { RegulationStandard, RuleCategory } from "../types";

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface RegulatoryRequirement {
  id: string;
  name: string;
  description: string;
  category: RuleCategory;
  mandatory: boolean;
  checkPoints: string[];
  commonViolations: string[];
  legalReference?: string;
}

export interface AllergenInfo {
  name: string;
  alternateNames: string[];
  declarationFormat: string;
}

export interface SymbolRequirement {
  name: string;
  description: string;
  specifications: string;
  placement: string;
  mandatory: boolean;
}

export interface NutrientDeclaration {
  nutrient: string;
  unit: string;
  mandatory: boolean;
  order?: number;
  notes?: string;
}

export interface RegulatoryBody {
  code: RegulationStandard;
  name: string;
  fullName: string;
  country: string;
  website: string;
  keyRegulations: string[];
  requirements: RegulatoryRequirement[];
  allergens: AllergenInfo[];
  symbols: SymbolRequirement[];
  nutrients: NutrientDeclaration[];
  dateFormats: string[];
  additionalGuidelines: string;
}

// ============================================================================
// FSSAI - FOOD SAFETY AND STANDARDS AUTHORITY OF INDIA
// ============================================================================

const FSSAI_ALLERGENS: AllergenInfo[] = [
  { name: "Cereals containing gluten", alternateNames: ["wheat", "rye", "barley", "oats", "spelt", "kamut"], declarationFormat: "Contains: [Allergen] or bold in ingredients" },
  { name: "Crustacean", alternateNames: ["shrimp", "prawn", "crab", "lobster", "crayfish"], declarationFormat: "Contains: [Allergen] or bold in ingredients" },
  { name: "Eggs", alternateNames: ["egg", "albumin", "lysozyme", "mayonnaise", "meringue"], declarationFormat: "Contains: [Allergen] or bold in ingredients" },
  { name: "Fish", alternateNames: ["fish", "fish sauce", "fish oil", "anchovy", "sardine"], declarationFormat: "Contains: [Allergen] or bold in ingredients" },
  { name: "Peanuts", alternateNames: ["peanut", "groundnut", "arachis oil", "monkey nuts"], declarationFormat: "Contains: [Allergen] or bold in ingredients" },
  { name: "Soybeans", alternateNames: ["soy", "soya", "soy lecithin", "tofu", "edamame"], declarationFormat: "Contains: [Allergen] or bold in ingredients" },
  { name: "Milk", alternateNames: ["milk", "cream", "butter", "cheese", "whey", "casein", "lactose", "ghee", "paneer"], declarationFormat: "Contains: [Allergen] or bold in ingredients" },
  { name: "Tree nuts", alternateNames: ["almonds", "cashews", "walnuts", "pistachios", "hazelnuts", "macadamia", "pecans", "brazil nuts"], declarationFormat: "Contains: [Allergen] or bold in ingredients" },
  { name: "Sulphites", alternateNames: ["sulphite", "sulfite", "sulphur dioxide", "SO2", "E220-E228"], declarationFormat: "Must declare if ≥10 mg/kg concentration" },
];

const FSSAI_SYMBOLS: SymbolRequirement[] = [
  {
    name: "Vegetarian Symbol",
    description: "Green filled circle inside a green square outline",
    specifications: "Circle diameter should be minimum 3mm for packages up to 100cm², minimum 5mm for larger packages. Square outline must be clearly visible.",
    placement: "Must be displayed prominently on the Principal Display Panel, near the product name",
    mandatory: true
  },
  {
    name: "Non-Vegetarian Symbol", 
    description: "Brown filled triangle inside a brown square outline",
    specifications: "Triangle should have equal sides, minimum 3mm for packages up to 100cm², minimum 5mm for larger packages. Square outline must be clearly visible.",
    placement: "Must be displayed prominently on the Principal Display Panel, near the product name",
    mandatory: true
  },
  {
    name: "FSSAI Logo",
    description: "Official FSSAI logo with License Number",
    specifications: "Logo must be clearly visible with 'Lic. No.' followed by 14-digit license number. Format: FSSAI Logo + 'Lic. No. XXXXXXXXXXXXXX'",
    placement: "Must be on the label, preferably on Principal Display Panel",
    mandatory: true
  },
  {
    name: "Not for Human Consumption Symbol",
    description: "Black cross within a square outlined in black",
    specifications: "For non-food retail items like Pooja water, Ghee for diya, Pooja oil",
    placement: "Prominently displayed on package",
    mandatory: true // Only for applicable products
  }
];

const FSSAI_NUTRIENTS: NutrientDeclaration[] = [
  { nutrient: "Energy", unit: "kcal", mandatory: true, order: 1, notes: "Must be expressed in kcal per 100g/100ml and per serve" },
  { nutrient: "Protein", unit: "g", mandatory: true, order: 2 },
  { nutrient: "Carbohydrate", unit: "g", mandatory: true, order: 3 },
  { nutrient: "Total Sugars", unit: "g", mandatory: true, order: 4, notes: "Subset of carbohydrates" },
  { nutrient: "Added Sugars", unit: "g", mandatory: true, order: 5, notes: "Must be declared separately from total sugars" },
  { nutrient: "Total Fat", unit: "g", mandatory: true, order: 6 },
  { nutrient: "Saturated Fat", unit: "g", mandatory: true, order: 7, notes: "Subset of total fat" },
  { nutrient: "Trans Fat", unit: "g", mandatory: true, order: 8, notes: "Subset of total fat" },
  { nutrient: "Cholesterol", unit: "mg", mandatory: false, order: 9 },
  { nutrient: "Sodium", unit: "mg", mandatory: true, order: 10 },
  { nutrient: "Dietary Fibre", unit: "g", mandatory: false, order: 11 },
];

const FSSAI_REQUIREMENTS: RegulatoryRequirement[] = [
  {
    id: "FSSAI-001",
    name: "Name of Food",
    description: "The name of food shall be clear, prominent, and indicate the true nature of the food",
    category: "Legal",
    mandatory: true,
    checkPoints: [
      "Name must be clear and concise",
      "Printed in easily understandable font",
      "Must correspond to the classification/nature of food",
      "Should not be misleading",
      "Brand name should not substitute the common/generic name"
    ],
    commonViolations: [
      "Using only brand name without generic food name",
      "Misleading names that don't reflect actual product",
      "Font too small or illegible"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011"
  },
  {
    id: "FSSAI-002",
    name: "List of Ingredients",
    description: "Complete list of ingredients in descending order of composition by weight",
    category: "Ingredients",
    mandatory: true,
    checkPoints: [
      "Heading 'Ingredients' or 'List of Ingredients' must be present",
      "Listed in descending order by weight at time of manufacture",
      "All ingredients must be disclosed including additives",
      "Class names (e.g., 'Emulsifier') must be followed by specific names or INS numbers",
      "Compound ingredients must list their sub-ingredients",
      "Water must be declared if added as ingredient"
    ],
    commonViolations: [
      "Missing ingredient heading",
      "Ingredients not in descending order",
      "Additives without INS numbers",
      "Missing sub-ingredients of compound ingredients"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011 - Regulation 2.2.2"
  },
  {
    id: "FSSAI-003",
    name: "Nutritional Information",
    description: "Nutritional information per 100g/100ml and per serve",
    category: "Regulatory",
    mandatory: true,
    checkPoints: [
      "Title 'Nutritional Information' or 'Nutrition Facts' must be present",
      "Values per 100g or 100ml must be declared",
      "Values per serve should also be declared with serve size",
      "Energy must be in kcal (kilojoules optional)",
      "All mandatory nutrients must be listed in correct order",
      "Percent Daily Value (%DV) based on 2000 kcal diet recommended"
    ],
    commonViolations: [
      "Missing mandatory nutrients",
      "Incorrect units (kJ instead of kcal)",
      "No per-serve information",
      "Missing serve size declaration"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011 - Schedule II"
  },
  {
    id: "FSSAI-004",
    name: "Veg/Non-Veg Declaration",
    description: "Mandatory symbol indicating vegetarian or non-vegetarian food",
    category: "Regulatory",
    mandatory: true,
    checkPoints: [
      "Symbol must be prominently displayed",
      "Green circle in green square for vegetarian",
      "Brown triangle in brown square for non-vegetarian",
      "Must be near the product name on Principal Display Panel",
      "Size must be clearly visible (min 3mm for small packs, 5mm for larger)",
      "Colors must be accurate (green or brown, not faded)"
    ],
    commonViolations: [
      "Symbol missing",
      "Wrong color used",
      "Symbol too small",
      "Symbol placed in obscure location",
      "Faded or unclear symbol"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011 - Regulation 2.2.2(4)"
  },
  {
    id: "FSSAI-005",
    name: "FSSAI Logo and License Number",
    description: "FSSAI logo with 14-digit license number",
    category: "Regulatory",
    mandatory: true,
    checkPoints: [
      "Official FSSAI logo must be displayed",
      "License number must be 14 digits",
      "Format: 'Lic. No.' or 'License No.' followed by number",
      "Must be clearly legible",
      "Logo should not be distorted or modified"
    ],
    commonViolations: [
      "Missing FSSAI logo",
      "Incorrect or incomplete license number",
      "Logo distorted or too small",
      "Expired license number"
    ],
    legalReference: "FSS (Licensing and Registration) Regulations, 2011"
  },
  {
    id: "FSSAI-006",
    name: "Name and Address of Manufacturer/Packer",
    description: "Complete name and address of manufacturer, packer, or brand owner",
    category: "Legal",
    mandatory: true,
    checkPoints: [
      "Full name of manufacturer/packer/brand owner",
      "Complete postal address with PIN code",
      "For imported foods: Importer's name and address required",
      "Must be legible and in the same field of vision"
    ],
    commonViolations: [
      "Incomplete address",
      "Missing PIN code",
      "Only brand name without company details",
      "Missing importer details for imported products"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011 - Regulation 2.2.2(1)(v)"
  },
  {
    id: "FSSAI-007",
    name: "Net Quantity Declaration",
    description: "Net quantity in metric units as per Legal Metrology Act",
    category: "Legal",
    mandatory: true,
    checkPoints: [
      "Net quantity must be declared",
      "Must use metric units (g, kg, ml, L)",
      "Font size must comply with Legal Metrology Act",
      "Must be in the same field of vision as product name",
      "For solid in liquid: Drained weight should also be mentioned"
    ],
    commonViolations: [
      "Font size too small",
      "Non-metric units used",
      "Net quantity not prominent",
      "Missing drained weight for applicable products"
    ],
    legalReference: "Legal Metrology (Packaged Commodities) Rules, 2011"
  },
  {
    id: "FSSAI-008",
    name: "Batch/Lot/Code Number",
    description: "Batch identification for traceability",
    category: "Regulatory",
    mandatory: true,
    checkPoints: [
      "Batch No., Lot No., or Code No. must be present",
      "Must be clearly marked with prefix 'Batch No.' or 'Lot No.' or 'Code No.'",
      "Should enable traceability",
      "Can be embossed, stamped, or printed"
    ],
    commonViolations: [
      "Missing batch number",
      "Illegible batch code",
      "No prefix identifying it as batch/lot number"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011 - Regulation 2.2.2(1)(viii)"
  },
  {
    id: "FSSAI-009",
    name: "Date Marking",
    description: "Manufacturing date and expiry/best before date",
    category: "Regulatory",
    mandatory: true,
    checkPoints: [
      "Date of Manufacture or Packaging - MANDATORY",
      "Best Before or Use By/Expiry Date - MANDATORY",
      "Format should be clear (DD/MM/YYYY or MM/YYYY)",
      "Month should be in words or numbers (not ambiguous)",
      "Dates must be in same field of vision",
      "Must not be altered or tampered"
    ],
    commonViolations: [
      "Missing manufacture date",
      "Missing expiry date",
      "Ambiguous date format",
      "Dates not clearly visible",
      "Tampered or overprinted dates"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011 - Regulation 2.2.2(1)(vii)"
  },
  {
    id: "FSSAI-010",
    name: "Food Additives Declaration",
    description: "Declaration of all food additives with class name and specific name/INS number",
    category: "Ingredients",
    mandatory: true,
    checkPoints: [
      "All additives must be declared in ingredient list",
      "Class name required (e.g., 'Preservative', 'Emulsifier', 'Colour')",
      "Specific name or INS number in parentheses",
      "Format: Class Name (Specific Name or INS No.)",
      "Colors must use specific names or numbers"
    ],
    commonViolations: [
      "Missing class names",
      "Missing INS numbers",
      "Undeclared additives",
      "Incorrect INS numbers"
    ],
    legalReference: "FSS (Food Product Standards and Food Additives) Regulations, 2011"
  },
  {
    id: "FSSAI-011",
    name: "Allergen Declaration",
    description: "Declaration of common food allergens",
    category: "Ingredients",
    mandatory: true,
    checkPoints: [
      "All allergens must be declared",
      "'Contains:' statement or emphasized in ingredients",
      "Allergens should be highlighted (bold, different color, or underline)",
      "Must include: cereals with gluten, crustacean, eggs, fish, peanuts, soybeans, milk, tree nuts",
      "Sulphites must be declared if ≥10 mg/kg",
      "'May contain' for cross-contamination risks"
    ],
    commonViolations: [
      "Allergens not highlighted",
      "Missing allergen declaration",
      "Incomplete allergen list",
      "Missing 'may contain' warnings"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011 - Regulation 2.2.2(6)"
  },
  {
    id: "FSSAI-012",
    name: "Country of Origin (Imported Foods)",
    description: "Declaration of country of origin for imported foods",
    category: "Legal",
    mandatory: true,
    checkPoints: [
      "Country of Origin must be declared for imported foods",
      "Importer's name and address in India required",
      "FSSAI import license number required",
      "Must comply with FSS (Import) Regulations, 2017"
    ],
    commonViolations: [
      "Missing country of origin",
      "Missing importer details",
      "Invalid import license"
    ],
    legalReference: "FSS (Import) Regulations, 2017"
  },
  {
    id: "FSSAI-013",
    name: "Instructions for Use",
    description: "Usage instructions including storage and reconstitution",
    category: "Legal",
    mandatory: false,
    checkPoints: [
      "Storage instructions if special storage required",
      "Reconstitution instructions if applicable",
      "'Refrigerate after opening' if needed",
      "Cooking/heating instructions if required",
      "Should be clear and in consumer-understandable language"
    ],
    commonViolations: [
      "Missing storage instructions for perishables",
      "Incomplete reconstitution instructions",
      "Instructions in foreign language only"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011 - Regulation 2.2.2(1)(x)"
  },
  {
    id: "FSSAI-014",
    name: "Consumer Care Details",
    description: "Customer care contact information",
    category: "Legal",
    mandatory: true,
    checkPoints: [
      "Customer care phone number or email",
      "Should be toll-free or local number",
      "Must be functional and responsive"
    ],
    commonViolations: [
      "Missing customer care details",
      "Non-functional contact numbers",
      "No email provided"
    ],
    legalReference: "FSS (Packaging and Labelling) Regulations, 2011"
  },
  {
    id: "FSSAI-015",
    name: "MRP (Maximum Retail Price)",
    description: "Maximum Retail Price inclusive of all taxes",
    category: "Legal",
    mandatory: true,
    checkPoints: [
      "MRP must be declared",
      "Must include 'MRP' or 'Maximum Retail Price'",
      "Must state 'Inclusive of all taxes'",
      "Must be in Indian Rupees",
      "Font size as per Legal Metrology requirements"
    ],
    commonViolations: [
      "Missing MRP",
      "Not stating 'inclusive of all taxes'",
      "Font too small"
    ],
    legalReference: "Legal Metrology (Packaged Commodities) Rules, 2011"
  }
];

export const FSSAI_REGULATIONS: RegulatoryBody = {
  code: "FSSAI",
  name: "FSSAI",
  fullName: "Food Safety and Standards Authority of India",
  country: "India",
  website: "https://www.fssai.gov.in",
  keyRegulations: [
    "Food Safety and Standards Act, 2006",
    "FSS (Packaging and Labelling) Regulations, 2011",
    "FSS (Food Product Standards and Food Additives) Regulations, 2011",
    "FSS (Licensing and Registration) Regulations, 2011",
    "FSS (Import) Regulations, 2017",
    "Legal Metrology (Packaged Commodities) Rules, 2011"
  ],
  requirements: FSSAI_REQUIREMENTS,
  allergens: FSSAI_ALLERGENS,
  symbols: FSSAI_SYMBOLS,
  nutrients: FSSAI_NUTRIENTS,
  dateFormats: ["DD/MM/YYYY", "DD-MM-YYYY", "DD MMM YYYY", "MMM YYYY"],
  additionalGuidelines: `
    FSSAI CRITICAL VALIDATION POINTS:
    
    1. VEGETARIAN/NON-VEGETARIAN SYMBOL (MOST CRITICAL):
       - Vegetarian: Green filled circle inside green square outline
       - Non-Vegetarian: Brown filled triangle inside brown square outline
       - Must be prominently placed near product name
       - Minimum size: 3mm for packs ≤100cm², 5mm for larger packs
    
    2. FSSAI LICENSE:
       - Must display official FSSAI logo
       - 14-digit license number format
       - Prefix: "Lic. No." or "License No."
    
    3. NUTRITIONAL INFORMATION:
       - Per 100g/100ml MANDATORY
       - Per serve RECOMMENDED
       - Energy MUST be in kcal
       - Mandatory nutrients: Energy, Protein, Carbohydrate, Total Sugars, Added Sugars, Total Fat, Saturated Fat, Trans Fat, Sodium
    
    4. DATE FORMATS:
       - Manufacturing Date: "Mfg. Date" or "Date of Manufacture" or "Pkg. Date"
       - Expiry: "Best Before" or "Use By" or "Expiry Date"
       - Format: Clearly unambiguous (day before month)
    
    5. ALLERGEN DECLARATION:
       - Must highlight: Cereals with gluten, Crustacean, Eggs, Fish, Peanuts, Soybeans, Milk, Tree nuts
       - Sulphites if ≥10 mg/kg
       - Use "Contains:" statement or bold in ingredients
    
    6. ADDITIVES:
       - Format: Class Name (Specific Name or INS XXX)
       - Example: "Preservative (INS 211)" or "Emulsifier (Soy Lecithin)"
  `
};

// ============================================================================
// FDA - FOOD AND DRUG ADMINISTRATION (USA)
// ============================================================================

const FDA_ALLERGENS: AllergenInfo[] = [
  { name: "Milk", alternateNames: ["milk", "cream", "butter", "cheese", "whey", "casein", "lactose"], declarationFormat: "Contains: Milk" },
  { name: "Eggs", alternateNames: ["egg", "albumin", "lysozyme", "mayonnaise"], declarationFormat: "Contains: Eggs" },
  { name: "Fish", alternateNames: ["fish", "anchovy", "bass", "catfish", "cod", "flounder", "salmon", "tuna"], declarationFormat: "Contains: Fish (species)" },
  { name: "Crustacean shellfish", alternateNames: ["crab", "lobster", "shrimp", "prawn"], declarationFormat: "Contains: Crustacean shellfish (species)" },
  { name: "Tree nuts", alternateNames: ["almonds", "cashews", "walnuts", "pecans", "pistachios"], declarationFormat: "Contains: Tree nuts (species)" },
  { name: "Peanuts", alternateNames: ["peanut", "groundnut"], declarationFormat: "Contains: Peanuts" },
  { name: "Wheat", alternateNames: ["wheat", "flour", "bread", "durum", "semolina"], declarationFormat: "Contains: Wheat" },
  { name: "Soybeans", alternateNames: ["soy", "soya", "soy lecithin", "tofu"], declarationFormat: "Contains: Soy" },
  { name: "Sesame", alternateNames: ["sesame", "tahini", "sesame oil"], declarationFormat: "Contains: Sesame" },
];

const FDA_NUTRIENTS: NutrientDeclaration[] = [
  { nutrient: "Calories", unit: "kcal", mandatory: true, order: 1 },
  { nutrient: "Total Fat", unit: "g", mandatory: true, order: 2 },
  { nutrient: "Saturated Fat", unit: "g", mandatory: true, order: 3 },
  { nutrient: "Trans Fat", unit: "g", mandatory: true, order: 4 },
  { nutrient: "Cholesterol", unit: "mg", mandatory: true, order: 5 },
  { nutrient: "Sodium", unit: "mg", mandatory: true, order: 6 },
  { nutrient: "Total Carbohydrate", unit: "g", mandatory: true, order: 7 },
  { nutrient: "Dietary Fiber", unit: "g", mandatory: true, order: 8 },
  { nutrient: "Total Sugars", unit: "g", mandatory: true, order: 9 },
  { nutrient: "Added Sugars", unit: "g", mandatory: true, order: 10 },
  { nutrient: "Protein", unit: "g", mandatory: true, order: 11 },
  { nutrient: "Vitamin D", unit: "mcg", mandatory: true, order: 12 },
  { nutrient: "Calcium", unit: "mg", mandatory: true, order: 13 },
  { nutrient: "Iron", unit: "mg", mandatory: true, order: 14 },
  { nutrient: "Potassium", unit: "mg", mandatory: true, order: 15 },
];

const FDA_REQUIREMENTS: RegulatoryRequirement[] = [
  {
    id: "FDA-001",
    name: "Principal Display Panel (PDP)",
    description: "Main panel visible to consumers containing product identity and net quantity",
    category: "Legal",
    mandatory: true,
    checkPoints: [
      "Statement of Identity (product name) must be prominent",
      "Net Quantity in bottom 30% of PDP",
      "Must be in both metric and US customary units"
    ],
    commonViolations: ["Net quantity not in bottom 30%", "Missing metric units"],
    legalReference: "21 CFR 101.1"
  },
  {
    id: "FDA-002",
    name: "Nutrition Facts Panel",
    description: "Standardized nutrition label format",
    category: "Regulatory",
    mandatory: true,
    checkPoints: [
      "Title 'Nutrition Facts' in bold",
      "Serving size in household and metric units",
      "Servings per container",
      "Calories prominently displayed",
      "All mandatory nutrients in correct order",
      "%Daily Value based on 2000 calorie diet"
    ],
    commonViolations: ["Wrong nutrient order", "Missing %DV", "Incorrect serving size format"],
    legalReference: "21 CFR 101.9"
  },
  {
    id: "FDA-003",
    name: "Ingredient Statement",
    description: "List of ingredients in descending order by weight",
    category: "Ingredients",
    mandatory: true,
    checkPoints: [
      "Listed in descending order of predominance",
      "Common names used",
      "Allergens declared in 'Contains' statement or parenthetically"
    ],
    commonViolations: ["Allergens not highlighted", "Ingredients not in order"],
    legalReference: "21 CFR 101.4"
  },
  {
    id: "FDA-004",
    name: "Allergen Declaration",
    description: "Major food allergens must be declared",
    category: "Ingredients",
    mandatory: true,
    checkPoints: [
      "Contains statement for major allergens",
      "9 major allergens: milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, soybeans, sesame",
      "Specific species for fish, shellfish, tree nuts"
    ],
    commonViolations: ["Missing allergen declaration", "Generic terms without specifics"],
    legalReference: "Food Allergen Labeling and Consumer Protection Act (FALCPA)"
  }
];

export const FDA_REGULATIONS: RegulatoryBody = {
  code: "FDA",
  name: "FDA",
  fullName: "Food and Drug Administration",
  country: "United States of America",
  website: "https://www.fda.gov",
  keyRegulations: [
    "Federal Food, Drug, and Cosmetic Act",
    "Code of Federal Regulations Title 21",
    "Food Allergen Labeling and Consumer Protection Act (FALCPA)",
    "Nutrition Labeling and Education Act (NLEA)"
  ],
  requirements: FDA_REQUIREMENTS,
  allergens: FDA_ALLERGENS,
  symbols: [],
  nutrients: FDA_NUTRIENTS,
  dateFormats: ["MM/DD/YYYY", "MMM DD, YYYY"],
  additionalGuidelines: `
    FDA CRITICAL VALIDATION POINTS:
    
    1. NUTRITION FACTS PANEL:
       - Title must be "Nutrition Facts" (exact wording, bold)
       - Serving size in household AND metric units
       - Calories in larger, bolder font
       - %DV based on 2,000 calorie diet
       - Footnote about daily values
    
    2. ALLERGEN LABELING:
       - "Contains:" statement required for 9 major allergens
       - Or allergen in parentheses after ingredient
       - Species required for fish, shellfish, tree nuts
    
    3. NET QUANTITY:
       - Must be in bottom 30% of PDP
       - Both metric AND US customary (oz, fl oz, lb)
       - Minimum font size requirements
    
    4. INGREDIENT STATEMENT:
       - "Ingredients:" heading required
       - Descending order by weight
       - Common/usual names required
  `
};

// ============================================================================
// EU FIC - EUROPEAN UNION FOOD INFORMATION TO CONSUMERS
// ============================================================================

const EU_ALLERGENS: AllergenInfo[] = [
  { name: "Cereals containing gluten", alternateNames: ["wheat", "rye", "barley", "oats", "spelt", "kamut"], declarationFormat: "Emphasized (bold/italic/underline) in ingredients list" },
  { name: "Crustaceans", alternateNames: ["crab", "lobster", "shrimp", "prawn"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Eggs", alternateNames: ["egg", "albumin"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Fish", alternateNames: ["fish", "anchovy", "cod", "salmon"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Peanuts", alternateNames: ["peanut", "groundnut"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Soybeans", alternateNames: ["soy", "soya"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Milk", alternateNames: ["milk", "cream", "butter", "cheese", "whey", "lactose"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Nuts", alternateNames: ["almonds", "hazelnuts", "walnuts", "cashews", "pecans", "brazil nuts", "pistachios", "macadamia"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Celery", alternateNames: ["celery", "celeriac"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Mustard", alternateNames: ["mustard", "mustard seeds", "mustard oil"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Sesame seeds", alternateNames: ["sesame", "tahini"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Sulphur dioxide and sulphites", alternateNames: ["sulphite", "sulfite", "SO2"], declarationFormat: "Emphasized if >10 mg/kg or 10 mg/L" },
  { name: "Lupin", alternateNames: ["lupin", "lupine"], declarationFormat: "Emphasized in ingredients list" },
  { name: "Molluscs", alternateNames: ["mussels", "oysters", "squid", "octopus", "snails"], declarationFormat: "Emphasized in ingredients list" },
];

const EU_NUTRIENTS: NutrientDeclaration[] = [
  { nutrient: "Energy", unit: "kJ/kcal", mandatory: true, order: 1, notes: "Must show both kJ and kcal" },
  { nutrient: "Fat", unit: "g", mandatory: true, order: 2 },
  { nutrient: "Saturates", unit: "g", mandatory: true, order: 3, notes: "of which saturates" },
  { nutrient: "Carbohydrate", unit: "g", mandatory: true, order: 4 },
  { nutrient: "Sugars", unit: "g", mandatory: true, order: 5, notes: "of which sugars" },
  { nutrient: "Protein", unit: "g", mandatory: true, order: 6 },
  { nutrient: "Salt", unit: "g", mandatory: true, order: 7, notes: "Not sodium - must convert" },
];

const EU_REQUIREMENTS: RegulatoryRequirement[] = [
  {
    id: "EU-001",
    name: "Name of Food",
    description: "Legal name, customary name, or descriptive name",
    category: "Legal",
    mandatory: true,
    checkPoints: [
      "Legal name if defined in legislation",
      "Customary name if commonly understood",
      "Descriptive name if no legal/customary name exists"
    ],
    commonViolations: ["Using only brand name", "Misleading product name"],
    legalReference: "Regulation (EU) No 1169/2011, Article 17"
  },
  {
    id: "EU-002",
    name: "Allergen Emphasization",
    description: "Allergens must be emphasized in ingredient list",
    category: "Ingredients",
    mandatory: true,
    checkPoints: [
      "14 allergens must be emphasized (bold, italics, underline, or color)",
      "Must stand out from rest of ingredients",
      "'Contains' statement NOT recommended if list exists"
    ],
    commonViolations: ["Allergens not emphasized", "Using 'Contains' instead of emphasizing"],
    legalReference: "Regulation (EU) No 1169/2011, Article 21"
  },
  {
    id: "EU-003",
    name: "QUID (Quantitative Ingredient Declaration)",
    description: "Percentage of key ingredients",
    category: "Ingredients",
    mandatory: true,
    checkPoints: [
      "% for ingredients in product name",
      "% for ingredients in images/graphics",
      "% for ingredients essential to characterization"
    ],
    commonViolations: ["Missing QUID for named ingredients", "No % shown"],
    legalReference: "Regulation (EU) No 1169/2011, Article 22"
  },
  {
    id: "EU-004",
    name: "Nutrition Declaration",
    description: "Mandatory nutrition information per 100g/100ml",
    category: "Regulatory",
    mandatory: true,
    checkPoints: [
      "Energy in both kJ and kcal",
      "Big 7 in order: Energy, Fat, Saturates, Carbohydrate, Sugars, Protein, Salt",
      "Per 100g or 100ml mandatory",
      "Per portion optional"
    ],
    commonViolations: ["Missing kJ", "Salt shown as Sodium", "Wrong order"],
    legalReference: "Regulation (EU) No 1169/2011, Article 30"
  }
];

export const EU_FIC_REGULATIONS: RegulatoryBody = {
  code: "EU_FIC",
  name: "EU FIC",
  fullName: "European Union Food Information to Consumers Regulation",
  country: "European Union",
  website: "https://eur-lex.europa.eu",
  keyRegulations: [
    "Regulation (EU) No 1169/2011",
    "Regulation (EC) No 1924/2006 (Nutrition and Health Claims)",
    "Regulation (EU) No 1308/2013 (CMO)"
  ],
  requirements: EU_REQUIREMENTS,
  allergens: EU_ALLERGENS,
  symbols: [],
  nutrients: EU_NUTRIENTS,
  dateFormats: ["DD/MM/YYYY", "DD.MM.YYYY", "DD-MM-YYYY"],
  additionalGuidelines: `
    EU FIC CRITICAL VALIDATION POINTS:
    
    1. ALLERGEN DECLARATION:
       - 14 allergens (more than FDA/FSSAI)
       - MUST be emphasized in ingredients (bold/italic/underline)
       - "Contains" statement NOT recommended if ingredient list present
       - Includes: Celery, Mustard, Sesame, Lupin, Molluscs (not in FDA)
    
    2. NUTRITION DECLARATION:
       - Energy: BOTH kJ AND kcal required
       - Salt (NOT sodium) - multiply sodium by 2.5
       - Order: Energy → Fat → Saturates → Carbohydrate → Sugars → Protein → Salt
       - Per 100g/100ml mandatory, per portion optional
    
    3. QUID:
       - Quantitative Ingredient Declaration
       - % required for ingredients in name, images, or essential to product
    
    4. MINIMUM FONT SIZE:
       - x-height ≥ 1.2mm for packages > 80cm²
       - x-height ≥ 0.9mm for packages ≤ 80cm²
    
    5. ORIGIN LABELING:
       - Required for certain products (beef, fish, olive oil, honey)
       - Required if absence would mislead
  `
};

// ============================================================================
// GENERAL BEST PRACTICES
// ============================================================================

export const GENERAL_REGULATIONS: RegulatoryBody = {
  code: "GENERAL",
  name: "General",
  fullName: "General Best Practices for Food Labeling",
  country: "Global",
  website: "",
  keyRegulations: ["Codex Alimentarius"],
  requirements: [
    {
      id: "GEN-001",
      name: "Spelling & Grammar",
      description: "All text must be free of spelling and grammatical errors",
      category: "Spelling",
      mandatory: true,
      checkPoints: ["Check all visible text", "Verify ingredient names", "Check brand name spelling"],
      commonViolations: ["Typos in ingredients", "Grammatical errors in descriptions"]
    },
    {
      id: "GEN-002",
      name: "Legibility",
      description: "Text must be readable with adequate contrast",
      category: "Fonts",
      mandatory: true,
      checkPoints: ["Font size adequate", "High contrast against background", "Clear typeface"],
      commonViolations: ["Font too small", "Poor contrast", "Decorative fonts hard to read"]
    },
    {
      id: "GEN-003",
      name: "Barcode",
      description: "Barcode must be scannable with quiet zones",
      category: "Barcodes",
      mandatory: true,
      checkPoints: ["Barcode present", "Quiet zones (white space) around barcode", "Not distorted"],
      commonViolations: ["No quiet zone", "Barcode too small", "Printed on curved surface"]
    }
  ],
  allergens: [],
  symbols: [],
  nutrients: [],
  dateFormats: [],
  additionalGuidelines: `
    GENERAL BEST PRACTICES:
    
    1. LEGIBILITY:
       - Minimum 1mm x-height for small text
       - High contrast (dark on light or light on dark)
       - Sans-serif fonts recommended for small text
    
    2. BARCODES:
       - Quiet zone minimum 10x module width
       - Adequate size for scanning
       - Good print quality
    
    3. BRANDING:
       - Logos must be clear and undistorted
       - Brand colors consistent
       - No pixelation
  `
};

// ============================================================================
// REGULATORY STORE - MAIN EXPORT
// ============================================================================

export const REGULATORY_STORE: Record<RegulationStandard, RegulatoryBody> = {
  FSSAI: FSSAI_REGULATIONS,
  FDA: FDA_REGULATIONS,
  EU_FIC: EU_FIC_REGULATIONS,
  GENERAL: GENERAL_REGULATIONS
};

/**
 * Get comprehensive regulatory requirements for a specific standard
 */
export function getRegulatoryRequirements(standard: RegulationStandard): RegulatoryBody {
  return REGULATORY_STORE[standard];
}

/**
 * Get formatted prompt context for AI analysis
 */
export function getAIPromptContext(standard: RegulationStandard, categories: string[]): string {
  const regulations = REGULATORY_STORE[standard];
  
  // Filter requirements by active categories
  const relevantRequirements = regulations.requirements.filter(req => 
    categories.includes(req.category)
  );
  
  // Build comprehensive prompt
  let prompt = `
# ${regulations.fullName} (${regulations.country})
## Reference: ${regulations.website}

## KEY REGULATIONS:
${regulations.keyRegulations.map(r => `- ${r}`).join('\n')}

## MANDATORY REQUIREMENTS TO CHECK:
${relevantRequirements.map(req => `
### ${req.id}: ${req.name} ${req.mandatory ? '[MANDATORY]' : '[OPTIONAL]'}
**Description:** ${req.description}
**Category:** ${req.category}
**Check Points:**
${req.checkPoints.map(cp => `  ✓ ${cp}`).join('\n')}
**Common Violations:**
${req.commonViolations.map(cv => `  ⚠ ${cv}`).join('\n')}
${req.legalReference ? `**Legal Reference:** ${req.legalReference}` : ''}
`).join('\n')}
`;

  // Add allergen information if Ingredients category is active
  if (categories.includes('Ingredients') && regulations.allergens.length > 0) {
    prompt += `
## ALLERGENS TO CHECK (CRITICAL):
${regulations.allergens.map(a => `- **${a.name}**: ${a.alternateNames.join(', ')}
  Declaration: ${a.declarationFormat}`).join('\n')}
`;
  }

  // Add symbol information if Regulatory category is active
  if (categories.includes('Regulatory') && regulations.symbols.length > 0) {
    prompt += `
## MANDATORY SYMBOLS TO VERIFY:
${regulations.symbols.map(s => `- **${s.name}** ${s.mandatory ? '[MANDATORY]' : '[IF APPLICABLE]'}
  ${s.description}
  Specifications: ${s.specifications}
  Placement: ${s.placement}`).join('\n')}
`;
  }

  // Add nutrient information if Regulatory category is active
  if (categories.includes('Regulatory') && regulations.nutrients.length > 0) {
    prompt += `
## NUTRITION DECLARATION ORDER (VERIFY SEQUENCE):
${regulations.nutrients.filter(n => n.mandatory).map(n => 
  `${n.order}. ${n.nutrient} (${n.unit})${n.notes ? ` - ${n.notes}` : ''}`
).join('\n')}
`;
  }

  // Add additional guidelines
  prompt += `
## ADDITIONAL VALIDATION GUIDELINES:
${regulations.additionalGuidelines}
`;

  return prompt;
}

/**
 * Get list of all allergens for a standard
 */
export function getAllergens(standard: RegulationStandard): AllergenInfo[] {
  return REGULATORY_STORE[standard].allergens;
}

/**
 * Get mandatory symbols for a standard
 */
export function getMandatorySymbols(standard: RegulationStandard): SymbolRequirement[] {
  return REGULATORY_STORE[standard].symbols.filter(s => s.mandatory);
}

/**
 * Get nutrient declaration order for a standard
 */
export function getNutrientOrder(standard: RegulationStandard): NutrientDeclaration[] {
  return REGULATORY_STORE[standard].nutrients.sort((a, b) => (a.order || 0) - (b.order || 0));
}
