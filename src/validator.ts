export interface CzechSmbChecklist {
  businessName: string;
  ico: string;
  shiftType: 'morning' | 'afternoon' | 'night' | 'closing';
  checks: {
    escapeRoutesClear: boolean;
    coolingLogsRecorded: boolean;
    firstAidKitChecked: boolean;
    notes?: string;
  };
}

export function validateIco(ico: string): boolean {
  if (!/^\d{8}$/.test(ico)) return false;

  const digits = ico.split('').map(Number);
  const weights = [8, 7, 6, 5, 4, 3, 2];
  const sum = weights.reduce((acc, weight, idx) => acc + weight * digits[idx], 0);
  const remainder = sum % 11;

  const checkDigit = remainder === 0 ? 1 : remainder === 1 ? 0 : 11 - remainder;
  return digits[7] === checkDigit;
}

export function evaluateReadiness(data: CzechSmbChecklist): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!validateIco(data.ico)) {
    errors.push('Invalid Czech IČO checksum.');
  }
  if (!data.checks.escapeRoutesClear) {
    errors.push('Fire escape routes must remain unobstructed.');
  }
  if (!data.checks.coolingLogsRecorded) {
    errors.push('Refrigeration/freezer temperature logs are missing.');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
