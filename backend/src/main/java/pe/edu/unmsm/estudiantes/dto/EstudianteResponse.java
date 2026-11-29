package pe.edu.unmsm.estudiantes.dto;

import java.time.LocalDateTime;
import pe.edu.unmsm.estudiantes.model.Carrera;
import pe.edu.unmsm.estudiantes.model.Estudiante;

public record EstudianteResponse(
        Long id,
        String codigo,
        String nombres,
        String apellidos,
        String correo,
        Carrera carrera,
        Integer ciclo,
        LocalDateTime fechaRegistro,
        LocalDateTime fechaActualizacion
) {

    public static EstudianteResponse desde(Estudiante estudiante) {
        return new EstudianteResponse(
                estudiante.getId(),
                estudiante.getCodigo(),
                estudiante.getNombres(),
                estudiante.getApellidos(),
                estudiante.getCorreo(),
                estudiante.getCarrera(),
                estudiante.getCiclo(),
                estudiante.getFechaRegistro(),
                estudiante.getFechaActualizacion());
    }
}
