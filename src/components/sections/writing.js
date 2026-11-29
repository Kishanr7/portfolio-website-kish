import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import styled from 'styled-components';

const Section = styled.section`
  ul {
    padding: 0;
    list-style: none;
  }

  li + li {
    margin-top: 0.5rem;
  }

  .date {
    display: block;
    color: var(--muted);
    font-size: 0.8rem;
  }
`;

const formatDate = value =>
  new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));

const Writing = () => {
  const data = useStaticQuery(graphql`
    query HashnodeWriting {
      allHashnodePost(sort: { fields: publishedAt, order: DESC }, limit: 3) {
        nodes {
          title
          excerpt
          url
          publishedAt
          readingTime
          tags
        }
      }
    }
  `);
  const posts = [...data.allHashnodePost.nodes].sort(
    (left, right) => new Date(right.publishedAt) - new Date(left.publishedAt),
  );

  return (
    <Section id="writing" className="prose" aria-labelledby="writing-title">
      <h2 id="writing-title">Writing</h2>
      <p>
        I write on <a href="https://kish.hashnode.dev/">Hashnode</a>, mostly about protecting
        personal data on cloud data platforms. Latest posts:
      </p>
      <ul>
        {posts.map(post => (
          <li key={post.url}>
            <a href={post.url}>{post.title}</a>
            <span className="date">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>,{' '}
              {post.readingTime} min read
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Writing;
