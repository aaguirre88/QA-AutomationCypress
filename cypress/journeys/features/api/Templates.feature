Feature: Templates API

@API @Templates
Scenario: Obtener templates
Given el usuario tiene acceso a la API de templates
When el usuario solicita un templates
Then el sistema responde con un código de estado 200
And la respuesta tiene content-type application/json
And la respuesta contiene un templates

