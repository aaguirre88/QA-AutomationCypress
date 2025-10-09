import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import Templates from "../../../services/Templates";

const templatesService = new Templates();

const envi = Cypress.env('ENV');
const Idtemplates = Cypress.env(`${envi}`).Idtemplate;

Given ("el usuario tiene acceso a la API de templates", function() {
  // No se requiere implementación ya que es un paso de contexto
});

When("el usuario solicita un templates", function() {
  const Idtemplate = Idtemplates;
  // Use should() to ensure we properly wait for the response
  templatesService.getTemplates(Idtemplate).should('exist');
});

Then("el sistema responde con un código de estado 200", function() {
  cy.get('@templatesResponse').then((response) => {
    cy.log('Response status:', response.status);
    expect(response.status).to.eq(200);
  });
});

Then("la respuesta tiene content-type application/json", function() {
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

