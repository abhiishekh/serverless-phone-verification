export const normalizePhoneNumber = (
  phone: string
) => {
  return phone.replace(/\s+/g, '');
};