Feature: Agregar productos al carrito de compras


@Frontend @Cart
Scenario: Agregar productos al carrito de compras
    Given el usuario abre la web de automation exercise
    When el usuario hace clic en el boton products
    And el usuario realiza la busqueda del producto "Fancy Green Top"
    And el usuario hace clic en en el boton view product
    And el usuario hace clic en Add to cart
    And el sistema muestra el mensaje "Added!"
    And el usuario hace clic en el boton Continue Shopping
    And el usuario ve los productos del carrito
    Then el sistema muestra el producto en el carrito de compras "Fancy Green Top"

@Frontend @Cart
Scenario: Agregar productos al carrito de compras y eliminarlo
    Given el usuario abre la web de automation exercise
    When el usuario hace clic en el boton products
    And el usuario realiza la busqueda del producto "Fancy Green Top"
    And el usuario hace clic en en el boton view product
    And el usuario hace clic en Add to cart
    And el sistema muestra el mensaje "Added!"
    And el usuario hace clic en el boton Continue Shopping
    And el usuario ve los productos del carrito
    Then el sistema muestra el producto en el carrito de compras "Fancy Green Top"
    And el usuario elimina el producto del carrito de compras