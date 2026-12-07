import React from 'react';
import styled from 'styled-components';

// Facts come from each repository's README. Link a repository only once it is public.
const projects = [
  {
    name: 'qs-migrate',
    url: 'https://github.com/Kishanr7/quicksight-object-migration',
    kind: 'Python CLI · open source',
    text:
      'Promotes S3-backed QuickSight dashboards across environments and accounts: export, plan, signed approval, apply, read-back. Tested against local endpoints, not yet live AWS.',
    links: [
      ['Source', 'https://github.com/Kishanr7/quicksight-object-migration'],
      ['qs-preflight', 'https://github.com/Kishanr7/qs-preflight'],
    ],
  },
  {
    name: 'tzskew',
    url: 'https://github.com/Kishanr7/tzskew',
    kind: 'Python package · open source',
    text:
      'Catches timezone-rule differences between Python and PostgreSQL that would move transactions into a different reporting day.',
    links: [
      ['Source', 'https://github.com/Kishanr7/tzskew'],
      ['PyPI', 'https://pypi.org/project/tzskew/'],
    ],
  },
  {
    name: 'goldcheck',
    url: 'https://github.com/Kishanr7/goldcheck',
    kind: 'Python CLI · open source',
    text:
      'Finds the two or three real rows that prove AI-written SQL wrong, and the clause at fault. It shrank all 100 sampled wrong answers from the BIRD benchmark to ten rows or fewer.',
    links: [
      ['Source', 'https://github.com/Kishanr7/goldcheck'],
      ['Write-up', 'https://github.com/Kishanr7/goldcheck/blob/main/docs/WRITEUP.md'],
    ],
  },
  {
    name: '3 a.m. Incident',
    url: 'https://3am-incident-kish.netlify.app',
    kind: 'Browser game · open source',
    text:
      'A daily SQL mystery for people who work with data: every job says SUCCESS, but the number is wrong. Real SQLite in the browser, ten real failure patterns, self-tested on over 1,100 generated cases.',
    links: [
      ['Play today’s case', 'https://3am-incident-kish.netlify.app'],
      ['Source', 'https://github.com/Kishanr7/3am-incident'],
    ],
  },
  {
    name: 'lexicon-companion',
    url: 'https://github.com/Kishanr7/lexicon-companion',
    kind: 'Web app · open source, in progress',
    text:
      'A self-hosted reading companion: save each new word with the sentence, book and page where you met it, in English or Hindi. Or scan the page with your phone and tap the word.',
    links: [['Source', 'https://github.com/Kishanr7/lexicon-companion']],
  },
  {
    name: 'BugSeed',
    url: 'https://github.com/Kishanr7/bugseed',
    kind: 'Python CLI · open source, prototype',
    text:
      'Shrinks a data-dependent failure into a small example anyone can replay without installing it. It drops records and reruns your script, keeping only what still fails the same way.',
    links: [['Source', 'https://github.com/Kishanr7/bugseed']],
  },
];

const Section = styled.section`
  .grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
    margin: 0 0 0.8rem;
    padding: 0;
    list-style: none;
  }

  .grid li {
    display: flex;
    flex-direction: column;
    margin: 0;
    padding: 12px 14px;
    border: 1px solid var(--rule);
  }

  h3 {
    margin: 0;
  }

  h3 > * {
    display: inline-block;
    padding: 11px 0 9px;
  }

  .kind {
    margin: -4px 0 0.4rem;
    color: var(--muted);
    font-size: 0.8rem;
  }

  .text {
    font-size: 0.92rem;
  }

  .links {
    margin: auto 0 0;
    font-size: 0.92rem;
  }

  .links a {
    min-width: 40px;
    display: inline-block;
    padding: 9px 0;
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  /* Phones: one swipeable strip; the next card peeks in at the edge. */
  @media (max-width: 560px) {
    .grid {
      grid-template-columns: none;
      grid-auto-flow: column;
      grid-auto-columns: 82%;
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      padding-bottom: 6px;
    }

    .grid li {
      scroll-snap-align: start;
    }
  }
`;

const Projects = () => (
  <Section id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title">Projects</h2>
    <ul className="grid">
      {projects.map(p => (
        <li key={p.name}>
          <h3>{p.url ? <a href={p.url}>{p.name}</a> : <span>{p.name}</span>}</h3>
          <p className="kind">{p.kind}</p>
          <p className="text">{p.text}</p>
          {p.links && (
            <p className="links">
              {p.links.map(([label, href], i) => (
                <React.Fragment key={href}>
                  {i > 0 && ' · '}
                  <a href={href}>{label}</a>
                </React.Fragment>
              ))}
            </p>
          )}
        </li>
      ))}
    </ul>
    <p className="muted">
      Older code is{' '}
      <a href="https://github.com/Kishanr7?tab=repositories">on GitHub</a>.
    </p>
  </Section>
);

export default Projects;
