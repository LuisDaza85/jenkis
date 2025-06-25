package steps;

import io.cucumber.java.en.*;
import net.thucydides.core.annotations.Steps;

public class RegistroUsuarioDefinitions {

    @Steps
    RegistroUsuarioSteps registro;

    @Given("el usuario está en la página de registro")
    public void usuarioEnPagina() {
        registro.usuarioEnPaginaDeRegistro();
    }

    @When("ingresa nombre {string}, correo {string}, contraseña {string} y selecciona rol {string}")
    public void ingresarDatos(String nombre, String correo, String contraseña, String rol) {
        registro.ingresarDatos(nombre, correo, contraseña, rol);
    }

    @When("presiona el botón de {string}")
    public void presionarBoton(String boton) {
        registro.presionarBotonRegistrarse();
    }

    @Then("debería ver un mensaje de bienvenida y redirección al dashboard del productor")
    public void verificarRedireccion() {
        registro.verificarRedireccion();
    }
}
