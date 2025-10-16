import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Templates from "../../../services/Templates";
import DataGenerator from "../../../support/DataGenerator";

const templatesService = new Templates();

const envi = Cypress.env('ENV');
const Idtemplates = Cypress.env(`${envi}`).Idtemplate;
const IdFailtemplates = Cypress.env(`${envi}`).IdFailedtemplates;

Given ("el usuario tiene acceso a la API de templates", function() {
});

When("el usuario solicita un templates con ID existente", function() {
  const Idtemplate = Idtemplates;
  templatesService.getTemplates(Idtemplate);
});

Then("el sistema responde con un codigo 200 de estado", function() {
  cy.get('@templatesResponse').then((response) => {
    cy.log('Response status:', response.status);
    expect(response.status).to.eq(200);
  });
});

Then("la respuesta tiene estructura 'json'", function() {
  cy.get('@templatesResponse').then((response) => {
    cy.log('Content-Type:', response.headers['content-type']);
    expect(response.headers['content-type']).to.include('application/json');
  });
});

Then("la respuesta contiene un templates", function() {
  cy.get('@templatesResponse').then((response) => {
    cy.log('Response body:', response.body);
    expect(response.body.data).to.exist;
    expect(response.body.data).to.have.property('id');
    expect(response.body.data).to.have.property('email');
    expect(response.body.data).to.have.property('first_name');
    expect(response.body.data).to.have.property('last_name');
    expect(response.body.data).to.have.property('avatar');
  });
});

When("el usuario solicita un templates con ID no existente", function() {
  const IdFailedtemplate = IdFailtemplates;
  templatesService.getTemplates(IdFailedtemplate);
});

Then("el sistema responde con un codigo 404 de estado", function() {
  cy.get('@templatesResponse').then((response) => {
    cy.log('Response status:', response.status);
    expect(response.status).to.eq(404);
  });
});

Then("la respuesta contiene un mensaje de error", function() {
  cy.get('@templatesResponse').then((response) => {
    cy.log('Response body:', JSON.stringify(response.body));
     console.log('Response body:', response.body); 
    expect(response.statusText).to.eq('Not Found');
  });
});


When("el usuario solicita un templates con ID existente random", function() {
  const randomId = DataGenerator.getRandomNumber(2, 5);
  templatesService.getTemplates(randomId);
});

When("el usuario solicita un templates con ID inexistente random", function() {
  const randomId = DataGenerator.getRandomNumber(50, 100);
  templatesService.getTemplates(randomId);
});