// @crown/commerce-domain/server
// Server-side only exports. No payment, no order processing.
// This file exists to satisfy the import in the now-removed orders/route.ts

export { validateIndianPincode, validateIndianMobile } from './index';
