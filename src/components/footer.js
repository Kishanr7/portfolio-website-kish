import React from 'react';
import styled from 'styled-components';
import { email, resumeUrl, socialMedia } from '@config';

const StyledFooter = styled.footer`
  margin-top: 3.5rem;
  padding: 1.2rem 0 2.5rem;
  border-top: 1px solid var(--rule);
  color: var(--muted);
  font-size: 0.85rem;

  /* Spaced like the top nav: no separators to strand when a phone wraps the row. */
  p {
    display: flex;
    flex-wrap: wrap;
    column-gap: 1.1rem;
    margin: 0 0 0.4rem;
  }

  a {
    display: inline-block;
    padding: 11px 0;
  }
`;

const Footer = () => (
  <StyledFooter className="wrap">
    <p>
      <a href={`mailto:${email}`}>Email me</a>
      {socialMedia.map(({ name, url }) => (
        <a key={name} href={url}>
          {name}
        </a>
      ))}
      <a href={resumeUrl}>Resume (PDF)</a>
    </p>
  </StyledFooter>
);

export default Footer;
