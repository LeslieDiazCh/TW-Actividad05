package pe.edu.unmsm.estudiantes.config;

import java.util.List;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import pe.edu.unmsm.estudiantes.dto.EstudianteRequest;
import pe.edu.unmsm.estudiantes.model.Carrera;
import pe.edu.unmsm.estudiantes.repository.EstudianteRepository;
import pe.edu.unmsm.estudiantes.service.EstudianteService;

@Configuration
@ConditionalOnProperty(name = "app.datos-iniciales", havingValue = "true")
public class DatosIniciales {

    @Bean
    ApplicationRunner cargarEstudiantes(EstudianteRepository repositorio, EstudianteService servicio) {
        return argumentos -> {
            if (repositorio.count() > 0) {
                return;
            }
            List.of(
                    new EstudianteRequest("23200145", "Lucía Fernanda", "Quispe Mamani", "lucia.quispe@unmsm.edu.pe", Carrera.INGENIERIA_DE_SOFTWARE, 5),
                    new EstudianteRequest("22200378", "Diego Alonso", "Ramírez Torres", "diego.ramirez@unmsm.edu.pe", Carrera.INGENIERIA_DE_SISTEMAS, 7),
                    new EstudianteRequest("24200512", "Valeria", "Huamán Castillo", "valeria.huaman@unmsm.edu.pe", Carrera.CIENCIAS_DE_LA_COMPUTACION, 3),
                    new EstudianteRequest("21200089", "José Manuel", "Flores Vargas", "jose.flores@unmsm.edu.pe", Carrera.INGENIERIA_DE_SOFTWARE, 9),
                    new EstudianteRequest("25200034", "Camila", "Rojas Paredes", "camila.rojas@unmsm.edu.pe", Carrera.INGENIERIA_DE_SISTEMAS, 1),
                    new EstudianteRequest("23200267", "Andrés", "Chávez Gutiérrez", "andres.chavez@unmsm.edu.pe", Carrera.INGENIERIA_DE_SOFTWARE, 5)
            ).forEach(servicio::registrar);
        };
    }
}
