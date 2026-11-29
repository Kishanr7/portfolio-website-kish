import { createGlobalStyle } from 'styled-components';
import variables from './variables';

const GlobalStyle = createGlobalStyle`
  ${variables};

  *, *::before, *::after { box-sizing: border-box; }

  html {
    color-scheme: light dark;
    -webkit-text-size-adjust: 100%;
  }

  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: var(--serif);
    font-size: 16px;
    line-height: 1.55;
    overflow-wrap: break-word;
  }

  .wrap {
    width: min(100% - 40px, var(--measure));
    margin-inline: auto;
  }

  h1, h2, h3 {
    margin: 0;
    font-weight: 700;
    line-height: 1.25;
  }

  h1 { font-size: 1.75rem; }

  h2 {
    margin: 2.2rem 0 0.75rem;
    font-size: 1.2rem;
  }

  h3 {
    margin: 1.4rem 0 0.2rem;
    font-size: 1rem;
  }

  p, ul { margin: 0 0 0.8rem; }

  ul { padding-left: 1.2rem; }

  li + li { margin-top: 0.2rem; }

  .prose { max-width: 40rem; }

  a {
    color: var(--link);
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.15em;
  }

  a:hover { color: var(--link-hover); text-decoration-thickness: 2px; }

  :focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }

  code {
    padding: 0.05em 0.25em;
    background: var(--code-bg);
    font-family: var(--mono);
    font-size: 0.85em;
  }

  img { display: block; max-width: 100%; height: auto; }

  hr {
    margin: 3rem 0 0;
    border: 0;
    border-top: 1px solid var(--rule);
  }

  .muted { color: var(--muted); }

  .skip {
    position: absolute;
    left: -9999px;
  }

  .skip:focus {
    left: 12px;
    top: 12px;
    padding: 8px 12px;
    background: var(--bg);
  }

  @media (max-width: 480px) {
    .wrap { width: min(100% - 32px, var(--measure)); }
    h1 { font-size: 1.6rem; }
  }
`;

export default GlobalStyle;
