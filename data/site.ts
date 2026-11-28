export const company = {
  name: "JW Aircon Service & Repair",
  headline: "5-Star Rated Aircon Servicing & Fast Leak Repair in Singapore",
  description: "Prompt, honest aircon diagnostics and maintenance for HDB & Condo homes. Direct technician support with transparent rates and zero upsells.",
  location: "Choa Chu Kang, Singapore",
  hours: "Open Daily 9:00 AM – 6:00 PM",
  experience: 7,
  rating: "5.0",
  reviewCount: 76,
  whatsappUrl: "https://wa.me",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=JW+Aircon+Service+%26+Repair+Choa+Chu+Kang+Singapore",
};

export const reviews = [
  "Jensen replied to my enquiry promptly, detected my AC problem, and got the job done within 1 hour. Reasonable pricing!",
  "Very honest and knowledgeable technician—explained the exact issue clearly without pushing unnecessary chemical washes.",
] as const;

export const services = [
  {
    slug: "normal-servicing",
    title: "Normal Aircon Servicing",
    summary: "Thorough filter, blower, and drainage cleaning to maintain strong cooling and prevent water leaks.",
  },
  {
    slug: "chemical-wash-overhaul",
    title: "Chemical Wash & Overhaul",
    summary: "Deep chemical flush for heavily choked units, eliminating bad odors, ice buildup, and weak airflow.",
  },
  {
    slug: "urgent-leak-troubleshooting",
    title: "Fast Leak & Fault Troubleshooting",
    summary: "Accurate root-cause diagnostics, gas top-up, and spare parts replacement for Daikin, Mitsubishi, Panasonic & more.",
  },
] as const;
