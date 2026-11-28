import React from 'react';
import styled from 'styled-components';
import { email, socialMedia } from '@config';

const StyledFooter = styled.footer`
  border-top: 1px solid var(--border);
  padding: 30px 0;

  .inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  p {
    margin: 0;
    color: var(--sage-400);
    font-size: 14px;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    color: var(--sage-300);
    font-size: 14px;
  }

  ul a {
    display: inline-block;
    min-width: 44px;
    padding: 10px 0;
    text-align: center;
  }

  p a {
    font-size: inherit;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  a:hover {
    color: var(--mint-300);
  }

  @media (max-width: 660px) {
    .inner {
      align-items: flex-start;
      flex-direction: column-reverse;
    }
  }
`;

const Footer = () => (
  <StyledFooter>
    <div className="container inner">
      <p>
        Built by Kishan Rekhadia · Surat, India · Based on{' '}
        <a href="https://github.com/bchiang7/v4" target="_blank" rel="noopener noreferrer">
          Brittany Chiang’s v4 template
        </a>
      </p>
      <ul aria-label="Contact and social links">
        {socialMedia.map(({ name, url }) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${email}`}>Email</a>
        </li>
      </ul>
    </div>
  </StyledFooter>
);

export default Footer;
