import type {Metadata} from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {notes,isPublished,readingMinutes,articlePath,articleImage} from '@/data/notes';
import {profile} from '@/data/profile';
import {siteUrl} from '@/lib/site';

export function generateStaticParams(){return notes.map(n=>({slug:n.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params;
  const n=notes.find(n=>n.slug===slug);
  if(!n)return {title:'Article not found',robots:{index:false,follow:false}};
  const published=isPublished(n);
  return {
    title:n.title,description:n.description,
    ...(siteUrl?{alternates:{canonical:articlePath(n)}}:{}),
    robots:{index:published,follow:true},
    ...(published?{authors:[{name:profile.name,...(siteUrl?{url:siteUrl+'/about'}:{})}]}:{}),
    openGraph:{type:'article',title:n.title,description:n.description,images:[{url:articleImage(n),width:1200,height:675}],
      ...(siteUrl?{url:siteUrl+articlePath(n)}:{}),...(n.publicationDate?{publishedTime:n.publicationDate,authors:[profile.name]}:{}),...(n.updatedDate?{modifiedTime:n.updatedDate}:{})},
    twitter:{card:'summary_large_image',title:n.title,description:n.description,images:[articleImage(n)]}
  };
}
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const n=notes.find(x=>x.slug===slug);if(!n)notFound();
  const published=isPublished(n);
  const related=notes.filter(x=>n.related.includes(x.slug)&&(!published||isPublished(x)));
  const schema=published&&siteUrl?{'@context':'https://schema.org','@type':'BlogPosting',headline:n.title,description:n.description,mainEntityOfPage:{'@type':'WebPage','@id':siteUrl+articlePath(n)},url:siteUrl+articlePath(n),image:[siteUrl+articleImage(n)],datePublished:n.publicationDate,...(n.updatedDate?{dateModified:n.updatedDate}:{}),author:{'@type':'Person','@id':siteUrl+'/about#person',name:profile.name,url:siteUrl+'/about'},articleSection:n.category,inLanguage:'en'}:null;
  return <article className="container page detail article-page">
    {schema&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>}
    <nav aria-label="Breadcrumb" className="article-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span><Link href="/writing">Articles</Link></nav>
    <header className="page-head"><p className="eyebrow">{n.category}</p><h1>{n.title}</h1></header>
    <div className="article-byline">{published?<><Link href="/about">{profile.name}</Link><span>Published <time dateTime={n.publicationDate!}>{n.publicationDate}</time></span>{n.updatedDate&&<span>Updated <time dateTime={n.updatedDate}>{n.updatedDate}</time></span>}</>:null}<span>{readingMinutes(n)} min read</span></div>
    <Image className="article-image" src={articleImage(n)} alt={n.title+' — technical diagram'} width={1200} height={675} priority/>
    <aside className="card article-answer" aria-label="Quick answer"><h2>Quick answer</h2><p>{n.answer}</p></aside>
    <nav aria-label="On this page" className="article-toc"><h2>On this page</h2><ol>{n.sections.map((s,i)=><li key={s.heading}><a href={'#section-'+(i+1)}>{s.heading}</a></li>)}{n.example&&<li><a href="#example">Code example</a></li>}<li><a href="#questions">Common questions</a></li><li><a href="#references">References</a></li></ol></nav>
    {n.sections.map((s,i)=><section key={s.heading} id={'section-'+(i+1)}><h2>{s.heading}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}
    {n.example&&<section id="example"><h2>Code example</h2><figure className="article-code"><figcaption>{n.example.language} — {n.example.caption}</figcaption><pre><code>{n.example.code}</code></pre></figure></section>}
    <section id="questions"><h2>Common questions</h2>{n.questions.map(q=><div key={q.question}><h3>{q.question}</h3><p>{q.answer}</p></div>)}</section>
    <section id="references"><h2>References and further reading</h2><ul>{n.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title} ↗</a></li>)}</ul></section>
    <section><h2>Explore the related work</h2><ul>{n.links.map(l=><li key={l.href}><Link href={l.href}>{l.label} →</Link></li>)}</ul></section>
    {related.length>0&&<section><h2>Related articles</h2><div className="article-related">{related.map(r=><Link key={r.slug} href={articlePath(r)} className="card article-card"><span className="eyebrow">{r.category}</span><strong>{r.title}</strong><span className="fine">{readingMinutes(r)} min read →</span></Link>)}</div></section>}
  </article>;
}
