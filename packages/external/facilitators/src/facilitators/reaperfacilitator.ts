import { Network } from '../types';
import { USDC_BASE_TOKEN } from '../constants';
import type { Facilitator, FacilitatorConfig } from '../types';

export const reaperfacilitator: FacilitatorConfig = {
  url: 'https://reaper-facilitator-production.up.railway.app',
};

export const reaperfacilitatorDiscovery: FacilitatorConfig = {
  url: 'https://reaper-facilitator-production.up.railway.app',
};

export const reaperfacilitatorFacilitator = {
  id: 'reaperfacilitator',
  metadata: {
    name: 'ReaperFacilitator',
    image: 'https://x402scan.com/reaperfacilitator.png',
    docsUrl: 'https://reaper-facilitator-production.up.railway.app',
    color: '#111827',
  },
  config: reaperfacilitator,
  discoveryConfig: reaperfacilitatorDiscovery,
  addresses: {
    [Network.BASE]: [
      {
        address: '0x3e6b8cb8414bd5a2119e3cb9fada81dbae513d4a',
        tokens: [USDC_BASE_TOKEN],
        dateOfFirstTransaction: new Date('2026-11-27'),
      },
    ],
  },
} as const satisfies Facilitator;
