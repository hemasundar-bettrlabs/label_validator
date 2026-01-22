
export interface Coordinate {
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
}

export enum CheckStatus {
  PASS = 'PASS',
  FAIL = 'FAIL',
  WARNING = 'WARNING'
}

export type RuleCategory = 'Legal' | 'Ingredients' | 'Branding' | 'Dimensions' | 'Barcodes' | 'Spelling' | 'Regulatory' | 'Fonts';

export type RegulationStandard = 'FDA' | 'FSSAI' | 'EU_FIC' | 'GENERAL';

export interface AuditOptions {
  standard: RegulationStandard;
  categories: RuleCategory[];
  customContext?: string;
}

export interface ComplianceRule {
  id: string;
  category: RuleCategory;
  name: string;
  description: string;
  status: CheckStatus;
  feedback: string;
  location?: Coordinate; // Estimated location on the label
}

export interface ExtractedMetadata {
  brandName: string;
  productName: string;
  fssaiCategory: string;
  licenseNo: string;
  sampleType: string;
  pdpArea: string;
  nablReportId: string;
  claimsBasis: string;
}

export interface AnalysisResult {
  overallScore: number;
  status: 'Compliant' | 'Non-Compliant' | 'Needs Review';
  checks: ComplianceRule[];
  summary: string;
  extractedMetadata?: ExtractedMetadata;
}

export type ProcessingState = 'idle' | 'configuring' | 'analyzing' | 'editing' | 'complete' | 'error';
