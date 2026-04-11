export type CheckStatus = 'pass' | 'fail' | 'warn';

export interface CheckResult {
  label: string;       // "DATABASE_URL"
  status: CheckStatus; // 'pass' | 'fail' | 'warn'
  detail?: string;     // "variable is not set"
  fix?: string;        // "Add DATABASE_URL to your .env file"
}