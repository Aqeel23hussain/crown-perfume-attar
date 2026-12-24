/**
 * Centralized Shipping, Returns, Seller & Legal Configuration.
 *
 * IMPORTANT: Do NOT invent missing seller registrations, fixed shipping fees,
 * courier names, or street addresses. Unresolved fields remain explicitly
 * flagged for owner review before final legal publication.
 */

export const SHIPPING_POLICY_CONFIG = {
  notice:
    'Shipping charges and delivery estimates will be confirmed by Crown before your purchase is accepted.',
  calculationMethod: 'Owner-quoted per destination, package weight, and actual courier rate (pending owner confirmation).',
  supportedRegions: 'India (exact PIN code serviceability confirmed on WhatsApp prior to acceptance).',
  courierInfo: 'Owner-selected courier partner (to be supplied by owner).',
  shippingCharges: 'Confirmed on WhatsApp before purchase acceptance. No hidden shipping or handling charges.',
  dispatchEstimate: 'Confirmed on WhatsApp once availability is verified.',
  deliveryEstimate: 'Estimated separately from dispatch time before order acceptance.',
  returnShippingResponsibility:
    'Reviewed per case by the owner based on the issue category (damaged/defective/incorrect item vs. change of mind).',
  freeShippingEligibility: null as string | null, // Never invent a threshold
} as const;

export const RETURNS_POLICY_CONFIG = {
  contactWindowHours: 48,
  acknowledgementTargetHours: 48,
  resolutionTargetText: 'Within 1 month (statutory target period).',
  unboxingSteps: [
    'Record an unboxing video, preferably continuously from the sealed parcel to inspection.',
    'Capture the shipping label and outer packaging clearly.',
    'Photograph the damaged bottle, leakage, broken components, and inner/outer packaging.',
    'Contact Crown promptly, preferably within 48 hours of delivery.',
    'Retain the original packaging until the investigation is completed.',
  ],
  evidenceRequested: [
    'Customer contact details',
    'Purchase reference or WhatsApp confirmation',
    'Product name and variant',
    'Delivery date',
    'Batch information, where available',
    'Unboxing video (preferred) and supporting photographs',
  ],
  alternativeEvidenceNote:
    'An unboxing video is preferred evidence for investigation. If unavailable, Crown accepts alternative reasonable evidence. A genuine claim is never automatically denied solely because a video is missing.',
  eligibilityCategories: [
    {
      category: 'Damaged products',
      handling: 'Reviewed with packaging/bottle evidence; eligible for replacement or refund if verified.',
    },
    {
      category: 'Defective products',
      handling: 'Sprayer, cap, or seal defects reviewed by the owner; remedy decided after inspection.',
    },
    {
      category: 'Incorrect products delivered',
      handling: 'Compared against the WhatsApp confirmation summary; corrected at owner direction.',
    },
    {
      category: 'Missing items',
      handling: 'Cross-checked against parcel weight, label, and dispatch confirmation.',
    },
    {
      category: 'Materially misdescribed products',
      handling: 'Reviewed against the agreed product name, size, and format.',
    },
    {
      category: 'Courier damage',
      handling: 'Outer carton and shipping-label evidence used to coordinate courier investigation.',
    },
    {
      category: 'Customer change-of-mind requests',
      handling:
        'Opened or used fragrance products may have hygiene restrictions where legally permissible. These restrictions never exclude statutory consumer remedies.',
    },
  ],
  refundRules: [
    'All refund and replacement requests are reviewed personally by the owner.',
    'No automated system or digital concierge can approve or execute refunds.',
    'Original payment and transaction are verified independently before processing.',
    'No refund is promised before owner approval.',
    'Approved refund method and expected processing timeline are communicated on WhatsApp.',
    'Crown maintains a record of each complaint reference, review, and resolution.',
  ],
} as const;

export const SELLER_DISCLOSURES = {
  legalSellerName: 'Crown Perfume & Attar (Promoted by Saiyed Mohammed Faizan)',
  businessAddress: 'Ahmedabad, Gujarat, India [Full street address pending owner input]',
  customerCareEmail: '[Pending owner input]',
  customerCarePhone: '+91 9825140115',
  whatsappUrl: 'https://wa.me/919825140115',
  grievanceOfficerName: '[Pending owner input]',
  grievanceOfficerContact: '+91 9825140115 [Dedicated email pending owner input]',
  websiteUrl: 'https://crown-perfume-attar.vercel.app',
  gstinStatus: 'Operating without GST registration (pending owner confirmation if threshold changes).',
  draftNotice:
    'DRAFT POLICY — Prepared using verified business information only. Unresolved fields are marked pending owner input. This page is not lawyer-approved legal advice; owner approval and legal review are required before final publication.',
} as const;
