import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchContentfulEntries } from '../services/contentfulAPI';
import { buildComponents } from '../services/buildComponents';

const Page = ({ slug }) => {
  const [pageData, setPageData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setPageData(null);
    setLoadError(false);
    const fetchData = async () => {
      try {
        const response = await fetchContentfulEntries('page');
        if (!cancelled) setPageData(response.items.find(item => item.fields?.slug === slug));
      } catch (error) {
        if (!cancelled) setLoadError(true);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    fetchData();
    return () => { cancelled = true; };
  }, [slug]);

  const components = buildComponents(pageData);
  const showFallback = !components.length;

  return (
    <article className={`page-${slug}`} data-transition-ready={isLoading ? 'false' : 'true'} aria-busy={isLoading}>
      {showFallback ? (
        <section className="container">
          <h1>{isLoading ? 'Loading…' : slug === '404' ? 'That page is not here.' : loadError ? 'This page could not be loaded.' : 'That page is not here.'}</h1>
          {!isLoading ? <Link className="button button--dark" to="/">Back to home</Link> : null}
        </section>
      ) : components}
    </article>
  );
};

export default Page;
