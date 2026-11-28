import React from 'react';
import PropTypes from 'prop-types';
import { Head, Nav, Footer } from '@components';
import { GlobalStyle } from '@styles';

const Layout = ({ children }) => (
  <>
    <Head />
    <GlobalStyle />
    <a className="skip" href="#content">
      Skip to content
    </a>
    <Nav />
    <main id="content" className="wrap">
      {children}
    </main>
    <Footer />
  </>
);

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
