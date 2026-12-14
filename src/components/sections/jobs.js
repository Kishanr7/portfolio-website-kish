import React from 'react';
import styled from 'styled-components';
import { resumeUrl } from '@config';

// One line per role; the resume has the rest.
const roles = [
  {
    title: 'Senior Consultant, Data Engineering',
    company: 'Deloitte',
    site: 'https://www.deloitte.com/',
    when: 'Jun 2026 – now',
    line:
      'Project senior lead across ETL, reporting and analytics on AWS; reworked Glue and PySpark jobs to cut their runtime by 70%.',
  },
  {
    title: 'Consultant, Data Engineering',
    company: 'Deloitte',
    site: 'https://www.deloitte.com/',
    when: 'Oct 2023 – May 2026',
    line:
      'Moved 40+ TB from Oracle and a SAS warehouse to Amazon S3, cutting the storage bill by 65%, with PII masking and reconciliation built in.',
  },
  {
    title: 'Data Engineer',
    company: 'Infosys',
    site: 'https://www.infosys.com/',
    when: 'Jun 2021 – Sep 2023',
    line:
      'Built Python ingestion on AWS and Airflow for a US financial-services client, and reconciliation 90 times faster than before.',
  },
];

const Section = styled.section`
  h3 {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0 12px;
  }

  /* A 40 px tap target without making the heading taller. */
  h3 a {
    display: inline-block;
    padding: 12px 0;
    margin: -12px 0;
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
            {role.title}, <a href={role.site}>{role.company}</a>
          </span>
          <span className="when">{role.when}</span>
        </h3>
        <p>{role.line}</p>
      </article>
    ))}
    <p>
      I hold five AWS certifications and three Microsoft Azure certifications. In 2026, I received
      Deloitte’s President Bonus. See my <a href={resumeUrl}>resume (PDF)</a> for details.
    </p>
  </Section>
);

export default Jobs;
