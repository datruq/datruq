/** @type {import('next').NextConfig} */
const nextConfig = {
  // ... other config options ...
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': __dirname,
      '@components': __dirname + '/components',
      '@styles': __dirname + '/styles',
      '@utils': __dirname + '/utils',
      '@lib': __dirname + '/lib'
    }
    return config
  }
}

module.exports = nextConfig