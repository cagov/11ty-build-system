const htmlmin = require('html-minifier-terser');

const minifyHTML = async (html, outputPath) => {
  let processedHTML = html;

  if (!outputPath || outputPath.endsWith('.html')) {
    processedHTML = await htmlmin.minify(processedHTML, {
      useShortDoctype: true,
      removeComments: true,
      collapseWhitespace: true,
    });
  }

  return processedHTML;
};

module.exports = {
  minifyHTML,
};
