import "./portal.css";
import "./dark.css";
import { OPENING_BOOT, THEME_BOOT } from "../lib/theme";
import { ASSET_V } from "../lib/site";
import Vitals from "../ui/Vitals";
import { cookies, headers } from "next/headers";
export const metadata = {
  title: "Arabic Light Academy · Learning portal",
  robots: { index: false, follow: false },
  icons: { icon: "/v18/logo.png", apple: "/apple-touch-icon.png" },
  // The dashboard and sign-in page install as the same app as the website.
  manifest: "/manifest.webmanifest",
};
// Pages render per request, so Next.js can put this request's CSP nonce on
// its scripts (see proxy.ts).
export default async function Layout({ children }: { children: React.ReactNode }) {
  const nonce = (await headers()).get("x-nonce") || undefined;
  // The page's language: the dashboard's choice, else the website's.
  const jar = await cookies(),
    ar = (jar.get("ala-lang")?.value || jar.get("ala-site-lang")?.value) === "ar";
  return (
    // The theme script sets data-theme before React loads, hence the warning off.
    <html lang={ar ? "ar" : "en"} suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_BOOT + ";" + OPENING_BOOT }} />
        <link rel="stylesheet" href={"/install.css" + ASSET_V} />
        <script nonce={nonce} src={"/install.js" + ASSET_V} defer />
      </head>
      <body>
        <Vitals />
        {children}
      </body>
    </html>
  );
}
