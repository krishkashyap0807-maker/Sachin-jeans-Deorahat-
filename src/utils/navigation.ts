import {
  buildNavigationHref,
  shouldUseHashRouting,
  type PageRoute,
} from './catalogueLogic';

const BASE_URL = import.meta.env.BASE_URL || '/';

export function isHashRoutingActive(): boolean {
  if (typeof window === 'undefined') {
    return shouldUseHashRouting(BASE_URL);
  }
  return shouldUseHashRouting(BASE_URL, window.location.hostname, window.location.protocol);
}

export function toAppHref(route: PageRoute): string {
  return buildNavigationHref(route, BASE_URL, isHashRoutingActive());
}
