import React from 'react';
import styled from 'styled-components';
import { navLinks, resumeUrl } from '@config';

const Header = styled.header`
  padding: 22px 0 0;

  nav {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: flex-start;
    gap: 0 24px;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0 18px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li + li {
    margin: 0;
  }

  a {
    display: inline-block;
    padding: 10px 0;
  }
`;

const Nav = () => (
  <Header className="wrap">
    <nav aria-label="Main">
      <ul>
        {navLinks.map(link => (
          <li key={link.name}>
            <a href={link.url}>{link.name}</a>
          </li>
        ))}
        <li>
          <a href={resumeUrl}>Resume (PDF)</a>
        </li>
      </ul>
    </nav>
  </Header>
);

export default Nav;
