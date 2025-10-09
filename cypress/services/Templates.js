class Templates {

    getTemplates(Idtemplate) {
        const envi = Cypress.env("ENV");
        const HOST = Cypress.env(`${envi}`).url_templates;
        const path = "/api/users/" + Idtemplate;  // Using users endpoint as an example

        const headers = {
            "content-type": "application/json"
        };
        
        cy.request({
                method: "GET",
                url: HOST + path,
                headers: headers,    
                failOnStatusCode: false,
            })
            .then((response) => {
                cy.log('Templates API Response:', response);
                return response;
            })
            .as("templatesResponse");
            
        return cy.get('@templatesResponse');
    }
}

export default Templates;