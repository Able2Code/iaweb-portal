module.exports = function(eleventyConfig) {
  eleventyConfig.addPassthroughCopy({"src/assets":"assets"});
  eleventyConfig.addWatchTarget('./editorial/');
  eleventyConfig.addWatchTarget('./lib/');
  return {dir:{input:'src',output:'_site'},htmlTemplateEngine:false,markdownTemplateEngine:false};
};
