import React from 'react';
import { testimonialsData } from '../data/portfolioData';
import RedStar from './RedStar';

export default function Testimonials() {
  return (
    <section className="section" style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            <RedStar size={16} />
            <span>TESTIMONIALS</span>
          </div>
          <h2 className="section-title">Client Feedback</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            What founders, marketers, and creative directors say about working together.
          </p>
        </div>

        {/* 3 Testimonial Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {testimonialsData.map((item, idx) => (
            <div
              key={idx}
              className="border-card"
              style={{
                padding: '2.5rem 2rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-secondary)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '2rem',
                position: 'relative',
              }}
            >
              <div>
                <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--accent-red)', marginBottom: '1.25rem' }}>
                  {[...Array(5)].map((_, sIdx) => (
                    <RedStar key={sIdx} size={14} />
                  ))}
                </div>
                <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: '1.65', fontStyle: 'italic' }}>
                  "{item.quote}"
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '0.15rem' }}>
                  {item.author}
                </h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
