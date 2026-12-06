// Contact details are left empty on purpose until SARAD provides them.
// In a later milestone they move to the admin dashboard.
export const siteSettings = {
  city: "جدة، المملكة العربية السعودية",
  whatsapp: "966566681140", // from the Self Studio reference site (marked temporary there)
  phone: "",
  email: "hello@selfstudio.sa",
  instagram: "selfstudio.sa",
};

export function formatSar(amount: number) {
  return new Intl.NumberFormat("ar-SA-u-nu-latn", { maximumFractionDigits: 2 }).format(amount) + " ريال";
}
