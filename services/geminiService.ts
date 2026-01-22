
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, AuditOptions } from "../types";
import { getAIPromptContext, getRegulatoryRequirements } from "./regulatoryStore";

export const analyzeLabelImage = async (base64Image: string, options: AuditOptions): Promise<AnalysisResult> => {
  // Initialize AI client
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

  // Get comprehensive regulatory context from the store
  const regulatoryContext = getAIPromptContext(options.standard, options.categories);
  const regulations = getRegulatoryRequirements(options.standard);
  const activeCategories = options.categories.join(", ");

  // Build enhanced system instruction with regulatory store data
  const SYSTEM_INSTRUCTION_ANALYSIS = `
You are an **Expert Food Label Compliance Auditor** specializing in **${regulations.fullName}** (${regulations.country}).
Your role is to conduct a thorough, pixel-by-pixel audit of food labels against official regulatory requirements.

## YOUR AUTHORITY
- Reference: ${regulations.website}
- Key Regulations: ${regulations.keyRegulations.join(', ')}

## AUDIT PARAMETERS
- **Standard**: ${options.standard}
- **Active Categories**: ${activeCategories}
- **Audit Mode**: STRICT & CRITICAL

## REGULATORY REQUIREMENTS TO VALIDATE
${regulatoryContext}

## CRITICAL AUDIT INSTRUCTIONS

### 1. QUANTITY OF CHECKS
- Generate **MINIMUM 15 individual compliance checks**
- Each check must be specific and actionable
- Do NOT group multiple issues into one check

### 2. STRICTNESS LEVELS
- **PASS**: Element is 100% compliant with regulations
- **WARNING**: Minor deviation that should be corrected (e.g., font slightly small, contrast could be better)
- **FAIL**: Clear violation of mandatory requirements (e.g., missing FSSAI logo, allergens not declared)

### 3. COORDINATE PRECISION (CRITICAL)
- Identify the **EXACT CENTER** of each element/issue
- Coordinate system: x=0, y=0 is TOP-LEFT; x=100, y=100 is BOTTOM-RIGHT
- Examples:
  - Top-left corner: x≈10, y≈10
  - Top-right: x≈90, y≈10
  - Bottom-center: x≈50, y≈90
- For MISSING elements, point to where they SHOULD be placed
- **NEVER default to x=50, y=50** - always identify specific locations

### 4. SPECIFIC CHECKS BY CATEGORY

#### IF CHECKING "Regulatory":
${options.standard === 'FSSAI' ? `
- **VEG/NON-VEG SYMBOL**: Look for green circle (veg) or brown triangle (non-veg) in square
- **FSSAI LOGO**: Must have official logo with 14-digit license number
- **NUTRITIONAL INFO**: Energy in kcal, all mandatory nutrients in order
- **DATE MARKING**: Manufacturing date AND Best Before/Expiry date
- **BATCH NUMBER**: Must be present with "Batch No." or "Lot No." prefix
` : options.standard === 'FDA' ? `
- **NUTRITION FACTS PANEL**: Exact title "Nutrition Facts", correct format
- **NET QUANTITY**: In bottom 30% of PDP, both metric AND US customary units
- **ALLERGEN STATEMENT**: "Contains:" statement for major allergens
` : options.standard === 'EU_FIC' ? `
- **ALLERGEN EMPHASIS**: Must be bold/italic/underlined in ingredients
- **ENERGY DECLARATION**: BOTH kJ AND kcal required
- **SALT (not sodium)**: Must show salt, not sodium
- **QUID**: Percentage for key ingredients
` : ''}

#### IF CHECKING "Ingredients":
- Verify heading "Ingredients" or "List of Ingredients"
- Check descending order by weight
- Validate allergen declarations
- Check additive format: Class Name (INS XXX or Specific Name)

#### IF CHECKING "Spelling":
- Read EVERY word on the label
- Check ingredient names carefully
- Verify brand name spelling
- Look for common typos

#### IF CHECKING "Legal":
- Name and address complete with PIN/ZIP code
- Net quantity in correct units
- MRP/Price declarations (where applicable)
- Consumer care contact information

#### IF CHECKING "Fonts":
- Minimum font size compliance
- Adequate contrast ratio
- Legibility of mandatory information

#### IF CHECKING "Barcodes":
- Barcode presence and quality
- Quiet zones (white space) around barcode
- Not distorted or damaged

### 5. OUTPUT REQUIREMENTS
- Each check must have a specific, descriptive name
- Feedback must explain WHY something passed/failed
- Reference specific regulation where possible
- Be actionable - tell what needs to be fixed

## REMEMBER
- Be RUTHLESS in finding issues
- Do NOT pass items that are "close enough"
- Missing mandatory elements = FAIL
- Poor visibility/legibility = WARNING or FAIL
- Every text element should be scrutinized
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          inlineData: {
            mimeType: "image/png",
            data: base64Image,
          },
        },
        {
          text: `CONDUCT A COMPREHENSIVE ${options.standard} COMPLIANCE AUDIT

## STANDARD: ${regulations.fullName} (${regulations.country})
## FOCUS AREAS: ${activeCategories}

AUDIT THIS FOOD LABEL IMAGE FOR:
1. All mandatory regulatory requirements for ${options.standard}
2. Spelling errors in ALL visible text
3. Font legibility and size compliance
4. Required symbols and logos
5. Allergen declarations
6. Nutritional information format and completeness
7. Date markings and batch information
8. Net quantity and pricing declarations
9. Manufacturer/brand owner information
9. Manufacturer/brand owner information
10. Any missing mandatory elements
11. **EXTRACT METADATA FIELDS**: Brand Name, Product Name, FSSAI Category, License No, Sample Type (Visual Guess), Calc PDP Area (Estimate), NABL Report ID (if visible), Claim Validation Note.

REQUIREMENTS:
- Generate at least 15 specific compliance checks
- Provide precise x,y coordinates (0-100 scale) for each finding
- Mark clear violations as FAIL
- Mark minor issues as WARNING  
- Only mark PASS if fully compliant
- Be specific in feedback about what's wrong and how to fix it`,
        },
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_ANALYSIS,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallScore: { type: Type.INTEGER, description: "Compliance score 0-100 based on severity of violations" },
            status: { type: Type.STRING, enum: ["Compliant", "Non-Compliant", "Needs Review"] },
            summary: { type: Type.STRING, description: "Executive summary highlighting critical failures and compliance risks" },
            extractedMetadata: {
              type: Type.OBJECT,
              properties: {
                brandName: { type: Type.STRING, description: "Extracted Brand Name" },
                productName: { type: Type.STRING, description: "Extracted Product Name" },
                fssaiCategory: { type: Type.STRING, description: "Extracted FSSAI Category Code (e.g. 1.1.2)" },
                licenseNo: { type: Type.STRING, description: "Extracted FSSAI License No" },
                sampleType: { type: Type.STRING, description: "Detected sample type: Physical Pack / Digital Artwork" },
                pdpArea: { type: Type.STRING, description: "Estimated PDP Area in cm2" },
                nablReportId: { type: Type.STRING, description: "Extracted NABL Report ID if present" },
                claimsBasis: { type: Type.STRING, description: "Notes on claim validation found" }
              }
            },
            checks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING, description: "Unique check ID (e.g., CHK-001)" },
                  category: { type: Type.STRING, enum: ["Legal", "Ingredients", "Branding", "Dimensions", "Barcodes", "Spelling", "Regulatory", "Fonts"] },
                  name: { type: Type.STRING, description: "Specific rule name (e.g., 'FSSAI License Number', 'Veg Symbol Visibility')" },
                  description: { type: Type.STRING, description: "Technical description of what this rule requires" },
                  status: { type: Type.STRING, enum: ["PASS", "FAIL", "WARNING"] },
                  feedback: { type: Type.STRING, description: "Detailed explanation of finding with specific recommendations" },
                  location: {
                    type: Type.OBJECT,
                    properties: {
                      x: { type: Type.NUMBER, description: "X coordinate as percentage (0-100) from left edge" },
                      y: { type: Type.NUMBER, description: "Y coordinate as percentage (0-100) from top edge" }
                    },
                    required: ["x", "y"]
                  }
                },
                required: ["id", "category", "name", "status", "feedback", "location"]
              }
            }
          },
          required: ["overallScore", "status", "checks", "summary", "extractedMetadata"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    }
    throw new Error("No JSON response received");
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};

export const editLabelImage = async (base64Image: string, prompt: string): Promise<string> => {
  // Initialize AI client
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash-exp-image-generation',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: 'image/png',
            },
          },
          {
            text: `You are an expert packaging designer. Your task is to modify the provided food label image to fix a compliance issue.
            
TASK: ${prompt}
            
CRITICAL INSTRUCTIONS:
1. Make ONLY the specific change requested
2. PRESERVE the exact font family, size, weight, and color of existing text
3. MATCH the background texture and color perfectly
4. Maintain all other label elements unchanged
5. The result must look authentic and professional
6. Output a high-quality, print-ready image`,
          },
        ],
      },
      config: {
        responseModalities: ['image', 'text'],
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("No image generated");
  } catch (error) {
    console.error("Image edit failed:", error);
    throw error;
  }
};
