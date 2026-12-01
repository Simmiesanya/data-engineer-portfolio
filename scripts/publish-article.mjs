import {readFileSync,writeFileSync} from 'node:fs';
const [slug,date,...rest]=process.argv.slice(2);
if(!slug||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)||!date||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date>new Date().toISOString().slice(0,10)||rest.length){console.error('Usage: npm run publish:article -- <slug> <actual YYYY-MM-DD date, not in the future>');process.exit(1)}
const url=new URL('../content/articles/'+slug+'.json',import.meta.url);
const article=JSON.parse(readFileSync(url,'utf8'));
if(article.publicationDate){if(date<article.publicationDate|| (article.updatedDate&&date<article.updatedDate)){throw new Error('Update date cannot precede prior publication or update.')}article.updatedDate=date;}else{article.publicationDate=date;}
writeFileSync(url,JSON.stringify(article,null,2)+'\n');
console.log(`Saved ${slug}. Commit and redeploy to update the page, sitemap and RSS. Use only after author review.`);
