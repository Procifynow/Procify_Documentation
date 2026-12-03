import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import AccessNavItem from '@site/src/components/AccessNavItem';
import NewsBell from '@site/src/components/NewsBell';
import SettingsMenu from '@site/src/components/SettingsMenu';
import FeedbackButton from '@site/src/components/FeedbackButton';
import LegalMenu from '@site/src/components/LegalMenu';

// Registers custom navbar items (see docusaurus.config.js).
export default {
  ...ComponentTypes,
  'custom-accessLogout': AccessNavItem,
  'custom-newsBell': NewsBell,
  'custom-settings': SettingsMenu,
  'custom-feedback': FeedbackButton,
  'custom-legal': LegalMenu,
};
