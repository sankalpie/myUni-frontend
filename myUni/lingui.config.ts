module.exports = {
  locales: ["en", "el"],
  catalogs: [
    {
      path: "src/locales/{locale}",
      include: ["src"], //includes all files in the src folder
    },
  ],
  format: "po",
};