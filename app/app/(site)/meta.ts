export const url = "https://www.verdiktprotocol.xyz/";
export const title = "Verdikt | Prize escrow for judged competitions on Arc Testnet";
export const description = "Explore how Verdikt locks prize funds, records jury decisions and handles disputes for hackathons, esports and creative contests. Try the Arc Testnet prototype.";
export const image = url + "brand/verdikt-share.png";
export const alt = "Verdikt — The jury signs. The money moves.";
export const questions = [
 ["What is Verdikt?", "Verdikt is a prototype for prize escrow on Arc Testnet. Sponsors deposit test USDC into a competition vault. Judges sign the ranking and eligible winners withdraw after the challenge period."],
 ["Who decides the result?", "The designated judges decide the ranking. The vault checks that enough judges signed it. For example, a competition can require two signatures from three judges."],
 ["Are refunds automatic?", "No. After a vault is cancelled, each depositor must claim their contribution. A missed deadline can allow cancellation under the vault rules."],
 ["Where will Verdikt launch?", "No launch country has been selected. Senegal is an example of where a student competition could use Verdikt."],
 ["Can I use real funds?", "No. Use only test assets on Arc Testnet. The demo does not establish mainnet readiness or an independent security audit."]
];
export const graph = {"@context":"https://schema.org","@graph":[
 {"@type":"WebSite","@id":url+"#website",url,name:"Verdikt",description,inLanguage:"en"},
 {"@type":"WebPage",hasPart:[{"@id":url+"#faq"},{"@type":"WebPageElement","@id":url+"#investors",name:"Investor overview"}],url,name:title,description,image,isPartOf:{"@id":url+"#website"},about:{"@id":url+"#prototype"}},
 {"@type":"WebApplication","@id":url+"#prototype",name:"Verdikt",url:url+"app",description:questions[0][1],operatingSystem:"Web browser",applicationCategory:"BusinessApplication",softwareHelp:"https://github.com/verdiktxyz/verdikt"},
 {"@type":"FAQPage","@id":url+"#faq",mainEntity:questions.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))}
]};
