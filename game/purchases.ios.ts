import Purchases from 'react-native-purchases';
import { useRun } from './state';

/** Last Login's own entitlement. Case Club is not consulted. */
export async function setupLastLoginPurchases(apiKey: string | undefined): Promise<void> {
  if (!apiKey) return;
  try {
    Purchases.configure({ apiKey });
    const info = await Purchases.getCustomerInfo();
    if (info.entitlements.active.last_login_full) useRun.getState().unlockGame();
  } catch {
    // The key or the product is not in the build yet. The game still runs.
  }
}
