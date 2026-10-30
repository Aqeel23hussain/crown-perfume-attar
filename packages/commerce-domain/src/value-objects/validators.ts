/**
 * Crown Perfume & Attar — Indian Postal and Mobile Validators
 * 100% Isomorphic (Browser, Node, Edge)
 */

export function validateIndianPincode(pincode: string): boolean {
  if (!pincode) return false;
  // Indian PIN codes are strictly 6 digits, first digit 1-9
  return /^[1-9][0-9]{5}$/.test(pincode.trim());
}

export function validateIndianMobile(phone: string): boolean {
  if (!phone) return false;
  // Standard Indian 10-digit mobile number, first digit 6-9
  const cleaned = phone.replace(/[\s\-\+]/g, '');
  const tenDigit = cleaned.length === 12 && cleaned.startsWith('91') 
    ? cleaned.slice(2) 
    : cleaned;
  return /^[6-9]\d{9}$/.test(tenDigit);
}
