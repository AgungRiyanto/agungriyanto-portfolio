/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['cptueebuetnulgfgmamv.supabase.co'],
  },
  webpack: (config, { isServer }) => {
    // `ws` (used by @supabase/realtime-js) optionally requires these native
    // addons inside try/catch. Mark them as externals so webpack doesn't try
    // to bundle them and stops warning "Module not found".
    if (isServer) {
      config.externals = [
        ...(Array.isArray(config.externals) ? config.externals : [config.externals].filter(Boolean)),
        { 'utf-8-validate': 'commonjs utf-8-validate', bufferutil: 'commonjs bufferutil' },
      ]
    } else {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        'utf-8-validate': false,
        bufferutil: false,
      }
    }
    return config
  },
}

module.exports = nextConfig
