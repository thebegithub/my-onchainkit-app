import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  webpack: (config) => {
    // Memaksa webpack mengabaikan library React Native yang dicari MetaMask
    config.resolve.alias = {
      ...config.resolve.alias,
      '@react-native-async-storage/async-storage': false,
    };
    return config;
  },
  // Abaikan error typescript saat build (opsional, biar tidak terlalu ketat)
  typescript: {
    ignoreBuildErrors: true,
  },
  // Abaikan error eslint saat build (opsional)
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;