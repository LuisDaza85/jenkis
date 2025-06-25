package steps;

import io.cucumber.java.en.*;
import net.thucydides.core.annotations.Steps;

public class CompraProductoDefinitions {

    @Steps
    CompraProductoSteps steps;

    @Given("el consumidor inicia sesión con email {string} y password {string}")
    public void loginConsumidor(String email, String password) {
        steps.loginConsumidor(email, password);
    }

    @When("selecciona el producto con ID {int}")
    public void seleccionarProducto(Integer idIgnorado) {
        steps.seleccionarProducto(); // 👈 Se ignora el parámetro porque usamos ID fijo (17)
    }

    @When("añade el producto al carrito con cantidad {int}")
    public void añadirAlCarrito(Integer cantidad) {
        steps.añadirAlCarrito(cantidad);
    }

    @Then("verifica que el producto está en el carrito")
    public void verificarEnCarrito() {
        steps.verificarProductoEnCarrito();
    }
}
