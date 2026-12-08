import { lazy } from 'react';
import { Sparkles } from 'lucide-react';
import type { BackstagePlugin } from '@carmen/backstage-plugin-sdk';

/**
 * AI Purchase Request Price Finder plugin — ถอด/ปิดได้ที่ /backstage/plugins · ปิดทีละฟีเจอร์ได้ที่ /backstage/features
 * Uninstall or turn off: /backstage/plugins. Per feature: /backstage/features.
 */
const plugin: BackstagePlugin = {
  id: 'ai_purchase_request_price_finder',
  name: 'AI Purchase Request Price Finder',
  version: '2.0.1',
  routes: [
    {
      path: '/ai-purchase-request-price-finder',
      component: lazy(() => import('./pages/AiProviderManagement')),
      requiredPermission: 'ai_purchase_request_price_finder.read',
      feature: 'ai_purchase_request_price_finder',
    },
  ],
  // บุ๊กมาร์กเดิม · legacy bookmarks
  redirects: [
    { from: '/purchase-request-ai-providers', to: '/ai-purchase-request-price-finder' },
    { from: '/ai-providers', to: '/ai-purchase-request-price-finder' },
  ],
  nav: [
    { path: '/ai-purchase-request-price-finder', labelKey: 'nav.aiProvidersShort', icon: Sparkles, permission: 'ai_purchase_request_price_finder.read', groupKey: 'navGroup.ai', feature: 'ai_purchase_request_price_finder', order: 10 },
  ],
  features: [
    { key: 'ai_purchase_request_price_finder', labelKey: 'nav.aiProviders', groupKey: 'navGroup.ai', defaultState: 'active', order: 10 },
  ],
};

export default plugin;
