import React from 'react';
import { WixDesignSystemProvider } from '@wix/design-system';
import { i18n } from '@wix/essentials';

export default function withProviders<P extends {} = {}>(Component: React.FC<P>) {
  return function DashboardProviders(props: P) {
    const locale = i18n.getLocale();
    return (
      <WixDesignSystemProvider locale={locale} features={{ newColorsBranding: true }}>
        <Component {...props} />
      </WixDesignSystemProvider>
    );
  };
}

// Also export as named export for backwards compatibility
export { withProviders };
