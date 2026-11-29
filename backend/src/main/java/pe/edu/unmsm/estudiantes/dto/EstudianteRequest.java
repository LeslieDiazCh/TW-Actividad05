package pe.edu.unmsm.estudiantes.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import pe.edu.unmsm.estudiantes.model.Carrera;

public record EstudianteRequest(
        @NotBlank(message = "El código es obligatorio")
        @Pattern(regexp = "\\s*\\d{8}\\s*", message = "El código debe tener 8 dígitos")
        String codigo,

        @NotBlank(message = "Los nombres son obligatorios")
        @Size(max = 60, message = "Los nombres no pueden superar los 60 caracteres")
        @Pattern(regexp = "\\s*\\p{L}{2,}(?:[ '-]+\\p{L}+)*\\s*", message = "Los nombres solo pueden contener letras")
        String nombres,

        @NotBlank(message = "Los apellidos son obligatorios")
        @Size(max = 60, message = "Los apellidos no pueden superar los 60 caracteres")
        @Pattern(regexp = "\\s*\\p{L}{2,}(?:[ '-]+\\p{L}+)*\\s*", message = "Los apellidos solo pueden contener letras")
        String apellidos,

        @NotBlank(message = "El correo es obligatorio")
        @Size(max = 100, message = "El correo no puede superar los 100 caracteres")
        @Email(regexp = "\\s*[\\w.+-]+@(?i:unmsm\\.edu\\.pe)\\s*", message = "El correo debe ser institucional (@unmsm.edu.pe)")
        String correo,

        @NotNull(message = "La carrera es obligatoria")
        Carrera carrera,

        @NotNull(message = "El ciclo es obligatorio")
        @Min(value = 1, message = "El ciclo debe estar entre 1 y 10")
        @Max(value = 10, message = "El ciclo debe estar entre 1 y 10")
        Integer ciclo
) {
}
