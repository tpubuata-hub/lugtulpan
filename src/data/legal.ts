// Confirm these with the business owner and a qualified legal adviser before publishing.
export const legal = {
  operatorName: '', // Full registered legal name / proprietor
  registration: '', // INN / OGRN or other relevant registration identifiers
  jurisdiction: '',
  address: '',
  privacyContact: '',
  approved: false, // true only after actual data flows and documents have been reviewed
};
export const legalReady = legal.approved && Boolean(legal.operatorName && legal.registration && legal.jurisdiction && legal.address && legal.privacyContact);
