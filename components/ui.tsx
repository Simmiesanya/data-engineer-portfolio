import Link from 'next/link';
import Image from 'next/image';
import projects from '@/data/projects.json';
export function Eyebrow({children}:{children:React.ReactNode}){return <p className="eyebrow">{children}</p>}
export function SectionHead({title,description}:{title:string;description?:string}){return <div className="section-head"><h2>{title}</h2>{description&&<p className="muted">{description}</p>}</div>}
export function PageHead({title,description}:{title:string;description:string}){return <header className="page-head"><h1>{title}</h1><p className="lead">{description}</p></header>}
export function Tags({items}:{items:string[]}){return <div className="tags">{items.map(t=><span key={t}>{t}</span>)}</div>}
export function ProjectArt({slug}:{slug:string}){const p=projects.find(p=>p.slug===slug);return p?<div className="project-art"><Image src={p.image} alt={p.title+' — project overview graphic'} width={960} height={540}/></div>:null}
export type Project=typeof projects[number];
export function ProjectCard({project:p}:{project:Project}){return <article className="card project-card"><Link href={'/projects/'+p.slug} className="art-link" aria-label={'Explore '+p.title}><ProjectArt slug={p.slug}/></Link><div className="card-body"><Eyebrow>{p.category}{p.featured?' · Featured':''}</Eyebrow><h3><Link href={'/projects/'+p.slug}>{p.title}</Link></h3><p className="muted">{p.description}</p><Tags items={p.tech}/><Link className="text-link" href={'/projects/'+p.slug}>Explore project <span aria-hidden="true">↗</span></Link></div></article>}
