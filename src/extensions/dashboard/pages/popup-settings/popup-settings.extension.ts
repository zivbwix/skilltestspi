import { extensions } from '@wix/astro/builders';

export default extensions.dashboardPage({
  id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  title: 'Popup Settings',
  routePath: 'popup-settings',
  component: './extensions/dashboard/pages/popup-settings/popup-settings.tsx',
});
