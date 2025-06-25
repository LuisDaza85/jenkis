
Feature: Registro de usuario en NaturaPiscis

  Scenario: Registrar nuevo productor exitosamente
    Given el usuario está en la página de registro
    When ingresa nombre "Carlos", correo "carlos@demo.com", contraseña "12345678" y selecciona rol "productor"
    And presiona el botón de "Registrarse"
    Then debería ver un mensaje de bienvenida y redirección al dashboard del productor
