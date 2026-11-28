import React from 'react';
import styled from 'styled-components';
import { StaticImage } from 'gatsby-plugin-image';

// Facts below come from each repository's README and CHANGELOG. Update them with each release.
const GAME_RELEASE = { version: 'v1.9.3', date: '28 Nov 2026', iso: '2026-11-28' };

const ProjectsSection = styled.section`
  .projects {
    display: grid;
    gap: clamp(28px, 4vw, 40px);
  }

  .project {
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    gap: clamp(24px, 4vw, 52px);
    align-items: start;
    padding: clamp(20px, 3vw, 32px);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    background: var(--surface-card);
    box-shadow: var(--shadow-soft);
  }

  .shot {
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 10px;
    background: #171b1d;
    transition: transform var(--transition), box-shadow var(--transition);
  }

  .shot-link:hover .shot,
  .shot-link:focus-visible .shot {
    box-shadow: var(--shadow);
    transform: translateY(-3px);
  }

  .shot.light {
    background: #fff;
  }

  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
    align-items: center;
    margin-bottom: 14px;
    color: var(--sage-400);
    font-family: var(--font-mono);
    font-size: 12px;
  }

  .tag {
    padding: 4px 8px 3px;
    border: 1px solid var(--amber-300);
    border-radius: 4px;
    color: var(--amber-300);
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h3 {
    margin-bottom: 10px;
    font-size: clamp(28px, 3vw, 36px);
    letter-spacing: -0.02em;
  }

  .pitch {
    margin-bottom: 18px;
    color: var(--cream-100);
    font-size: 19px;
    line-height: 1.4;
  }

  ul.facts {
    display: grid;
    gap: 8px;
    margin: 0 0 20px;
    padding: 0;
    list-style: none;
  }

  ul.facts li {
    position: relative;
    padding-left: 18px;
    color: var(--sage-300);
    font-size: 16px;
    line-height: 1.5;
  }

  ul.facts li::before {
    position: absolute;
    top: 0.62em;
    left: 0;
    width: 6px;
    height: 6px;
    background: var(--mint-300);
    content: '';
  }

  .stack {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 0 0 22px;
    padding: 0;
    list-style: none;
  }

  .stack li {
    padding: 4px 10px 3px;
    border-radius: 999px;
    background: var(--accent-wash);
    color: var(--mint-300);
    font-family: var(--font-mono);
    font-size: 12px;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .links .button {
    min-height: 44px;
  }

  .private-title {
    margin: clamp(36px, 5vw, 52px) 0 0;
    color: var(--sage-400);
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .private {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 34px;
    margin: 14px 0 0;
    padding: 0;
    border-bottom: 1px solid var(--border);
    list-style: none;
  }

  .private li {
    padding: 20px 0;
    border-top: 1px solid var(--border);
    color: var(--sage-400);
    font-size: 16px;
  }

  .private strong {
    display: block;
    margin-bottom: 4px;
    color: var(--cream-50);
    font-size: 19px;
  }

  .private .status {
    margin-left: 8px;
    color: var(--amber-300);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 400;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  @media (max-width: 700px) {
    .private {
      grid-template-columns: 1fr;
    }
  }

  .more {
    margin-top: 28px;
    color: var(--sage-400);
    font-size: 16px;
  }

  @media (max-width: 860px) {
    .project {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 480px) {
    .links .button {
      flex: 1 1 100%;
    }
  }
`;

