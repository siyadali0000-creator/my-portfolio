import React from 'react';
import { processSteps } from '../data/portfolioData';
import RedStar from './RedStar';

export default function Process() {
  return (
    <section id="process" className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 4rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            <RedStar size={16} />
            <span>HOW I WORK</span>
          </div>
          <h2 className="section-title">Workflow Process</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A simple, 4-step execution framework designed for speed, clarity, and precision.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
            position: 'relative',
          }}
        >
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className="border-card"
              style={{
                padding: '2.5rem 1.75rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: '#FFFFFF',
                position: 'relative',
              }}
            >
              {/* Step Number Tag */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.8rem',
                  fontWeight: '800',
                  color: 'var(--accent-red)',
                  letterSpacing: '0.12em',
                  marginBottom: '1.25rem',
                  backgroundColor: 'var(--accent-red-light)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <span>STEP {step.number}</span>
              </div>

              {/* Step Title */}
              <h3 style={{ fontSize: '1.3rem', fontWeight: '900', marginBottom: '0.75rem' }}>
                {step.title}
              </h3>

              {/* Step Description */}
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {step.description}
              </p>

              {/* Red Star Accent */}
              <div style={{ position: 'absolute', bottom: '1.25rem', right: '1.25rem', opacity: 0.25 }}>
                <RedStar size={18} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
