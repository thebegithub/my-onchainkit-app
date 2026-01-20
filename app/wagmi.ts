import { http, createConfig } from 'wagmi';
import { base, baseSepolia } from 'wagmi/chains';
import { coinbaseWallet } from 'wagmi/connectors';

export const config = createConfig({
  chains: [baseSepolia],
  connectors: [
    coinbaseWallet({
      appName: 'My Base Mini App',
    }),
  ],
  transports: {
    [baseSepolia.id]: http(),
  },
  ssr: true,
});