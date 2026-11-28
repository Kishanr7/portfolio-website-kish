import React from 'react';
import styled from 'styled-components';
import { StaticImage } from 'gatsby-plugin-image';

// Facts come from each repository's README and CHANGELOG. Update them with each release.
const Section = styled.section`
  .shot {
    display: block;
    margin: 0.8rem 0 1rem;
    border: 1px solid var(--rule);
    line-height: 0;
  }

  h3 a {
    display: inline-block;
    padding: 10px 0;
  }

  .links a {
    display: inline-block;
    padding: 8px 0;
  }
`;

const Projects = () => (
  <Section id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Projects</h2>

    <h3>
      <a href="https://3am-incident-kish.netlify.app">3 a.m. Incident</a>
    </h3>
    <a
      className="shot"
      href="https://3am-incident-kish.netlify.app"
      tabIndex={-1}
      aria-hidden="true">
      <StaticImage
        src="../../images/projects/3am-incident.png"
        alt=""
        width={672}
        quality={80}
        formats={['auto', 'webp', 'avif']}
        placeholder="none"
      />
    </a>
    <p>
      A daily SQL puzzle for people who work with data. Every job says SUCCESS, the dashboard number
      is still wrong, and you have until the 9:00 meeting to find out why. It runs a real SQLite
      engine in the browser (sql.js, compiled to WebAssembly), so there’s no backend and no sign-up,
      and it works offline once loaded.
    </p>
    <p>
      Each case is generated from a seed using one of ten real data-pipeline failure patterns: a
      partition that landed late, a dimension with duplicate rows, a backfill with a test filter
      left in, an <code>UPDATE</code> with no <code>WHERE</code>. Self-tests check over 1,100
      generated cases, and scripted play-throughs run at phone, tablet and desktop sizes. I’ve
      shipped it in small releases, from v0.1 on 15 November to v1.9.3 on 28 November 2026.
    </p>
    <p className="links">
      <a href="https://3am-incident-kish.netlify.app">Play today’s case</a> ·{' '}
      <a href="https://github.com/Kishanr7/3am-incident">Source</a> ·{' '}
      <a href="https://github.com/Kishanr7/3am-incident/blob/main/CHANGELOG.md">Changelog</a>
    </p>

    <h3>
      <a href="https://github.com/Kishanr7/goldcheck">goldcheck</a>
    </h3>
    <a
      className="shot"
      href="https://github.com/Kishanr7/goldcheck"
      tabIndex={-1}
      aria-hidden="true">
      <StaticImage
        src="../../images/projects/goldcheck.png"
        alt=""
        width={672}
        quality={80}
        formats={['auto', 'webp', 'avif']}
        placeholder="none"
      />
    </a>
    <p>
      When AI-written SQL returns the wrong number, goldcheck finds the two or three real rows that
      prove it, and the clause that caused it. It runs the trusted query next to the one being
      checked, then shrinks a copy of the database by delta debugging until only the rows that still
      disagree are left.
    </p>
    <p>
      I tried it on a random sample of 100 of ChatGPT’s silently wrong answers from the BIRD
      text-to-SQL benchmark: all 100 shrank to ten rows or fewer, and a typical counterexample was
      two rows, found in about a quarter of a second. It’s a Python command-line tool for SQLite,
      Postgres and DuckDB, with an MCP server so agents can check their own SQL. Version 0.5.
    </p>
    <p className="links">
      <a href="https://github.com/Kishanr7/goldcheck">Source</a> ·{' '}
      <a href="https://github.com/Kishanr7/goldcheck/blob/main/docs/WRITEUP.md">Write-up</a>
    </p>

    <h3>Not public yet</h3>
    <p>
      <strong>lexicon-companion</strong>, a self-hosted reading companion that saves each new word
      with the sentence, book and page where you met it, in English or Hindi.{' '}
      <strong>BugSeed</strong>, a prototype that shrinks a data-dependent failure into a small
      example another developer can replay.
    </p>
    <p>
      Older code, including{' '}
      <a href="https://github.com/Kishanr7/quicksight-object-migration">
        QuickSight migration scripts
      </a>{' '}
      and PySpark and SQL practice, is{' '}
      <a href="https://github.com/Kishanr7?tab=repositories">on GitHub</a>.
    </p>
  </Section>
);

export default Projects;
