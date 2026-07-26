import React from 'react';
import { whyWorkData } from '../data/portfolioData';
import RedStar from './RedStar';

export default function WhyWorkWithMe() {
  return (
    <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '4rem',
            alignItems: 'start',
          }}
        >
          {/* Left Column */}
          <div>
            <div className="section-tag">
              <RedStar size={16} />
              <span>THE ADVANTAGE</span>
            </div>
            <h2 className="section-title" style={{ fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)' }}>
              Why Work With Me?
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: '1.65', marginBottom: '2rem' }}>
              Merging generative AI efficiency with clean editorial design standards and fast web engineering.
            </p>
            <div
              style={{
                padding: '1.75rem',
                borderLeft: '4px solid var(--accent-red)',
                backgroundColor: '#FFFFFF',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                borderLeftColor: 'var(--accent-red)',
              }}
            >
              <p style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-primary)', fontStyle: 'italic' }}>
                "High-quality AI content, modern websites, and digital experiences that combine creativity with technology."
              </p>
            </div>
          </div>

          {/* Right Column: 5 Cards Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {whyWorkData.map((item, idx) => (
              <div
                key={idx}
                className="border-card"
                style={{
                  padding: '1.5rem 1.75rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.25rem',
                }}
              >
                <div style={{ marginTop: '0.2rem' }}>
                  <RedStar size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '0.35rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
