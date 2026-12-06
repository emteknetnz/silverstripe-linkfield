import react from '/var/www/vendor/silverstripe/admin/node_modules/@vitejs/plugin-react/dist/index.js';

export default {
  plugins: [react()],
  build: {
    outDir: 'client/dist/esm',
    emptyOutDir: false,
    minify: false,
    lib: {
      entry: {
        LinkField: 'client/src/esm/LinkField.jsx',
        LinkSummary: 'client/src/esm/LinkSummary.jsx',
        EmailLinkSummary: 'client/src/esm/EmailLinkSummary.jsx',
      },
      formats: ['es'],
      fileName: (format, name) => `${name}.js`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'prop-types', 'react-router-dom', '@silverstripe/admin'],
    },
  },
};
