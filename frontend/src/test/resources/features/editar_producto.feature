Feature: Edición de producto en NaturaPiscis

  Scenario: Productor edita un producto existente correctamente
    Given el productor inicia sesión con email "ldaza1@gmail.com" y password "123456"
    When edita el producto con ID 11 y actualiza el nombre a "Carpa Dorada" y stock a 80
    Then debería ver un mensaje de confirmación de edición exitosa
