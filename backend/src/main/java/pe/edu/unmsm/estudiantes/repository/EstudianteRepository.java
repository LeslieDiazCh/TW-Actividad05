package pe.edu.unmsm.estudiantes.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import pe.edu.unmsm.estudiantes.model.Estudiante;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {

    List<Estudiante> findAllByOrderByApellidosAscNombresAsc();

    @Query("""
            select e from Estudiante e
            where lower(concat(e.nombres, ' ', e.apellidos)) like lower(concat('%', :texto, '%'))
               or lower(concat(e.apellidos, ' ', e.nombres)) like lower(concat('%', :texto, '%'))
            order by e.apellidos, e.nombres
            """)
    List<Estudiante> buscarPorNombre(@Param("texto") String texto);

    boolean existsByCodigo(String codigo);

    boolean existsByCorreoIgnoreCase(String correo);

    boolean existsByCodigoAndIdNot(String codigo, Long id);

    boolean existsByCorreoIgnoreCaseAndIdNot(String correo, Long id);
}
