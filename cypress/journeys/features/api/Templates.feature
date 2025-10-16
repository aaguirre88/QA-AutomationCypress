Feature: Templates API

@API @Templates
Scenario: Obtener templates con ID existente
Given el usuario tiene acceso a la API de templates
When el usuario solicita un templates con ID existente
Then el sistema responde con un codigo 200 de estado
And la respuesta tiene estructura 'json'
And la respuesta contiene un templates

@API @Templates
Scenario: Obtener templates con ID inexistente
Given el usuario tiene acceso a la API de templates
When el usuario solicita un templates con ID no existente
Then el sistema responde con un codigo 404 de estado
And la respuesta tiene estructura 'json'
And la respuesta contiene un mensaje de error

@API @Templates @Random
Scenario: Obtener templates con ID random
Given el usuario tiene acceso a la API de templates
When el usuario solicita un templates con ID existente random
Then el sistema responde con un codigo 200 de estado
And la respuesta tiene estructura 'json'
And la respuesta contiene un templates

@API @Templates @Random
Scenario: Obtener templates con ID random
Given el usuario tiene acceso a la API de templates
When el usuario solicita un templates con ID inexistente random
Then el sistema responde con un codigo 404 de estado
And la respuesta tiene estructura 'json'
And la respuesta contiene un mensaje de error