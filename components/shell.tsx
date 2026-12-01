'use client';
import {useEffect,useRef,useState,useSyncExternalStore} from 'react';
import Link from 'next/link';
import {Brand} from '@/components/brand';
import {usePathname,useRouter} from 'next/navigation';
const nav=[['Home','/'],['About','/#about'],['Experience','/#experience'],['Projects','/#work'],['Credentials','/#credentials'],['Articles','/writing'],['Lab','/lab'],['CVs','/resume']];
const commands=[...nav,['Contact','/#contact'],['Ask portfolio','/assistant'],['Terminal','/terminal']];
// Treat the persisted theme as an external store, including cross-tab updates.
type Theme = 'dark' | 'light';
const themeKey = 'portfolio-theme';
const themeEvent = 'portfolio-theme-change';
let temporaryTheme: Theme | undefined;
function getTheme(): Theme {
  if (temporaryTheme) return temporaryTheme;
  try { return localStorage.getItem(themeKey) === 'light' ? 'light' : 'dark'; }
  catch { return 'dark'; }
}
function getServerTheme(): Theme { return 'dark'; }
function subscribeTheme(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(themeEvent, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(themeEvent, onChange);
  };
}
function setTheme(next: Theme) {
  try { localStorage.setItem(themeKey, next); temporaryTheme = undefined; }
  catch { temporaryTheme = next; }
  window.dispatchEvent(new Event(themeEvent));
}

export function Header(){const theme=useSyncExternalStore(subscribeTheme,getTheme,getServerTheme);const [menu,setMenu]=useState(false);const [q,setQ]=useState('');const [selected,setSelected]=useState(0);const dialog=useRef<HTMLDialogElement>(null);const router=useRouter();const path=usePathname();const results=commands.filter(([n])=>n.toLowerCase().includes(q.toLowerCase()));function open(){setQ('');setSelected(0);dialog.current?.showModal();}function go(href:string){dialog.current?.close();setMenu(false);router.push(href)}useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);useEffect(()=>{const handler=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.current?.open)dialog.current.close();else open()}};window.addEventListener('keydown',handler);return()=>window.removeEventListener('keydown',handler)},[]);useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty('--progress',`${max>0?window.scrollY/max*100:0}%`)};update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)},[path]);return <><a className="skip" href="#main">Skip to content</a><header className="site-header"><div className="scroll-progress"/><div className="nav-inner"><Brand/><nav className={menu?'nav open':'nav'} aria-label="Main navigation">{nav.map(([n,h])=><Link key={h} href={h} aria-current={path===h?'page':undefined} onClick={()=>setMenu(false)}>{n}</Link>)}</nav><div className="nav-actions"><button aria-label="Open search and command palette" className="icon-button" onClick={open}>⌘ K</button><button className="icon-button" aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'} onClick={()=>{const next=theme==='dark'?'light':'dark';setTheme(next)}}>{theme==='dark'?'☀':'☾'}</button><button className="icon-button mobile-menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>☰</button></div></div></header><dialog ref={dialog} className="command-dialog" aria-label="Quick navigation" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}><div className="dialog-body"><div className="row"><label htmlFor="command-search" className="eyebrow">QUICK NAVIGATION</label><button className="icon-button" onClick={()=>dialog.current?.close()} aria-label="Close search">×</button></div><input autoFocus id="command-search" placeholder="Find a page…" value={q} onChange={e=>{setQ(e.target.value);setSelected(0)}} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setSelected(i=>Math.max(0,Math.min(i+1,results.length-1)))}if(e.key==='ArrowUp'){e.preventDefault();setSelected(i=>Math.max(i-1,0))}if(e.key==='Enter'&&results[selected])go(results[selected][1])}}/><div className="command-results">{results.map(([n,h],i)=><button key={h} className={selected===i?'command selected':'command'} onClick={()=>go(h)}>{n}<span>↗</span></button>)}{!results.length&&<p>No matching pages.</p>}</div><p className="fine">↑ ↓ Navigate · Enter Open · Esc Close</p></div></dialog></>}
