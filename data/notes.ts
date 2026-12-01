import a0 from '@/content/articles/airflow-ci-testing.json';
import a1 from '@/content/articles/api-ingestion-reliability.json';
import a2 from '@/content/articles/batch-vs-streaming.json';
import a3 from '@/content/articles/bigquery-query-optimization.json';
import a4 from '@/content/articles/data-contracts.json';
import a5 from '@/content/articles/data-reconciliation.json';
import a6 from '@/content/articles/dataflow-dataproc.json';
import a7 from '@/content/articles/dbt-data-quality.json';
import a8 from '@/content/articles/idempotent-pipelines.json';
import a9 from '@/content/articles/identity-first-cicd.json';
import a10 from '@/content/articles/incremental-loading.json';
import a11 from '@/content/articles/late-arriving-data.json';
import a12 from '@/content/articles/pipeline-observability.json';
import a13 from '@/content/articles/pipeline-reliability.json';
import a14 from '@/content/articles/power-bi-measures.json';
import a15 from '@/content/articles/schema-drift.json';
import a16 from '@/content/articles/slowly-changing-dimensions.json';
import a17 from '@/content/articles/sql-window-functions.json';
import a18 from '@/content/articles/star-schema-power-bi.json';
import a19 from '@/content/articles/terraform-data-engineering.json';
export interface Article {
  slug: string; title: string; category: string; description: string; answer: string;
  publicationDate: string | null; updatedDate: string | null;
  sections: { heading: string; paragraphs: string[] }[];
  questions: { question: string; answer: string }[];
  sources: { title: string; url: string }[];
  related: string[];
  links: { label: string; href: string }[];
  example: { language: string; code: string; caption: string } | null;
}
export const notes: Article[] = [a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,a10,a11,a12,a13,a14,a15,a16,a17,a18,a19];
export const isPublished = (n: Article) => Boolean(n.publicationDate);
export const publishedNotes = notes.filter(isPublished).sort((a,b)=>(b.publicationDate ?? '').localeCompare(a.publicationDate ?? ''));
export const readingMinutes = (n: Article) => Math.max(1,Math.ceil([n.answer,...n.sections.flatMap(s=>s.paragraphs),...n.questions.map(q=>q.question+' '+q.answer)].join(' ').split(/\s+/).length / 220));
export const articlePath = (n: Article) => '/writing/'+n.slug;

export const articleImage = (n: Article) => `/images/articles/${n.slug}.png`;
