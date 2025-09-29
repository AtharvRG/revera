// src/sui.ts (Diagnostic Version)
import { getFullnodeUrl, SuiClient } from '@mysten/sui.js/client';

const rpcUrl = getFullnodeUrl('devnet');
export const suiClient = new SuiClient({ url: rpcUrl });

// THIS IS THE MOST IMPORTANT LINE OF CODE WE HAVE WRITTEN.
// IT WILL TELL US EXACTLY WHAT IS WRONG.
console.log("Inspecting the created suiClient object:", suiClient);