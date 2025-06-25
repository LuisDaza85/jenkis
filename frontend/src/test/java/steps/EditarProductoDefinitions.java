package steps;

import io.cucumber.java.en.*;
import net.thucydides.core.annotations.Steps;

public class EditarProductoDefinitions {

    @Steps
    EditarProductoSteps steps;

    @Given("el productor inicia sesión con email {string} y password {string}")
    public void login(String email, String password) {
        steps.loginProductor(email, password);
    }

    @When("edita el producto con ID 11 y actualiza el nombre a {string} y stock a {int}")
    public void editar(String nombre, Integer stock) {
        steps.editarProducto(nombre, stock);
    }

    @Then("debería ver un mensaje de confirmación de edición exitosa")
    public void verificar() {
        steps.verificarEdicion();
    }
}
