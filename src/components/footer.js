import React from 'react';
import styled from 'styled-components';
import { email, socialMedia } from '@config';

const StyledFooter = styled.footer`
  margin-top: 3.5rem;
  padding: 1.2rem 0 2.5rem;
  border-top: 1px solid var(--rule);
  color: var(--muted);
  font-size: 0.85rem;

  p {
    margin: 0 0 0.4rem;
  }

  a {
    display: inline-block;
    padding: 11px 0;
  }

  a.inline {
    display: inline;
    padding: 0;
  }
`;

const Footer = () => (
  <StyledFooter className="wrap">
    <p>
      <a href={`mailto:${email}`}>Email me</a>
      {socialMedia.map(({ name, url }) => (
        <React.Fragment key={name}>
          {' · '}
          <a href={url}>{name}</a>
        </React.Fragment>
      ))}
      {' · '}
      <a href="/resume.pdf">Résumé (PDF)</a>
    </p>
    <p>
      Built with Gatsby, starting from{' '}
      <a className="inline" href="https://github.com/bchiang7/v4">
        Brittany Chiang’s v4 template
      </a>
      .
    </p>
  </StyledFooter>
);

export default Footer;
