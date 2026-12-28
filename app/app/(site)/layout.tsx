import "./site.css";
export const metadata = {
  title: "Verdikt — The jury signs. The money moves.",
  description: "A protocol for prize payouts in judged competitions.",
  robots: { index: false },
  icons: { icon: "/brand/favicon.svg" },
};
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body id="top">{children}</body>
    </html>
  );
}
