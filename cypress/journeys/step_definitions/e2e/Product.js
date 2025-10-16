import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import HeaderPage from '../../../pages/Header';
import ProductPage from "../../../pages/Product.js";

const envi = Cypress.env('ENV');
const url = Cypress.env(`${envi}`).url_automationexercise;

Given("el usuario abre la web de automation exercise", function () {
   cy.visit(`${url}`)
});

When("el usuario hace clic en el boton products", function () {
    HeaderPage.clickProduct();
});

When("el usuario realiza la busqueda del producto {string}", function (productName) {
    ProductPage.enterSearchProduct(productName);
    ProductPage.clickSearchButton();
});

When("el usuario hace clic en en el boton view product", function () {
    cy.get('.product-image-wrapper').first().click();
});

When("el usuario hace clic en Add to cart", function () {
    ProductPage.clickAddToCart();
});

When('el sistema muestra el mensaje {string}', function (message) {
    cy.get('.modal-title').should('have.text', message);
});

When('el usuario hace clic en el boton Continue Shopping', function () {
    ProductPage.clickContinueShopping();
});

When('el usuario ve los productos del carrito', function () {
    HeaderPage.clickCart();
});

Then('el sistema muestra el producto en el carrito de compras {string}', function (productName) {
    cy.get('h4 > a').should('have.text', productName);
}); 

Then('el usuario elimina el producto del carrito de compras', function () {
    ProductPage.clickdeleteProduct();
});
