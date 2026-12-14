// Gatsby 5's query-string 6 calls require('decode-uri-component') directly.
// The patched decoder is ESM. Node 22 can require it through this adapter.
module.exports = require('decode-uri-component').default;
