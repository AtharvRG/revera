// src/state/adminStore.ts

import { create } from 'zustand';

// Define the shape of our store's state
interface AdminState {
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
}

// Create the store
export const useAdminStore = create<AdminState>((set) => ({
  isAdmin: false, // By default, no one is an admin
  setIsAdmin: (isAdmin) => set({ isAdmin }), // A function to update the admin status
}));