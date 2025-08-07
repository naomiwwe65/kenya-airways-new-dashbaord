/**
 * Next.js configuration to ignore global CSS imported by @mui/x-data-grid ESM bundle.
 * This prevents the "Global CSS cannot be imported from within node_modules" error.
 */
const path = require('path');

const nextConfig = {
  webpack: (config) => {
    // Ignore the ESM CSS entry from @mui/x-data-grid
    // The package imports 'esm/index.css' via 'esm/DataGrid/index.js'
    config.module.rules.push({
      test: /@mui[\\/]x-data-grid[\\/]esm[\\/]index\.css$/,
      use: [
        {
          loader: path.resolve(__dirname, 'node_modules', 'null-loader'),
        },
      ],
    });

    // Fallback if null-loader is not present in node_modules: use a virtual empty loader
    // This inline loader returns empty CSS to satisfy the import without emitting styles.
    config.module.rules.push({
      test: /@mui[\\/]x-data-grid[\\/]esm[\\/]index\.css$/,
      type: 'javascript/auto',
      use: [
        {
          loader: path.resolve(__dirname, 'loaders', 'empty-css-loader.js'),
        },
      ],
    });

    return config;
  },
};

module.exports = nextConfig;