import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
const dir=new URL('../content/knowledge/',import.meta.url);
const entries=readdirSync(dir).filter(f=>f.endsWith('.md')).sort().map(file=>{
  const text=readFileSync(new URL(file,dir),'utf8');
  const match=text.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/);
  if(!match)throw Error(`Missing metadata: ${file}`);
  const meta=JSON.parse(match[1]);
  const get=h=>{const result=match[2].match(new RegExp('## '+h+'\\n\\n([\\s\\S]+?)(?=\\n\\n## |$)'));if(!result)throw Error(`Missing ${h}: ${file}`);return result[1].trim()};
  if(file!==meta.slug+'.md')throw Error(`Slug mismatch: ${file}`);
  return {...meta,answer:get('Answer'),example:get('Practical example'),caveat:get('What to watch for')};
});
writeFileSync(new URL('../data/knowledge.json',import.meta.url),JSON.stringify(entries,null,2)+'\n');
console.log(`Synced ${entries.length} Markdown resources.`);
