import React from 'react';
import { graphql, useStaticQuery } from 'gatsby';
import styled from 'styled-components';

const WritingSection = styled.section`
  .header-row {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 28px;
  }

  .header-row .text-link {
    display: inline-block;
    padding: 10px 0;
    margin-bottom: 30px;
    font-family: var(--font-mono);
    font-size: 13px;
    white-space: nowrap;
  }

  .articles {
    margin: 0;
    padding: 0;
    border-bottom: 1px solid var(--border);
    list-style: none;
  }

  .articles li {
    border-top: 1px solid var(--border);
  }

  .articles a {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 6px 28px;
    padding: 20px 0;
  }

  .title {
    color: var(--cream-50);
    font-size: 21px;
    font-weight: 600;
    line-height: 1.3;
    transition: color var(--transition);
  }

  .articles a:hover .title,
  .articles a:focus-visible .title {
    color: var(--mint-300);
  }

  .excerpt {
    grid-column: 1;
    color: var(--sage-400);
    font-size: 16px;
  }

  .meta {
    grid-row: 1;
    grid-column: 2;
    color: var(--sage-400);
    font-family: var(--font-mono);
    font-size: 12px;
    text-align: right;
    white-space: nowrap;
  }

  .fallback {
    padding: 32px;
    border: 1px dashed var(--border-strong);
    border-radius: var(--radius-md);
    color: var(--sage-400);
  }

  @media (max-width: 620px) {
    .header-row {
      align-items: flex-start;
      flex-direction: column;
    }

    .header-row .text-link {
      margin: -18px 0 28px;
    }

    .articles a {
      grid-template-columns: 1fr;
    }

    .meta {
      grid-row: auto;
      grid-column: 1;
      text-align: left;
    }
  }
`;

const formatDate = value =>
  new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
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
    <WritingSection id="writing" className="section-shell" aria-labelledby="writing-title">
      <div className="container">
        <div className="header-row">
          <div className="section-heading">
            <p className="eyebrow">Writing</p>
            <h2 id="writing-title">Notes on data systems and security.</h2>
            <p>Including a series on protecting PII on the cloud, from my Hashnode blog.</p>
          </div>
          <a
            className="text-link"
            href="https://kish.hashnode.dev/"
            target="_blank"
            rel="noopener noreferrer">
            All articles ↗
          </a>
        </div>

        {posts.length ? (
          <ul className="articles">
            {posts.map(post => (
              <li key={post.url}>
                <a href={post.url} target="_blank" rel="noopener noreferrer">
                  <span className="title">{post.title}</span>
                  <span className="excerpt">{post.excerpt}</span>
                  <span className="meta">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> ·{' '}
                    {post.readingTime} min
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="fallback">
            <p>
              Recent articles could not be loaded during this build. The portfolio remains
              available.
            </p>
            <a
              className="text-link"
              href="https://kish.hashnode.dev/"
              target="_blank"
              rel="noopener noreferrer">
              Visit Kishan’s blog ↗
            </a>
          </div>
        )}
      </div>
    </WritingSection>
  );
};

export default Writing;
