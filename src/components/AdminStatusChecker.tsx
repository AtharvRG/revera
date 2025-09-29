// src/components/AdminStatusChecker.tsx

import { useEffect } from 'react';
import { useWallet } from '@suiet/wallet-kit';
import { suiClient } from '../sui'; // We need our own client for this
import { useAdminStore } from '../state/adminStore';
import { ADMIN_CAP_ID } from '../config';

export function AdminStatusChecker() {
  const { account } = useWallet();
  const { setIsAdmin } = useAdminStore();

  useEffect(() => {
    // This effect runs whenever the user's account status changes
    const checkAdminStatus = async () => {
      if (!account) {
        // If there's no account, the user cannot be an admin
        setIsAdmin(false);
        return;
      }

      try {
        // Check all the objects owned by the connected wallet
        const objects = await suiClient.getOwnedObjects({
          owner: account.address,
          filter: { ObjectId: ADMIN_CAP_ID }, // Specifically look for the AdminCap ID
          limit: 1, // We only need to find one
        });

        // If the query returns any data, it means the user owns the AdminCap
        if (objects.data.length > 0) {
          console.log('Admin user detected!');
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } catch (error) {
        console.error('Failed to check admin status:', error);
        setIsAdmin(false);
      }
    };

    checkAdminStatus();
  }, [account, setIsAdmin]); // Re-run when the account changes

  // This component renders nothing to the UI. It's a silent, background worker.
  return null;
}