import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import RedStar from './RedStar';

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const videoWorks = projectsData.filter((item) => item.type === 'video');
  const visualWorks = projectsData.filter((item) => item.type === 'image');

  const renderMediaCard = (item, idx, labelPrefix) => (
    <div
      key={item.id || idx}
      className="border-card"
      style={{
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid var(--border-color)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
      }}
    >
      {/* Media Player / Viewer Container */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          backgroundColor: '#000000',
          aspectRatio: '16 / 9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {item.type === 'video' ? (
          <video
            src={item.src}
            controls
            preload="metadata"
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              backgroundColor: '#000000',
            }}
          />
        ) : (
          <img
            src={item.src}
            alt={item.title || `Work ${idx + 1}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              backgroundColor: 'var(--bg-secondary)',
              display: 'block',
            }}
          />
        )}
      </div>

      {/* Card Footer Bar */}
      <div
        style={{
          padding: '1rem 1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid var(--border-color)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <RedStar size={14} />
          <span
            style={{
              fontSize: '0.85rem',
              fontWeight: '800',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
            }}
          >
            {labelPrefix} {idx + 1 < 10 ? '0' : ''}{idx + 1}
          </span>
        </div>

        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: '700',
            color: 'var(--accent-red)',
            backgroundColor: 'var(--accent-red-light)',
            padding: '0.25rem 0.6rem',
            borderRadius: 'var(--radius-sm)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
        >
          {item.type === 'video' ? 'AI VIDEO' : 'AI AD CREATIVE'}
        </span>
      </div>
    </div>
  );

  return (
    <section id="portfolio" className="section" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 3rem' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            <RedStar size={16} />
            <span>GALLERY SECTIONS</span>
          </div>
          <h2 className="section-title">Featured Works</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            A curated visual gallery of AI video creations, ad performance creatives, and brand assets.
          </p>

          {/* Interactive Filter Pills */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '2rem', flexWrap: 'wrap' }}>
            {[
              { label: 'ALL WORKS', value: 'all', count: projectsData.length },
              { label: 'AI VIDEOS', value: 'videos', count: videoWorks.length },
              { label: 'AI AD CREATIVES', value: 'creatives', count: visualWorks.length },
            ].map((tab) => {
              const isActive = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => setFilter(tab.value)}
                  style={{
                    padding: '0.55rem 1.25rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive ? 'var(--text-primary)' : 'var(--bg-secondary)',
                    color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                    border: isActive ? '1px solid var(--text-primary)' : '1px solid var(--border-color)',
                  }}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 1: AI VIDEO CREATIONS */}
        {(filter === 'all' || filter === 'videos') && (
          <div style={{ marginBottom: filter === 'all' ? '4.5rem' : '0' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.75rem',
                paddingBottom: '0.75rem',
                borderBottom: '2px solid var(--border-color)',
              }}
            >
              <RedStar size={18} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '900', letterSpacing: '-0.02em', margin: 0, textTransform: 'uppercase' }}>
                01. AI Video Creations
              </h3>
              <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', marginLeft: 'auto' }}>
                {videoWorks.length} VIDEOS
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2rem',
              }}
            >
              {videoWorks.map((item, idx) => renderMediaCard(item, idx, 'VIDEO'))}
            </div>
          </div>
        )}

        {/* SECTION 2: AI AD CREATIVES & VISUAL DESIGN */}
        {(filter === 'all' || filter === 'creatives') && (
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.75rem',
                paddingBottom: '0.75rem',
                borderBottom: '2px solid var(--border-color)',
              }}
            >
              <RedStar size={18} />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '900', letterSpacing: '-0.02em', margin: 0, textTransform: 'uppercase' }}>
                02. AI Ad Creatives & Visual Design
              </h3>
              <span style={{ fontSize: '0.8rem', fontWeight: '800', color: 'var(--text-muted)', marginLeft: 'auto' }}>
                {visualWorks.length} CREATIVES
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2rem',
              }}
            >
              {visualWorks.map((item, idx) => renderMediaCard(item, idx, 'AD'))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
