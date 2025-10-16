const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");
const installLogsPrinter = require("cypress-terminal-report/src/installLogsPrinter");

async function setupNodeEvents(on, config) {
  // ✅ Inicializa el preprocesador de Cucumber
  await addCucumberPreprocessorPlugin(on, config);

  // ✅ Instala el printer de logs
  installLogsPrinter(on);

  // ✅ Usa ESBuild correctamente con la nueva sintaxis
  on(
    "file:preprocessor",
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    })
  );

  // ✅ Logs personalizados opcionales
  on("task", {
    log(message) {
      console.log(message);
      return null;
    },
  });

  // ✅ Tags opcionales
  config.env.tags = process.env.TAGS || config.env.tags || "";

  return config;
}

module.exports = defineConfig({
  env: {
    tags: "",
  },
  e2e: {
    setupNodeEvents,
    specPattern: "cypress/journeys/**/features/**/*.feature",
    chromeWebSecurity: false,
    viewportWidth: 1920,
    viewportHeight: 1080,
    watchForFileChanges: false,
  },
});
