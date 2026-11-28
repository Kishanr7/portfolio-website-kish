import React from 'react';
import { Hero, Jobs, Layout, Projects, Skills, Writing } from '@components';

const IndexPage = () => (
  <Layout>
    <Hero />
    <Projects />
    <Jobs />
    <Writing />
    <Skills />
  </Layout>
);

export default IndexPage;
