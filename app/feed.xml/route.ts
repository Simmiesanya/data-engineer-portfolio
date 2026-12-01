import {publishedNotes,articlePath} from '@/data/notes';
import {siteUrl} from '@/lib/site';
const xml=(s:string)=>s.replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]!));
export const dynamic='force-static';
export function GET(){
  if(!siteUrl)return new Response('Set NEXT_PUBLIC_SITE_URL to enable RSS.',{status:503});
  const items=publishedNotes.map(n=>{const url=xml(siteUrl+articlePath(n));return `<item><title>${xml(n.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${xml(n.description)}</description><pubDate>${new Date(n.publicationDate!).toUTCString()}</pubDate></item>`}).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Technical articles — Similoluwa Sanya</title><link>${xml(siteUrl+'/writing')}</link><description>Data engineering, cloud and analytics guides.</description><atom:link href="${xml(siteUrl+'/feed.xml')}" rel="self" type="application/rss+xml"/>${items}</channel></rss>`,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
