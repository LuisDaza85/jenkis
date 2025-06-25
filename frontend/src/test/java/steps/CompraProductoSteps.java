package steps;

import io.restassured.RestAssured;
import io.restassured.response.Response;
import net.thucydides.core.annotations.Step;

import static org.junit.Assert.*;
import static io.restassured.RestAssured.*;

public class CompraProductoSteps {

    private String token;
    private final int productoId = 17; // ✅ Producto real que ya existe
    private int cantidad = 1;
    private final String BASE_URL = "http://localhost:3001";

    @Step("el consumidor inicia sesión con email {0} y password {1}")
    public void loginConsumidor(String email, String password) {
        RestAssured.baseURI = BASE_URL;

        // 👇 Registro previo para asegurar existencia del usuario
        Response registro = given()
                .header("Content-Type", "application/json")
                .body("{ \"nombre\": \"Consumidor Demo\", \"correo\": \"" + email + "\", \"password\": \"" + password + "\", \"rol\": \"consumidor\" }")
                .post("/api/auth/registro");

        System.out.println("📝 Respuesta registro: " + registro.asString());

        // Luego hace login
        Response response = given()
                .header("Content-Type", "application/json")
                .body("{ \"email\": \"" + email + "\", \"password\": \"" + password + "\" }")
                .post("/api/auth/login");

        System.out.println("🔐 Respuesta login: " + response.asString());

        assertEquals(200, response.statusCode());
        token = response.jsonPath().getString("token");
        assertNotNull("✅ Token recibido", token);
    }

    @Step("selecciona el producto con ID fijo 17")
    public void seleccionarProducto() {
        System.out.println("📦 Producto seleccionado con ID: " + productoId);
    }

    @Step("añade el producto al carrito con cantidad {0}")
    public void añadirAlCarrito(int cantidad) {
        this.cantidad = cantidad;
        Response response = given()
                .header("Authorization", "Bearer " + token)
                .header("Content-Type", "application/json")
                .body("{ \"producto_id\": " + productoId + ", \"cantidad\": " + cantidad + " }")
                .post("/api/carrito/agregar");

        System.out.println("🛒 Respuesta carrito/agregar: " + response.asString());

        assertEquals(200, response.statusCode());
    }

    @Step("verifica que el producto está en el carrito")
    public void verificarProductoEnCarrito() {
        Response response = given()
                .header("Authorization", "Bearer " + token)
                .get("/api/carrito");

        System.out.println("🧾 Respuesta carrito: " + response.asString());

        assertEquals(200, response.statusCode());
        boolean encontrado = response.jsonPath().getList("items.producto_id").contains(productoId);
        assertTrue("✅ Producto está en el carrito", encontrado);
    }
}
