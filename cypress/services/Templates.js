class Templates {
  getTemplates(Idtemplate) {
    const envi = Cypress.env("ENV");
    const envConfig = Cypress.env(envi);
    const HOST = envConfig.url_templates;
    const path = `/api/users/${Idtemplate}`;

    const headers = {
      "Accept": "application/json;",
      "x-api-key": "reqres-free-v1"
    };

    return cy
      .request({
        method: "GET",
        url: HOST + path,
        headers,
        failOnStatusCode: false,
      })
      .then((response) => {
        cy.log("Templates API Response:", response);
        cy.wrap(response).as("templatesResponse");
      });
  }
}

export default Templates;