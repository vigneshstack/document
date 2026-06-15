import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHero() {
  return (
    <div className={styles.heroContainer}>
      <div className={styles.heroGradient} />
      <div className="container text--center">
        <div className={styles.badge}>GSUS Platform</div>
        <Heading as="h1" className={styles.title}>
          GSUS Documentation
        </Heading>
        <p className={styles.subtitle}>
          Centralized repository for system discovery, technical implementation, and operational support.
        </p>
        <div className={styles.ctaButtons}>
          <Link
            className="button button--primary button--lg"
            to="/docs/discovery/">
            Get Started &rarr;
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            href="https://github.com/vigneshstack/document.git">
            GitHub Repo
          </Link>
        </div>
      </div>
    </div>
  );
}

function PhaseGrid() {
  const phases = [
    {
      title: 'Discovery Phase',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
      ),
      description: 'Analyze client requirements, establish methodology, document business workflows, and create functional specifications.',
      link: '/docs/discovery/',
      items: [
        'Methodology & PM Standards',
        'Pre-Sales Documentation',
        'Business Requirements (BRD)',
        'Gap Analysis & FSD/TSD'
      ]
    },
    {
      title: 'Implementation Phase',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
      ),
      description: 'Access custom module development guidelines, QA/testing plans, integrations, CI/CD DevOps setups, and UAT templates.',
      link: '/docs/implementation/',
      items: [
        'Development & Coding Standards',
        'Testing Protocols & QA',
        'UAT & User Manuals',
        'Go-Live Planning & Modules'
      ]
    },
    {
      title: 'Support Phase',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
      ),
      description: 'Operational guidelines for post-go-live hypercare, runbooks, operations troubleshooting, and system FAQs.',
      link: '/docs/support/',
      items: [
        'Hypercare Transition',
        'System FAQs',
        'Troubleshooting Guides',
        'Operations Runbooks'
      ]
    }
  ];

  return (
    <section className={styles.gridSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Documentation Pillars
        </Heading>
        <div className="row">
          {phases.map((phase, idx) => (
            <div key={idx} className="col col--4 margin-bottom--lg">
              <div className={styles.phaseCard}>
                <div className={styles.cardHeader}>
                  <div className={styles.iconWrapper}>{phase.icon}</div>
                  <Heading as="h3">{phase.title}</Heading>
                </div>
                <p className={styles.cardDescription}>{phase.description}</p>
                <ul className={styles.cardList}>
                  {phase.items.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
                <Link className={styles.cardLink} to={phase.link}>
                  Explore Docs &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Centralized GSUS documentation portal for discovery, implementation, and support.">
      <HomepageHero />
      <main>
        <PhaseGrid />
      </main>
    </Layout>
  );
}
