// gatsby-core-utils still calls the file-type 16 method when inferring extensions.
const { fileTypeFromFile } = require('file-type');

module.exports = { fromFile: fileTypeFromFile };
