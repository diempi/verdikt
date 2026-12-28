import "./site.css";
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
