// Gatsby and rimraf use glob 7's callable export and error-first callbacks.
const modern = require('glob-modern');
const { callbackify } = require('node:util');

// Gatsby joins glob patterns with path.join(). On Windows those backslashes
// are separators, and glob 7 returned forward slashes without a //?/ prefix.
function optionsForPlatform(options) {
  return process.platform === 'win32' ? { windowsPathsNoEscape: true, ...options } : options;
}

function normalize(paths) {
  if (process.platform !== 'win32') {
    return paths;
  }
  return paths.map(file => (typeof file === 'string' ? file.replaceAll('\\', '/') : file));
}

const find = (pattern, options) => modern.glob(pattern, optionsForPlatform(options)).then(normalize);
const withCallback = callbackify(find);
function glob(pattern, options, callback) {
  if (typeof options === 'function') {
    return withCallback(pattern, undefined, options);
  }
  if (callback) {
    return withCallback(pattern, options, callback);
  }
  return find(pattern, options);
}

module.exports = Object.assign(glob, modern, {
  sync: (pattern, options) => normalize(modern.globSync(pattern, optionsForPlatform(options))),
});
