// Contact details are left empty on purpose until SARAD provides them.
// In a later milestone they move to the admin dashboard.
export const siteSettings = {
  city: "جدة، المملكة العربية السعودية",
  whatsapp: "", // e.g. "9665XXXXXXXX"
  phone: "",
  email: "",
  instagram: "",
};

export function formatSar(amount: number) {
  return new Intl.NumberFormat("ar-SA-u-nu-latn", { maximumFractionDigits: 2 }).format(amount) + " ريال";
}
