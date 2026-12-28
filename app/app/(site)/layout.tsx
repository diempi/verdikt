import {url, title, description, image, alt, graph} from "./meta";
import "./site.css";
export const metadata = {
 title, description, alternates:{canonical:url},
 openGraph:{title,description,url,type:"website",siteName:"Verdikt",images:[{url:image,width:1200,height:630,alt}]},
 twitter:{card:"summary_large_image",site:"@verdiktxyz",title,description,images:[{url:image,alt}]},
  icons: { icon: "/brand/favicon.svg" },
};
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body id="top"><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(graph).replace(/</g,"\\u003c")}} />{children}</body>
    </html>
  );
}
