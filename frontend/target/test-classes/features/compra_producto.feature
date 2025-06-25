Feature: Compra de productos en NaturaPiscis

  # El escenario de añadir producto al carrito ha sido eliminado

  Scenario: Productor edita un producto existente correctamente
    Given el productor inicia sesión con email "ldaza1@gmail.com" y password "123456"
    When edita el producto con ID 11 y actualiza el nombre a "Carpa Dorada" y stock a 80
    Then debería ver un mensaje de confirmación de edición exitosa

  Scenario: Registrar nuevo productor exitosamente
    Given el usuario está en la página de registro
    When ingresa nombre "Carlos", correo "carlos@demo.com", contraseña "12345678" y selecciona rol "productor"
    And presiona el botón de "Registrarse"
    Then debería ver un mensaje de bienvenida y redirección al dashboard del productor
