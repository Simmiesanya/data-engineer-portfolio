'use client';

import { useState } from 'react';

function Node({ title, detail }: { title: string; detail: string }) {
  return <div className="flow-node"><strong>{title}</strong><span>{detail}</span></div>;
}

function Connector({ label }: { label?: string }) {
  return <div className="flow-connector" aria-hidden="true"><span className="flow-packet" />{label && <small>{label}</small>}</div>;
}

export function Pipeline() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={`pipeline card production-pipeline${paused ? ' flow-paused' : ''}`} aria-labelledby="pipeline-title">
      <div className="pipeline-top">
        <h2 id="pipeline-title" className="pipeline-heading">Production Data Pipeline</h2>
        <button type="button" className="pipeline-motion" aria-label={paused ? 'Resume pipeline animation' : 'Pause pipeline animation'} onClick={() => setPaused(p => !p)}>
          {paused ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l8 5-8 5z" fill="currentColor" /></svg> : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>}
        </button>
      </div>
      <div className="flow-rail">
        <strong>Orchestration <span>· Airflow / Cloud Composer</span></strong>
        <span>Batch schedules · dependencies · retries</span>
      </div>
      <div className="flow-diagram" role="img" aria-label="Batch sources enter Cloud Run jobs or Dataflow, land in Cloud Storage and load into BigQuery. Application events enter Pub/Sub and Dataflow streaming writes to BigQuery. Both paths feed raw tables, then staging, transformation and a quality gate. Successful checks allow publication to curated marts for analytics, BI and applications; failed checks hold publication and alert operators.">
        <div className="flow-lanes">
          <div className="flow-lane-label">Batch</div><div className="flow-lane-label">Streaming</div>
          <Node title="APIs · Databases · Files" detail="REST · SQL · CSV / JSON" />
          <Node title="Application events" detail="Event producers" />
          <Connector /><Connector />
          <Node title="Batch ingestion" detail="Python / Cloud Run jobs · Dataflow" />
          <Node title="Event ingestion" detail="Cloud Pub/Sub" />
          <Connector /><Connector />
          <Node title="Raw landing" detail="Cloud Storage" />
          <Node title="Stream processing" detail="Dataflow · Apache Beam" />
        </div>
        <div className="flow-merge" aria-hidden="true"><div className="merge-left"/><div className="merge-right"/><div className="merge-tail"/><span className="flow-packet merge-packet merge-packet-batch"/><span className="flow-packet merge-packet merge-packet-stream"/><span className="merge-label batch-label">Batch load</span><span className="merge-label stream-label">Storage Write API</span></div>
        <div className="flow-shared">
          <Node title="Raw warehouse" detail="BigQuery · raw tables" />
          <Connector />
          <Node title="Staging" detail="dbt / SQL · standardise & deduplicate" />
          <Connector />
          <Node title="Transformation" detail="dbt / BigQuery · business models" />
          <Connector />
          <div className="flow-node flow-quality"><strong>Data quality gate</strong><span>Schema · uniqueness · freshness · reconciliation</span><div className="flow-failure">On failure: hold publication &amp; alert</div></div>
          <Connector label="Checks pass" />
          <Node title="Serving layer" detail="BigQuery · curated marts" />
          <Connector />
          <Node title="Consumption" detail="Power BI · analytics · applications" />
        </div>
      </div>
      <div className="flow-rail flow-monitoring">
        <strong>Monitoring &amp; alerting</strong>
        <span>Cloud Logging · Cloud Monitoring · freshness</span>
      </div>
    </section>
  );
}
