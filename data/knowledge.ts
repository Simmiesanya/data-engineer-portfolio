import resources from './knowledge.json';
export interface KnowledgeResource {slug:string;title:string;category:string;guide:string;project:string;source:string;publicationDate:string|null;updatedDate:string|null;answer:string;example:string;caveat:string}
export const knowledge:KnowledgeResource[]=resources;
export const publishedKnowledge=knowledge.filter(n=>Boolean(n.publicationDate));
export const knowledgePath=(n:KnowledgeResource)=>'/knowledge/'+n.slug;
