import { notFound } from "next/navigation";
import Inside from "../../inside";
import { services, findService } from "../../content";
import { getPublishedArticles } from "../../cms";

export function generateStaticParams() { return services.map(({slug}) => ({slug})); }
export const dynamicParams = false;
export const revalidate=60;
export async function generateMetadata({params}) {
  const s = findService((await params).slug);
  if (!s) return {};
  return { title: s.title + " | SecureFront Kenya", description: s.description, alternates: {canonical: "/services/" + s.slug}, openGraph: {title: s.title + " | SecureFront Kenya", description: s.description, url: "/services/" + s.slug} };
}
export default async function ServicePage({params}) {
  const s = findService((await params).slug);
  if (!s) notFound();
  const relevant = (await getPublishedArticles()).filter(a => a.service === s.slug);
  return <Inside label="SECUREFRONT SERVICES" title={s.title} description={s.description} interest={s.interest}>
    <h2>Who we support</h2><p>{s.audience}</p>
    <h2>How we can help</h2><ul>{s.items.map(item => <li key={item}>{item}</li>)}</ul>
    <h2>Potential deliverables</h2><ul>{s.deliverables.map(item => <li key={item}>{item}</li>)}</ul>
    <p className="inside-note">{s.note}</p>
    {s.faqs?.length > 0 && <><h2>Frequently asked questions</h2>{s.faqs.map(f => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</>}
    <h2>Related services</h2><ul>{services.filter(x=>x.slug!==s.slug).map(x=><li key={x.slug}><a href={"/services/"+x.slug}>{x.title}</a></li>)}</ul>
    {relevant.length > 0 && <><h2>Related insights</h2><ul>{relevant.map(a => <li key={a.slug}><a href={"/insights/"+a.slug}>{a.title}</a></li>)}</ul></>}
  </Inside>;
}
