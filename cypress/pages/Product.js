import { de } from "@faker-js/faker";

class ProductPage {
    elements = {    
        searchInput: () => cy.get('#search_product'),
        searchButton: () => cy.get('#submit_search'),
        addToCartButton: () => cy.get('.productinfo > .btn'),
        continueShoppingButton: () => cy.get('.btn.btn-success.close-modal.btn-block'),
        viewProductButton: () => cy.get('.choose > .nav > li > a"]'),
        deleteProductButton: () => cy.get('.cart_quantity_delete > .fa'),

    }
    
    enterSearchProduct(product) {
        this.elements.searchInput().type(product);
    }   
    clickSearchButton() {  
        this.elements.searchButton().click();
    }  
    clickAddToCart() {
        this.elements.addToCartButton().click();
    }
    clickContinueShopping() {
        this.elements.continueShoppingButton().click();
    }
    clickViewProduct() {
        this.elements.viewProductButton().click();
    }
    clickdeleteProduct() {
        this.elements.deleteProductButton().click();
    }
}

export default new ProductPage();