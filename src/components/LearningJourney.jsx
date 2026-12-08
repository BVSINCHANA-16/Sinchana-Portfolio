import React, { useState } from 'react';
import { CheckCircle2, Clock, Compass } from 'lucide-react';
import { initialLearningTopics } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const STATUS_BUCKETS = [
  {
    key: 'completed',
    title: 'Completed / Learned',
    subtitle: 'Foundational programming, systems, IoT & web skills already covered',
    pillLabel: 'Completed',
    icon: CheckCircle2,
  },
  {
    key: 'learning',
    title: 'Currently Learning',
    subtitle: 'Active focus areas I am practicing right now',
    pillLabel: 'Currently Learning',
    icon: Clock,
  },
  {
    key: 'planned',
    title: 'Next Learning / Planned',
    subtitle: 'Upcoming subjects and technologies on my roadmap',
    pillLabel: 'Next Up',
    icon: Compass,
  },
];

export default function LearningJourney() {
  const [ref, isVisible] = useScrollReveal();
  const [activeFilter, setActiveFilter] = useState('all');

  const topicsWithStatus = initialLearningTopics;

  const visibleBuckets =
    activeFilter === 'all'
      ? STATUS_BUCKETS
      : STATUS_BUCKETS.filter((bucket) => bucket.key === activeFilter);

  return (
    <section id="learning" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="My Learning Journey"
          title="Continuous Growth & Roadmap"
          subtitle="What I have already learned, what I'm currently working on, and what comes next."
        />

        <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
          <div className="learning-controls">
            <div className="filter-tabs" role="tablist" aria-label="Filter learning topics by status">
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'all'}
                className={`filter-tab ${activeFilter === 'all' ? 'active' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                All ({topicsWithStatus.length})
              </button>
              {STATUS_BUCKETS.map((bucket) => {
                const count = topicsWithStatus.filter((t) => t.status === bucket.key).length;
                return (
                  <button
                    key={bucket.key}
                    type="button"
                    role="tab"
                    aria-selected={activeFilter === bucket.key}
                    className={`filter-tab ${activeFilter === bucket.key ? 'active' : ''}`}
                    onClick={() => setActiveFilter(bucket.key)}
                  >
                    {bucket.title} ({count})
                  </button>
                );
              })}
            </div>

          </div>

          <div className="learning-columns">
            {visibleBuckets.map((bucket) => {
              const bucketTopics = topicsWithStatus.filter((t) => t.status === bucket.key);
              const BucketIcon = bucket.icon;

              return (
                <div key={bucket.key} className="learning-bucket">
                  <div className="bucket-header">
                    <div className="bucket-title-group">
                      <span className={`status-dot ${bucket.key}`} aria-hidden="true" />
                      <div>
                        <h3 style={{ fontSize: '1.18rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <BucketIcon size={18} />
                          {bucket.title}
                        </h3>
                        <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                          {bucket.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="bucket-count">
                      {bucketTopics.length} {bucketTopics.length === 1 ? 'topic' : 'topics'}
                    </span>
                  </div>

                  {bucketTopics.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                      No topics in this category yet.
                    </p>
                  ) : (
                    <div className="topic-grid">
                      {bucketTopics.map((topic) => (
                        <article key={topic.id} className="topic-card">
                          <div className="topic-top">
                            <div>
                              <span
                                style={{
                                  fontSize: '0.72rem',
                                  color: 'var(--text-muted)',
                                  fontWeight: 600,
                                  textTransform: 'uppercase',
                                  letterSpacing: '0.04em',
                                }}
                              >
                                {topic.category}
                              </span>
                              <div className="topic-title">{topic.title}</div>
                            </div>
                            <span className={`topic-status-pill ${topic.status}`}>
                              {bucket.pillLabel}
                            </span>
                          </div>

                          <p className="topic-note">{topic.note}</p>

                        </article>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
