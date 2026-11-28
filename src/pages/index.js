import React from 'react';
import { Contact, Featured, Hero, Jobs, Layout, Projects, Skills, Writing } from '@components';

const IndexPage = () => (
  <Layout>
    <Hero />
    <Projects />
    <Jobs />
    <Featured />
    <Writing />
    <Skills />
    <Contact />
  </Layout>
);

export default IndexPage;
