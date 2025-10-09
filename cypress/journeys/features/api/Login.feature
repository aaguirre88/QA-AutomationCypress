Feature: API - Login

  @API @Passed 
  Scenario: Login con credenciales válidas
    Given el usuario tiene acceso a la API de login
    When el usuario envia la solicitud de login con credenciales validas
    Then el sistema responde con un código de estado 200
    And el sistema devuelve un token de autenticacion
    And se guarda el token para futuras solicitudes

