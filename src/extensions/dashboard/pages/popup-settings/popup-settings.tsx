import { useEffect, useState, type FC } from 'react';
import {
  Page,
  Card,
  FormField,
  Input,
  Button,
  ToggleSwitch,
  Box,
  Dropdown,
} from '@wix/design-system';
import { dashboard } from '@wix/dashboard';
import { embeddedScripts } from '@wix/app-management';
import '@wix/design-system/styles.global.css';
import withProviders from '../../withProviders';

interface PopupSettings {
  enabled: boolean;
  title: string;
  message: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  backgroundColor: string;
  textColor: string;
  buttonColor: string;
  buttonTextColor: string;
  popupWidth: string;
  borderRadius: string;
  showCloseButton: boolean;
}

const defaultSettings: PopupSettings = {
  enabled: false,
  title: 'Welcome!',
  message: 'Thank you for visiting our site.',
  primaryButtonText: 'Get Started',
  secondaryButtonText: 'Learn More',
  backgroundColor: '#ffffff',
  textColor: '#000000',
  buttonColor: '#0066cc',
  buttonTextColor: '#ffffff',
  popupWidth: '500px',
  borderRadius: '8px',
  showCloseButton: true,
};

const PopupSettingsPage: FC = () => {
  const [settings, setSettings] = useState<PopupSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const embeddedScript = await embeddedScripts.getEmbeddedScript();
        const params = embeddedScript.parameters || {};

        setSettings({
          enabled: params.enabled === 'true',
          title: params.title || defaultSettings.title,
          message: params.message || defaultSettings.message,
          primaryButtonText: params.primaryButtonText || defaultSettings.primaryButtonText,
          secondaryButtonText: params.secondaryButtonText || defaultSettings.secondaryButtonText,
          backgroundColor: params.backgroundColor || defaultSettings.backgroundColor,
          textColor: params.textColor || defaultSettings.textColor,
          buttonColor: params.buttonColor || defaultSettings.buttonColor,
          buttonTextColor: params.buttonTextColor || defaultSettings.buttonTextColor,
          popupWidth: params.popupWidth || defaultSettings.popupWidth,
          borderRadius: params.borderRadius || defaultSettings.borderRadius,
          showCloseButton: params.showCloseButton === 'true',
        });
      } catch (error) {
        console.error('Failed to load settings:', error);
        dashboard.showToast({ message: 'Failed to load settings', type: 'error' });
      } finally {
        setIsLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await embeddedScripts.embedScript({
        parameters: {
          enabled: String(settings.enabled),
          title: settings.title,
          message: settings.message,
          primaryButtonText: settings.primaryButtonText,
          secondaryButtonText: settings.secondaryButtonText,
          backgroundColor: settings.backgroundColor,
          textColor: settings.textColor,
          buttonColor: settings.buttonColor,
          buttonTextColor: settings.buttonTextColor,
          popupWidth: settings.popupWidth,
          borderRadius: settings.borderRadius,
          showCloseButton: String(settings.showCloseButton),
        },
      });
      dashboard.showToast({ message: 'Settings saved successfully!', type: 'success' });
    } catch (error) {
      console.error('Failed to save:', error);
      dashboard.showToast({ message: 'Failed to save settings', type: 'error' });
    } finally {
      setIsSaving(false);
    }
  };

  const widthOptions = [
    { id: '400px', value: '400px' },
    { id: '500px', value: '500px' },
    { id: '600px', value: '600px' },
    { id: '700px', value: '700px' },
    { id: '800px', value: '800px' },
  ];

  const borderRadiusOptions = [
    { id: '0px', value: '0px' },
    { id: '4px', value: '4px' },
    { id: '8px', value: '8px' },
    { id: '12px', value: '12px' },
    { id: '16px', value: '16px' },
    { id: '24px', value: '24px' },
  ];

  if (isLoading) {
    return (
      <Page>
        <Page.Header title="Popup Settings" />
        <Page.Content>
          <Card>Loading...</Card>
        </Page.Content>
      </Page>
    );
  }

  return (
    <Page>
      <Page.Header
        title="Popup Settings"
        subtitle="Configure your popup appearance and behavior"
        actionsBar={
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save'}
          </Button>
        }
      />
      <Page.Content>
        <Box direction="vertical" gap="SP6">
          <Card>
            <Card.Header title="Enable Popup" />
            <Card.Content>
              <FormField label="Enable popup on site">
                <ToggleSwitch
                  checked={settings.enabled}
                  onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })}
                />
              </FormField>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header title="Content" />
            <Card.Content>
              <Box direction="vertical" gap="SP4">
                <FormField label="Title" required>
                  <Input
                    value={settings.title}
                    onChange={(e) => setSettings({ ...settings, title: e.target.value })}
                    placeholder="Enter popup title"
                  />
                </FormField>

                <FormField label="Message" required>
                  <Input
                    value={settings.message}
                    onChange={(e) => setSettings({ ...settings, message: e.target.value })}
                    placeholder="Enter popup message"
                  />
                </FormField>
              </Box>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header title="Buttons" />
            <Card.Content>
              <Box direction="vertical" gap="SP4">
                <FormField label="Primary Button Text">
                  <Input
                    value={settings.primaryButtonText}
                    onChange={(e) =>
                      setSettings({ ...settings, primaryButtonText: e.target.value })
                    }
                    placeholder="e.g., Get Started"
                  />
                </FormField>

                <FormField label="Secondary Button Text">
                  <Input
                    value={settings.secondaryButtonText}
                    onChange={(e) =>
                      setSettings({ ...settings, secondaryButtonText: e.target.value })
                    }
                    placeholder="e.g., Learn More"
                  />
                </FormField>

                <FormField label="Show Close Button">
                  <ToggleSwitch
                    checked={settings.showCloseButton}
                    onChange={(e) =>
                      setSettings({ ...settings, showCloseButton: e.target.checked })
                    }
                  />
                </FormField>
              </Box>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header title="Colors" />
            <Card.Content>
              <Box direction="vertical" gap="SP4">
                <FormField label="Background Color">
                  <Input
                    type="color"
                    value={settings.backgroundColor}
                    onChange={(e) =>
                      setSettings({ ...settings, backgroundColor: e.target.value })
                    }
                  />
                </FormField>

                <FormField label="Text Color">
                  <Input
                    type="color"
                    value={settings.textColor}
                    onChange={(e) =>
                      setSettings({ ...settings, textColor: e.target.value })
                    }
                  />
                </FormField>

                <FormField label="Button Color">
                  <Input
                    type="color"
                    value={settings.buttonColor}
                    onChange={(e) =>
                      setSettings({ ...settings, buttonColor: e.target.value })
                    }
                  />
                </FormField>

                <FormField label="Button Text Color">
                  <Input
                    type="color"
                    value={settings.buttonTextColor}
                    onChange={(e) =>
                      setSettings({ ...settings, buttonTextColor: e.target.value })
                    }
                  />
                </FormField>
              </Box>
            </Card.Content>
          </Card>

          <Card>
            <Card.Header title="Design" />
            <Card.Content>
              <Box direction="vertical" gap="SP4">
                <FormField label="Popup Width">
                  <Dropdown
                    selectedId={settings.popupWidth}
                    onSelect={(option) =>
                      setSettings({ ...settings, popupWidth: option.value as string })
                    }
                    options={widthOptions}
                  />
                </FormField>

                <FormField label="Border Radius">
                  <Dropdown
                    selectedId={settings.borderRadius}
                    onSelect={(option) =>
                      setSettings({ ...settings, borderRadius: option.value as string })
                    }
                    options={borderRadiusOptions}
                  />
                </FormField>
              </Box>
            </Card.Content>
          </Card>
        </Box>
      </Page.Content>
    </Page>
  );
};

export default withProviders(PopupSettingsPage);
