import "../styles.css";
import { siteUrl } from "./content";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Security & Investigations Consultancy Nairobi, Kenya | SecureFront",
  description: "SecureFront is a Nairobi-based security and investigations consultancy supporting businesses, advocates and law firms with corporate investigations, due diligence, brand protection and risk advisory.",
  icons: { icon: "/assets/favicon.svg" },
  openGraph: {siteName:"SecureFront", type:"website", locale:"en_KE", title:"Security & Investigations Consultancy Nairobi, Kenya | SecureFront",description:"Security risk consultancy, evidence-led investigations, due diligence and brand protection for businesses and legal teams in Kenya."},
};
export const viewport = { themeColor: "#071b29" };
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
