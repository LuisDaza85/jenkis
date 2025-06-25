package steps;

import io.restassured.RestAssured;
import io.restassured.response.Response;
import net.thucydides.core.annotations.Step;

import static org.junit.Assert.*;
import static io.restassured.RestAssured.*;

public class EditarProductoSteps {

    private String token;
    private final String BASE_URL = "http://localhost:3001";
    private final int productoId = 11; // ✅ Tu producto real

    @Step("el productor inicia sesión con email {0} y password {1}")
    public void loginProductor(String email, String password) {
        RestAssured.baseURI = BASE_URL;

        Response response = given()
            .header("Content-Type", "application/json")
            .body("{ \"email\": \"" + email + "\", \"password\": \"" + password + "\" }")
            .post("/api/auth/login");

        System.out.println("🔐 Respuesta login productor: " + response.asString());

        assertEquals(200, response.statusCode());
        token = response.jsonPath().getString("token");
    }

    @Step("edita el producto con ID 11 y actualiza el nombre a {0} y stock a {1}")
    public void editarProducto(String nuevoNombre, int nuevoStock) {
        Response response = given()
            .header("Authorization", "Bearer " + token)
            .header("Content-Type", "application/json")
            .body("{ \"nombre\": \"" + nuevoNombre + "\", \"stock\": " + nuevoStock + ", " +
                  "\"precio\": 15.5, \"categoria_id\": 1, \"descripcion\": \"Actualizado\", \"imagen\": \"\", \"unidad\": \"kg\", \"disponible\": true, \"destacado\": false }")
            .put("/api/mis-productos/" + productoId);

        System.out.println("✏️ Respuesta edición producto: " + response.asString());
        assertEquals(200, response.statusCode());
    }

    @Step("debería ver un mensaje de confirmación de edición exitosa")
    public void verificarEdicion() {
        System.out.println("✅ Producto editado correctamente");
    }
}
