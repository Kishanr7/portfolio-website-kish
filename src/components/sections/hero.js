import React from 'react';
import styled from 'styled-components';
import { email } from '@config';

const HeroSection = styled.section`
  padding: clamp(60px, 8vw, 102px) 0 34px;

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1.45fr) minmax(280px, 0.55fr);
    gap: clamp(44px, 6vw, 76px);
    align-items: center;
  }

  h1 {
    max-width: 780px;
    margin-bottom: 24px;
    font-size: clamp(46px, 5.4vw, 72px);
    letter-spacing: -0.04em;
  }

  .intro {
    max-width: 690px;
    margin-bottom: 32px;
    color: var(--sage-300);
    font-size: clamp(20px, 2vw, 25px);
    line-height: 1.4;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }

  .availability {
    max-width: 650px;
    margin-top: 20px;
    color: var(--sage-400);
    font-size: 15px;
  }

  .news {
    display: inline-flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 10px;
    max-width: 100%;
    min-height: 44px;
    margin-bottom: 28px;
    padding: 8px 16px 7px 8px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface-card);
    color: var(--sage-300);
    font-size: 15px;
    line-height: 1.3;
    transition: border-color var(--transition), box-shadow var(--transition);
  }

  .news:hover,
  .news:focus-visible {
    border-color: var(--border-strong);
    box-shadow: var(--shadow-soft);
  }

  .news .label {
    padding: 4px 9px 3px;
    border-radius: 999px;
    background: var(--amber-300);
    color: var(--button-text);
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .news strong {
    color: var(--cream-50);
  }

  .news .arrow {
    display: inline-block;
    color: var(--mint-300);
    transition: transform var(--transition);
  }

  .news:hover .arrow {
    transform: translateX(3px);
  }

  .profile-card {
    position: relative;
    padding: 8px 0 8px 28px;
    border-left: 4px solid var(--amber-300);
  }

  .card-label {
    margin-bottom: 22px;
    color: var(--amber-300);
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  dl {
    display: grid;
    gap: 14px;
    margin: 0;
  }

  dl div {
    display: grid;
    grid-template-columns: 92px 1fr;
    gap: 16px;
    padding-bottom: 13px;
    border-bottom: 1px solid var(--border);
  }

  dt {
    color: var(--sage-400);
    font-family: var(--font-mono);
    font-size: 10px;
    text-transform: uppercase;
  }

  dd {
    margin: 0;
    color: var(--cream-100);
    font-size: 16px;
  }

  .credentials {
    margin: 16px 0 0;
    color: var(--sage-400);
    font-size: 13px;
    line-height: 1.45;
  }

  .metrics {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin-top: clamp(38px, 6vw, 64px);
  }

  .metric {
    padding: 20px 22px 18px 0;
    border-top: 2px solid var(--cream-100);
  }

  .metric strong {
    display: block;
    margin-bottom: 5px;
    color: var(--mint-300);
    font-size: clamp(28px, 4vw, 42px);
    line-height: 1;
  }

  .metric:nth-child(even) strong {
    color: var(--amber-300);
  }

  .metric + .metric {
    padding-left: 22px;
    border-left: 1px solid var(--border);
  }

  .metric span {
    color: var(--sage-400);
    font-size: 14px;
  }

  @media (max-width: 900px) {
    min-height: auto;
    .grid {
      grid-template-columns: 1fr;
    }
    .profile-card {
      max-width: 600px;
    }
  }

  @media (max-width: 720px) {
    .metrics {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 520px) {
    .news {
      font-size: 14px;
    }
    h1 {
      font-size: clamp(40px, 12vw, 52px);
    }
    .actions {
      align-items: stretch;
      flex-direction: column;
    }
    .button {
      width: 100%;
    }
    .profile-card {
      padding: 6px 0 6px 20px;
    }
    .metric + .metric {
      padding-left: 0;
      border-left: 0;
    }
  }
`;

const Hero = () => (
  <HeroSection aria-labelledby="hero-title">
    <div className="container grid">
      <div>
        <a className="news" href="#projects">
          <span className="label">New</span>
          <span>
            <strong>3 a.m. Incident</strong>, a daily SQL mystery{' '}game
            <span className="arrow" aria-hidden="true">
              {' '}→
            </span>
          </span>
        </a>
        <p className="eyebrow">Kishan Rekhadia · Senior Consultant, Data Engineering</p>
        <h1 id="hero-title">I build reliable data platforms on AWS.</h1>
        <p className="intro">
          I’m a Senior Consultant at Deloitte with 5+ years in data engineering. Most of my work
          starts with a difficult migration or reliability problem and ends with a platform the team
          can run with confidence. I stay hands-on with Python, SQL and PySpark, and in my own time
          I build open-source tools for catching data that is quietly wrong.
        </p>
        <div className="actions">
          <a className="button" href="#projects">
            See recent projects ↓
          </a>
          <a
            className="button secondary"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer">
            Download résumé ↗
          </a>
        </div>
        <p className="availability">
          Based in Surat, India · Open to senior and lead data engineering opportunities ·{' '}
          <a className="text-link" href={`mailto:${email}`}>
            Get in touch
          </a>
        </p>
      </div>

      <aside className="profile-card" aria-label="Kishan’s professional profile">
        <p className="card-label">Quick profile</p>
        <dl>
          <div>
            <dt>Current</dt>
            <dd>Senior Consultant, Deloitte</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>AWS data platforms and migrations</dd>
          </div>
          <div>
            <dt>Experience</dt>
            <dd>5+ years</dd>
          </div>
          <div>
            <dt>Recognition</dt>
            <dd>Deloitte President Bonus, 2026</dd>
          </div>
        </dl>
        <p className="credentials">
          4× AWS certified · Independent Heroku-to-AWS migration cut hosting costs by 50%.
        </p>
      </aside>
    </div>

    <div className="container metrics" aria-label="Selected career results">
      <div className="metric">
        <strong>40+ TB</strong>
        <span>migrated to AWS</span>
      </div>
      <div className="metric">
        <strong>70%</strong>
        <span>shorter Glue runtime</span>
      </div>
      <div className="metric">
        <strong>65%</strong>
        <span>lower storage bill</span>
      </div>
      <div className="metric">
        <strong>90x</strong>
        <span>faster reconciliation</span>
      </div>
    </div>
  </HeroSection>
);

export default Hero;
