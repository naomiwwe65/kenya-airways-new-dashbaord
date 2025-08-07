// A minimal webpack loader that returns an empty CSS module.
// It makes Next.js treat the matched CSS import as a no-op.
module.exports = function emptyCssLoader() {
  // Return an empty JS module so webpack doesn't emit CSS or error
  return '';
};