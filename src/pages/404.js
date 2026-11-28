import React from 'react';
import { Link } from 'gatsby';
import { Head, Layout } from '@components';

const NotFoundPage = () => (
  <Layout>
    <Head
      title="Page not found | Kishan Rekhadia"
      description="The requested page could not be found."
    />
    <h1>Page not found</h1>
    <p>There’s nothing at this address.</p>
    <p>
      <Link to="/">Go to the home page</Link>
    </p>
  </Layout>
);

export default NotFoundPage;
