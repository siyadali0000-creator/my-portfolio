import React from 'react';
import { toolsData } from '../data/portfolioData';
import RedStar from './RedStar';

export default function Tools() {
  return (
    <section className="section" style={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3.5rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            <RedStar size={16} />
            <span>TOOLCHAIN</span>
          </div>
          <h2 className="section-title">AI & Tech Stack</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Generative video, image creation, AI logic, and modern web development toolchains.
          </p>
        </div>

        {/* Premium Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {toolsData.map((tool, idx) => (
            <div
              key={idx}
              className="border-card"
              style={{
                padding: '1.25rem 1.5rem',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <h4 style={{ fontSize: '0.98rem', fontWeight: '800', marginBottom: '0.2rem', color: 'var(--text-primary)' }}>
                  {tool.name}
                </h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {tool.category}
                </span>
              </div>
              <RedStar size={14} style={{ opacity: 0.4 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
