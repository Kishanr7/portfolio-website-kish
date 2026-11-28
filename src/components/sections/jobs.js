import React from 'react';

const roles = [
  {
    title: 'Senior Consultant, Data Engineering',
    company: 'Deloitte',
    when: 'June 2026 to now, Pune',
    bullets: [
      'Project senior lead across ETL, reporting, analytics and infrastructure: I set technical direction and coordinate delivery across the workstreams.',
      'Designed an event-driven AWS platform from on-premises ingestion through bronze and silver processing, analytics base tables, model-refresh triggers and dashboards, with auditing and monitoring at each stage.',
      'Reworked AWS Glue and PySpark jobs and cut their measured runtime by 70%.',
      'Ran daily priorities and blocker reviews that helped the team deliver 30 use cases on time.',
    ],
  },
  {
    title: 'Consultant, Data Engineering',
    company: 'Deloitte',
    when: 'October 2023 to May 2026, Pune',
    bullets: [
      'Built full and incremental pipelines that moved more than 10 TB from Oracle and 30 TB from a SAS warehouse to Amazon S3 as Parquet, which cut the storage bill by 65%.',
      'Built deterministic PII-masking pipelines in Glue and PySpark that keep referential integrity, with role-based access through Lake Formation.',
      'Built metadata-driven reconciliation across Oracle, S3, RDS and Redshift, with the rules kept in Aurora PostgreSQL.',
      'Orchestrated ingestion, masking and reconciliation with Step Functions, Lambda, Glue and SNS.',
    ],
  },
  {
    title: 'Data Engineer',
    company: 'Infosys',
    when: 'June 2021 to September 2023, Pune',
    bullets: [
      'Built Python ingestion and transformation services on EC2, Lambda and S3 for a US financial-services client, scheduled with Airflow on Amazon MWAA.',
      'Wrote production Airflow DAGs with data-quality checks and failure alerts.',
      'Automated QuickSight asset migration within and across AWS accounts with Python and Boto3.',
      'Built Python and SQL reconciliation for schema and row-level checks, 90 times faster than the process it replaced.',
    ],
  },
];

const Jobs = () => (
  <section id="work" aria-labelledby="work-title">
    <h2 id="work-title">Work</h2>
    {roles.map(role => (
      <article key={role.title + role.when}>
        <h3>
          {role.title}, {role.company}
        </h3>
        <p className="muted">{role.when}</p>
        <ul>
          {role.bullets.map(bullet => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </article>
    ))}
    <p>
      Alongside that, in 2025, I moved a client’s website from Heroku to AWS as an independent
      project, which halved its hosting cost. I hold four AWS certifications (Solutions Architect
      Professional, Data Engineer, Developer and SysOps Associate) and received Deloitte’s President
      Bonus in 2026.
    </p>
  </section>
);

export default Jobs;
