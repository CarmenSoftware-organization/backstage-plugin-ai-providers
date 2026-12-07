import { lazy } from 'react';
import { Sparkles } from 'lucide-react';
import type { BackstagePlugin } from '../types';

/**
 * AI Purchase Request Price Finder plugin — ถอด/ปิดได้ที่ /backstage/plugins · ปิดทีละฟีเจอร์ได้ที่ /backstage/features
 * Uninstall or turn off: /backstage/plugins. Per feature: /backstage/features.
 */
const plugin: BackstagePlugin = {
  id: 'ai_providers',
  name: 'AI Purchase Request Price Finder',
  version: '1.0.1',
  routes: [
    {
      path: '/purchase-request-ai-providers',
      component: lazy(() => import('./pages/AiProviderManagement')),
      requiredPermission: 'ai_provider.read',
      feature: 'ai_providers',
    },
  ],
  // บุ๊กมาร์กเดิม · legacy bookmark
  redirects: [{ from: '/ai-providers', to: '/purchase-request-ai-providers' }],
  nav: [
    { path: '/purchase-request-ai-providers', labelKey: 'nav.aiProvidersShort', icon: Sparkles, permission: 'ai_provider.read', groupKey: 'navGroup.ai', feature: 'ai_providers', order: 10 },
  ],
  features: [
    { key: 'ai_providers', labelKey: 'nav.aiProviders', groupKey: 'navGroup.ai', defaultState: 'active', order: 10 },
  ],
};

export default plugin;
