import React from 'react';
import { email } from '@config';

const Hero = () => (
  <section className="prose" aria-labelledby="name">
    <h1 id="name" style={{ margin: '1.6rem 0 0.75rem' }}>
      Kishan Rekhadia
    </h1>
    <p>
      I’m a data engineer in Surat, India, and a Senior Consultant at Deloitte. For over five years
      I’ve built data platforms on AWS for financial-services clients: large migrations, PII
      masking, reconciliation, and the pipelines that hold them together. I’m open to remote roles or relocation.
    </p>
    <p>
      Outside work I build small tools and a{' '}
      <a href="https://3am-incident-kish.netlify.app">game</a> about the same problem: data that
      looks fine and is quietly wrong. When I’m not working I’m usually playing Counter-Strike
      (5,000+ hours, going back to 1.6), adding to my perfume and attar shelf, reading, or putting
      on whatever music fits my mood. My books are on <a href="https://www.goodreads.com/user/show/194834084-kishanr">Goodreads</a>. Email me
      at <a href={`mailto:${email}`}>{email}</a>.
    </p>
  </section>
);

export default Hero;
