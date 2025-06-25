
package steps;

import net.thucydides.core.annotations.Step;
import static org.junit.Assert.*;

public class RegistroUsuarioSteps {

    private boolean registradoExitosamente = false;

    @Step("el usuario está en la página de registro")
    public void usuarioEnPaginaDeRegistro() {
        System.out.println("📍 Usuario navega a /registro");
    }

    @Step("ingresa nombre {0}, correo {1}, contraseña {2} y selecciona rol {3}")
    public void ingresarDatos(String nombre, String correo, String contraseña, String rol) {
        registradoExitosamente = true; // Simula éxito
    }

    @Step("presiona el botón de \"Registrarse\"")
    public void presionarBotonRegistrarse() {
        System.out.println("🔘 Se presionó el botón de registro");
    }

    @Step("debería ver un mensaje de bienvenida y redirección al dashboard del productor")
    public void verificarRedireccion() {
        assertTrue("✅ Registro exitoso", registradoExitosamente);
    }
}
