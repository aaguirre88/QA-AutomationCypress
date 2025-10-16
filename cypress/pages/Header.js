class HeaderPage {  
    elements = {    
        productButton: () => cy.get('a[href="/products"]', { timeout: 10000 }),
        cartButton: () => cy.get(('.shop-menu > .nav > :nth-child(3) > a'), { timeout: 10000 }),
    }
    
    clickProduct() {
        this.elements.productButton().click();
    }
    clickCart() {
        this.elements.cartButton().click();
    }
}

export default new HeaderPage();