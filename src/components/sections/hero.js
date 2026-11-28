import React from 'react';
import { email } from '@config';

const Hero = () => (
  <section aria-labelledby="name">
    <h1 id="name" style={{ marginTop: '2.4rem', marginBottom: '1rem' }}>
      Kishan Rekhadia
    </h1>
    <p>
      I’m a data engineer in Surat, India, and a Senior Consultant at Deloitte. For over five years
      I’ve built data platforms on AWS for financial-services clients: large migrations, PII
      masking, reconciliation, and the pipelines that hold them together.
    </p>
    <p>
      Outside work I make small tools and a game about the same problem: data that looks fine and is
      quietly wrong. The newest is <a href="#projects">3 a.m. Incident</a>, a daily SQL mystery.
    </p>
    <p>
      You can reach me by <a href={`mailto:${email}`}>email</a> or on{' '}
      <a href="https://www.linkedin.com/in/kishan-rekhadia-757b69126/">LinkedIn</a>. My code is on{' '}
      <a href="https://github.com/Kishanr7">GitHub</a>.
    </p>
  </section>
);

export default Hero;
