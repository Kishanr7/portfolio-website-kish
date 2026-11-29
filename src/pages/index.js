import React from 'react';
import { Hero, Jobs, Layout, Projects, Writing } from '@components';

const IndexPage = () => (
  <Layout>
    <Hero />
    <Projects />
    <Jobs />
    <Writing />
  </Layout>
);

export default IndexPage;
