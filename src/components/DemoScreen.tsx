import React, { useEffect, useMemo, useState } from 'react';
import { Application, Review, ComplaintTheme, Opportunity, PredictedWeakness } from '../types.ts';
import { ArrowRight, BarChart3, Database, Search, ShieldCheck, Star } from 'lucide-react';

interface DemoPayload {
  mode: 'demo';
  notice: string;
  stats: { totalApps: number; totalReviews: number; negativeReviews: number; totalThemes: number; totalOpportunities: number };
  apps: Application[];
  reviews: Review[];
  themes: ComplaintTheme[];
  opportunities: Opportunity[];
  forecasts: PredictedWeakness[];
}

type DemoTab = 'overview' | 'applications' | 'reviews' | 'insights' | 'opportunities';

interface DemoScreenProps {
  onCreateAccount: () => void;
  onSignIn: () => void;
}

const number = (value: number) => new Intl.NumberFormat().format(value);

export const DemoScreen: React.FC<DemoScreenProps> = ({ onCreateAccount, onSignIn }) => {
  const [data, setData] = useState<DemoPayload | null>(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<DemoTab>('overview');
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/demo', { credentials: 'omit' })
      .then(async response => {
        if (!response.ok) throw new Error('The public demo is temporarily unavailable.');
        return response.json();
      })
      .then(payload => { if (active) setData(payload); })
      .catch(err => { if (active) setError(err instanceof Error ? err.message : 'Unable to load demo data.'); });
    return () => { active = false; };
  }, []);

  const filteredApps = useMemo(() => (data?.apps || []).filter(app =>
    `${app.name} ${app.publisher} ${app.category}`.toLowerCase().includes(search.toLowerCase())
  ), [data, search]);

  const tabs: { id: DemoTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'applications', label: 'Applications' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'insights', label: 'Complaint insights' },
    { id: 'opportunities', label: 'Opportunities' },
  ];

  return (
    <main className="fn-demo">
      <header className="fn-topbar">
        <div className="fn-frame fn-topbar-inner">
          <div className="fn-brand">
            <div className="fn-brand-mark" aria-hidden="true">F</div>
            <div><div className="fn-brand-name">Flip Notes</div><div className="fn-brand-caption">Marketplace research</div></div>
          </div>
          <div className="fn-actions">
            <button type="button" onClick={onSignIn} className="fn-button fn-button-secondary">Sign in</button>
            <button type="button" onClick={onCreateAccount} className="fn-button fn-button-primary">Create workspace <ArrowRight aria-hidden="true" size={15} /></button>
          </div>
        </div>
      </header>

      <section className="fn-hero">
        <div className="fn-frame fn-hero-inner">
          <div className="fn-kicker"><span className="fn-kicker-dot" aria-hidden="true" /> PRODUCT RESEARCH WORKSPACE <span aria-hidden="true">·</span> PUBLIC PREVIEW</div>
          <div className="fn-hero-grid">
            <div>
              <h1>Find the product ideas hidden in <span>customer feedback.</span></h1>
              <p className="fn-hero-copy">Explore a sample workspace for comparing apps, organizing marketplace reviews, and turning repeated customer pain points into researchable product opportunities.</p>
            </div>
            <aside className="fn-note-card" aria-label="About this preview">
              <div className="fn-note-title"><ShieldCheck aria-hidden="true" size={16} /> A read-only product preview</div>
              <ul className="fn-note-list">
                <li>Browse the sample app catalogue and review records.</li>
                <li>See how complaint themes connect to product opportunities.</li>
                <li>Create an account to work with your own private research.</li>
              </ul>
              <div className="fn-data-note"><Database aria-hidden="true" size={14} /> Preview records are illustrative sample data, not live marketplace collection or verified current metrics.</div>
            </aside>
          </div>
        </div>
      </section>

      <div className="fn-frame fn-content">
        {error && <div role="alert" className="fn-state fn-state-error">{error}</div>}
        {!data && !error && <div className="fn-state" role="status" aria-live="polite">Loading the public preview…</div>}
        {data && <>
          <section className="fn-stat-grid" aria-label="Sample workspace totals">
            {[
              ['Applications', data.stats.totalApps],
              ['Reviews', data.stats.totalReviews],
              ['Negative reviews', data.stats.negativeReviews],
              ['Complaint themes', data.stats.totalThemes],
              ['Opportunities', data.stats.totalOpportunities],
            ].map(([label, value]) => (
              <div key={String(label)} className="fn-stat">
                <div className="fn-stat-label">{label} <span aria-hidden="true">· sample</span></div>
                <div className="fn-stat-value">{number(Number(value))}</div>
              </div>
            ))}
          </section>

          <div className="fn-tabs" role="tablist" aria-label="Public preview sections">
            {tabs.map(item => <button key={item.id} type="button" role="tab" id={`tab-${item.id}`} aria-controls="demo-panel" aria-selected={tab === item.id} tabIndex={tab === item.id ? 0 : -1} onClick={() => setTab(item.id)} className="fn-tab">{item.label}</button>)}
          </div>

          <section id="demo-panel" className="fn-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} tabIndex={0}>
            {tab === 'overview' && <>
              <div className="fn-overview-grid">
                <section className="fn-card">
                  <h2 className="fn-card-heading"><BarChart3 aria-hidden="true" size={16} /> How the workspace is organized</h2>
                  <div className="fn-insight-list">
                    <div className="fn-insight-row"><strong>Application discovery</strong><p>Keep app listings, categories, publishers, and research notes together.</p></div>
                    <div className="fn-insight-row"><strong>Review exploration</strong><p>Filter customer feedback and inspect the issues that recur across products.</p></div>
                    <div className="fn-insight-row"><strong>Opportunity research</strong><p>Connect complaint themes to product concepts your team can evaluate.</p></div>
                  </div>
                </section>
                <section className="fn-card">
                  <h2 className="fn-card-heading">A sample theme</h2>
                  {data.themes[0] ? <><div className="fn-record-meta">{data.themes[0].category} <span aria-hidden="true">·</span> {data.themes[0].severity} severity</div><h3 style={{ margin: '12px 0 0', color: '#303d34', fontSize: 16 }}>{data.themes[0].title}</h3><p className="fn-record-meta" style={{ fontSize: 12, lineHeight: 1.7 }}>{data.themes[0].summary}</p></> : <p className="fn-section-copy">Sample themes will appear here when available.</p>}
                </section>
              </div>
              <div className="fn-cta">
                <div><h2>Move from sample data to your own research</h2><p>Create a private workspace for saved applications, reviews, and team notes.</p></div>
                <button type="button" onClick={onCreateAccount} className="fn-button fn-button-primary">Create workspace <ArrowRight aria-hidden="true" size={15} /></button>
              </div>
            </>}

            {tab === 'applications' && <section>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'end', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
                <div><h2 className="fn-section-title">Application catalogue</h2><p className="fn-section-copy">A sample of products and marketplace listings.</p></div>
                <label className="fn-search-wrap"><Search aria-hidden="true" /><span className="sr-only">Search sample applications</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search applications" className="fn-search" /></label>
              </div>
              <div className="fn-app-grid">{filteredApps.map(app => <article key={app.id} className="fn-record">
                <div className="fn-record-top"><div><h3>{app.name}</h3><div className="fn-record-meta">{app.publisher} <span aria-hidden="true">·</span> {app.category}</div></div><div className="fn-rating"><Star aria-hidden="true" fill="currentColor" />{app.rating.toFixed(1)}</div></div>
                <p>{app.description}</p>
                <div className="fn-record-foot"><span>{app.marketplace}</span><span>{number(app.reviewCount)} catalogue reviews</span><span>Sample metadata</span></div>
              </article>)}</div>
              {filteredApps.length === 0 && <div className="fn-state" style={{ marginTop: 12 }}>No sample applications match that search.</div>}
            </section>}

            {tab === 'reviews' && <section>
              <h2 className="fn-section-title">Sample customer reviews</h2><p className="fn-section-copy" style={{ marginBottom: 14 }}>Illustrative records from the public preview.</p>
              <div className="fn-review-list">{data.reviews.map(review => <article key={review.id} className="fn-record">
                <div className="fn-record-top"><div><h3>{review.appName}</h3><div className="fn-record-meta">{review.classification?.category || 'Unclassified'} <span aria-hidden="true">·</span> {review.reviewDate.slice(0, 10)}</div></div><span className="fn-pill">{review.starRating}/5 stars</span></div>
                <blockquote className="fn-quote">“{review.text}”</blockquote>
              </article>)}</div>
            </section>}

            {tab === 'insights' && <section>
              <h2 className="fn-section-title">Complaint themes</h2><p className="fn-section-copy" style={{ marginBottom: 14 }}>Patterns grouped from the illustrative review set.</p>
              <div className="fn-theme-grid">{data.themes.map(theme => <article key={theme.id} className="fn-record">
                <div className="fn-record-top"><span className="fn-pill">{theme.category}</span><span className="fn-pill">{theme.severity} severity</span></div>
                <h3 style={{ marginTop: 12 }}>{theme.title}</h3><p>{theme.summary}</p>
                <div className="fn-record-foot"><span>{theme.reviewCount} sample reviews</span><span>{Math.round(theme.confidenceScore * 100)}% illustrative confidence</span></div>
              </article>)}</div>
            </section>}

            {tab === 'opportunities' && <section>
              <h2 className="fn-section-title">Product opportunities</h2><p className="fn-section-copy" style={{ marginBottom: 14 }}>Concepts linked to the sample complaint patterns.</p>
              <div className="fn-opportunity-list">{data.opportunities.map(opp => <article key={opp.id} className="fn-record">
                <div className="fn-record-top"><span className="fn-pill">Illustrative priority {opp.priorityScore}/100</span><span className="fn-record-meta">{opp.severity} severity</span></div>
                <h3 style={{ marginTop: 12 }}>{opp.title}</h3><p>{opp.problemStatement}</p>
                <div className="fn-insight-row"><strong>Concept</strong><p>{opp.proposedConcept}</p></div>
              </article>)}</div>
            </section>}
          </section>
          <footer className="fn-footer">This public preview uses illustrative records. Marketplace connections, collection status, and current metrics are not represented by this sample data.</footer>
        </>}
      </div>
    </main>
  );
};