const Projects = () => (
  <ProjectsSection id="projects" className="section-shell" aria-labelledby="projects-title">
    <div className="container">
      <div className="section-heading">
        <p className="eyebrow">Recent projects</p>
        <h2 id="projects-title">What I’ve been building lately.</h2>
        <p>
          Two open-source side projects about the same problem I see at work: data that looks fine
          and is quietly wrong.
        </p>
      </div>

      <div className="projects">
        <article className="project" aria-labelledby="p-3am">
          <a
            className="shot-link"
            href="https://3am-incident-kish.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true">
            <div className="shot">
              <StaticImage
                src="../../images/projects/3am-incident.png"
                alt=""
                width={640}
                quality={80}
                formats={['auto', 'webp', 'avif']}
                placeholder="dominantColor"
              />
            </div>
          </a>
          <div>
            <p className="meta">
              <span className="tag">Release</span>
              <span>
                {GAME_RELEASE.version} ·{' '}
                <time dateTime={GAME_RELEASE.iso}>{GAME_RELEASE.date}</time>
              </span>
            </p>
            <h3 id="p-3am">3 a.m. Incident</h3>
            <p className="pitch">
              A daily SQL mystery for people who work with data. Every job says SUCCESS; the number
              is still wrong.
            </p>
            <ul className="facts">
              <li>
                A real SQLite engine runs in the browser (WebAssembly). No backend, no accounts,
                works offline as an installable app.
              </li>
              <li>
                Ten real failure patterns, from a late partition to a <code>WHERE</code>-less{' '}
                <code>UPDATE</code>, each generated from a seed so the story and data always agree.
              </li>
              <li>
                Easy, medium and hard levels by weekday. Self-tests check over 1,100 generated
                cases; play-throughs run on phone, tablet and desktop browsers.
              </li>
              <li>
                Released in small steps from v0.1 to {GAME_RELEASE.version}, with a changelog.
              </li>
            </ul>
            <ul className="stack" aria-label="Built with">
              <li>JavaScript</li>
              <li>SQLite / sql.js</li>
              <li>PWA</li>
              <li>Playwright</li>
            </ul>
            <div className="links">
              <a
                className="button"
                href="https://3am-incident-kish.netlify.app"
                target="_blank"
                rel="noopener noreferrer">
                Play today’s case ↗
              </a>
              <a
                className="button secondary"
                href="https://github.com/Kishanr7/3am-incident"
                target="_blank"
                rel="noopener noreferrer">
                Source ↗
              </a>
              <a
                className="button secondary"
                href="https://github.com/Kishanr7/3am-incident/releases"
                target="_blank"
                rel="noopener noreferrer">
                Releases ↗
              </a>
            </div>
          </div>
        </article>

        <article className="project" aria-labelledby="p-goldcheck">
          <a
            className="shot-link"
            href="https://github.com/Kishanr7/goldcheck"
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true">
            <div className="shot light">
              <StaticImage
                src="../../images/projects/goldcheck.png"
                alt=""
                width={640}
                quality={80}
                formats={['auto', 'webp', 'avif']}
                placeholder="dominantColor"
              />
            </div>
          </a>
          <div>
            <p className="meta">
              <span className="tag">Open source</span>
              <span>v0.5 · Python CLI</span>
            </p>
            <h3 id="p-goldcheck">goldcheck</h3>
            <p className="pitch">
              When AI-written SQL returns the wrong number, goldcheck finds the two or three real
              rows that prove it and the clause that caused it.
            </p>
            <ul className="facts">
              <li>
                Runs the trusted query next to the one being checked, then shrinks a copy of the
                database by delta debugging to the smallest set of real rows that still disagree.
              </li>
              <li>
                On 100 of ChatGPT’s silently wrong answers from the public BIRD benchmark: all 100
                shrunk to 10 rows or fewer; a typical counterexample is 2 rows, found in 0.27 s.
              </li>
              <li>
                Exports each case as a regression test, and ships an MCP server so agents can check
                their own SQL.
              </li>
            </ul>
            <ul className="stack" aria-label="Built with">
              <li>Python</li>
              <li>SQLite</li>
              <li>Postgres</li>
              <li>DuckDB</li>
              <li>MCP</li>
            </ul>
            <div className="links">
              <a
                className="button"
                href="https://github.com/Kishanr7/goldcheck"
                target="_blank"
                rel="noopener noreferrer">
                Source ↗
              </a>
              <a
                className="button secondary"
                href="https://github.com/Kishanr7/goldcheck/blob/main/docs/WRITEUP.md"
                target="_blank"
                rel="noopener noreferrer">
                Write-up ↗
              </a>
            </div>
          </div>
        </article>
      </div>

      <h3 className="private-title" id="private-title">
        In progress, not public yet
      </h3>
      <ul className="private" aria-labelledby="private-title">
        <li>
          <strong>
            lexicon-companion <span className="status">In progress · private</span>
          </strong>
          A self-hosted reading companion: save each new word with the sentence, book and page where
          you met it, in English or Hindi, then practise recalling it.
        </li>
        <li>
          <strong>
            BugSeed <span className="status">Prototype · private</span>
          </strong>
          Shrinks a data-dependent failure to a small, replayable example that another developer can
          run without installing the tool.
        </li>
      </ul>

      <p className="more">
        Also on GitHub:{' '}
        <a
          className="text-link"
          href="https://github.com/Kishanr7/quicksight-object-migration"
          target="_blank"
          rel="noopener noreferrer">
          QuickSight asset migration scripts
        </a>{' '}
        and{' '}
        <a
          className="text-link"
          href="https://github.com/Kishanr7?tab=repositories"
          target="_blank"
          rel="noopener noreferrer">
          practice repos for PySpark, SQL and Python
        </a>
        .
      </p>
    </div>
  </ProjectsSection>
);

export default Projects;
