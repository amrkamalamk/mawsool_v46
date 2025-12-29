
import { Region } from './types';

export const GENESYS_ORG_DEFAULT = 'horizonscope-cx2';
export const GENESYS_REGION_DEFAULT = Region.UAE;
export const MOS_THRESHOLD_DEFAULT = 4.5;
export const POLLING_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes
export const QUEUE_NAME_DEFAULT = 'Super Chicken';

// Embedded credentials for horizonscope-cx2
export const DEFAULT_CLIENT_ID = 'ce4488b2-0651-48a8-9725-f91fb219dcff'; 
export const DEFAULT_CLIENT_SECRET = 'JT5aQGA0Vr3N7cSr0TKgWli8Nk6DUKgZymF0kp0NICo';

export interface ProxyOption {
  id: string;
  name: string;
  url: string;
  description: string;
  type: 'public' | 'enterprise' | 'direct';
}

export const PROXY_OPTIONS: ProxyOption[] = [
  { 
    id: 'corsproxy-io',
    name: 'Standard Route', 
    url: 'https://corsproxy.io/?',
    description: 'Direct high-speed community route.',
    type: 'public'
  }
];

export const DEFAULT_PROXY = PROXY_OPTIONS[0].url;
