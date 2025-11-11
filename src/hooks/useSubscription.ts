import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';

type SubscriptionTier = 'Free' | 'Basic' | 'Premium';

export function useSubscription() {
  const { address } = useAccount();
  const [tier, setTier] = useState<SubscriptionTier>('Free');

  useEffect(() => {
    if (address) {
      const stored = localStorage.getItem(`subscription_${address}`);
      if (stored) {
        setTier(stored as SubscriptionTier);
      }
    }
  }, [address]);

  const upgradeTier = (newTier: SubscriptionTier) => {
    if (address) {
      localStorage.setItem(`subscription_${address}`, newTier);
      setTier(newTier);
    }
  };

  return { tier, upgradeTier };
}