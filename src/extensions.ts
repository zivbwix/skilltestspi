import { app } from '@wix/astro/builders';
import myPage from './extensions/dashboard/pages/my-page/my-page.extension.ts';
import popupSettings from './extensions/dashboard/pages/popup-settings/popup-settings.extension.ts';

import popupscript from './site/embedded-scripts/popupscript/popupscript.extension.ts';

import myAdditionalfees from './backend/service-plugins/ecom-additional-fees/my-additionalfees/extensions.ts';

export default app()
  .use(myPage)
  .use(popupSettings)
  .use(popupscript).use(myAdditionalfees);
