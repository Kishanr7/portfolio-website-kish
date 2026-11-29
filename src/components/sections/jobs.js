import React from 'react';
import styled from 'styled-components';

const roles = [
  {
    title: 'Senior Consultant, Data Engineering',
    company: 'Deloitte',
    when: 'Jun 2026 – now',
    bullets: [
      'Project senior lead across ETL, reporting, analytics and infrastructure; designed an event-driven AWS platform from on-premises ingestion to dashboards, with auditing and monitoring at each stage.',
      'Reworked AWS Glue and PySpark jobs and cut their measured runtime by 70%.',
    ],
  },
  {
    title: 'Consultant, Data Engineering',
    company: 'Deloitte',
    when: 'Oct 2023 – May 2026',
    bullets: [
      'Moved more than 10 TB from Oracle and 30 TB from a SAS warehouse to Amazon S3 as Parquet, which cut the storage bill by 65%.',
      'Built deterministic PII masking in Glue and PySpark, and metadata-driven reconciliation across Oracle, S3, RDS and Redshift.',
    ],
  },
  {
    title: 'Data Engineer',
    company: 'Infosys',
    when: 'Jun 2021 – Sep 2023',
    bullets: [
      'Built Python ingestion services on EC2, Lambda and S3 for a US financial-services client, scheduled with Airflow on MWAA.',
      'Built Python and SQL reconciliation, 90 times faster than the process it replaced.',
    ],
  },
];

const Section = styled.section`
  h3 {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0 12px;
  }

  .when {
    color: var(--muted);
    font-weight: 400;
  }
`;

const Jobs = () => (
  <Section id="work" className="prose" aria-labelledby="work-title">
    <h2 id="work-title">Work</h2>
    {roles.map(role => (
      <article key={role.title + role.when}>
        <h3>
          <span>
            {role.title}, {role.company}
          </span>
          <span className="when">{role.when}</span>
        </h3>
        <ul>
          {role.bullets.map(bullet => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </article>
    ))}
    <p>
      Also: four AWS certifications (including Solutions Architect Professional), Deloitte’s
      President Bonus in 2026, and an independent Heroku-to-AWS migration that halved a client’s
      hosting cost. Day to day I use Python, SQL, PySpark, Glue, Lambda, Step Functions, S3,
      Redshift, Lake Formation and Airflow.
    </p>
  </Section>
);

export default Jobs;
