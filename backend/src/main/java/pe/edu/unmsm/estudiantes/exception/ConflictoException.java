package pe.edu.unmsm.estudiantes.exception;

import java.util.Map;

public class ConflictoException extends RuntimeException {

    private final transient Map<String, String> errores;

    public ConflictoException(String mensaje, Map<String, String> errores) {
        super(mensaje);
        this.errores = errores;
    }

    public Map<String, String> getErrores() {
        return errores;
    }
}
