import React from 'react';
import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useLocation } from '@docusaurus/router';

export default function Root({ children }) {
  const { siteConfig } = useDocusaurusContext();
  const publishableKey = siteConfig.customFields?.clerkPublishableKey;
  const location = useLocation();

  // Protect all routes starting with /docs
  const isProtectedPath = location.pathname.startsWith('/docs');

  if (!publishableKey) {
    console.warn("Clerk Publishable Key is missing in customFields!");
    return <>{children}</>;
  }

  return (
    <ClerkProvider publishableKey={publishableKey}>
      {isProtectedPath ? (
        <>
          <SignedIn>{children}</SignedIn>
          <SignedOut>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '80vh',
              padding: '2rem',
              backgroundColor: 'var(--ifm-background-color)',
              color: 'var(--ifm-font-color-base)'
            }}>
              <div style={{
                textAlign: 'center',
                maxWidth: '400px',
                padding: '2rem',
                borderRadius: '12px',
                border: '1px solid var(--ifm-color-emphasis-200)',
                background: 'var(--ifm-card-background-color)',
                boxShadow: '0 8px 16px rgba(0,0,0,0.05)'
              }}>
                <h2 style={{ marginBottom: '1rem', fontWeight: 700 }}>Access Restricted</h2>
                <p style={{ color: 'var(--ifm-color-emphasis-600)', marginBottom: '2rem', fontSize: '0.95rem' }}>
                  Please sign in with your GSUS credentials to view the documentation.
                </p>
                <RedirectToSignIn signInForceRedirectUrl={location.pathname} />
              </div>
            </div>
          </SignedOut>
        </>
      ) : (
        children
      )}
    </ClerkProvider>
  );
}
