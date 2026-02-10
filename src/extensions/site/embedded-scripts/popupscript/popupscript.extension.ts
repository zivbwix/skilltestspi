import { extensions } from '@wix/astro/builders';

export default extensions.embeddedScript({
  id: 'bcde4783-27d0-42a9-b382-c7329be63d30',
  name: 'Popup Script',
  placement: 'BODY_END',
  scriptType: 'FUNCTIONAL',
  source: './extensions/site/embedded-scripts/popupscript/popupscript.html',
});
