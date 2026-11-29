package pe.edu.unmsm.estudiantes.service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.edu.unmsm.estudiantes.dto.EstudianteRequest;
import pe.edu.unmsm.estudiantes.dto.EstudianteResponse;
import pe.edu.unmsm.estudiantes.exception.ConflictoException;
import pe.edu.unmsm.estudiantes.exception.RecursoNoEncontradoException;
import pe.edu.unmsm.estudiantes.model.Estudiante;
import pe.edu.unmsm.estudiantes.repository.EstudianteRepository;

@Service
public class EstudianteService {

    private final EstudianteRepository repositorio;

    public EstudianteService(EstudianteRepository repositorio) {
        this.repositorio = repositorio;
    }

    @Transactional(readOnly = true)
    public List<EstudianteResponse> listar(String nombre) {
        String texto = nombre == null ? "" : normalizarEspacios(nombre);
        List<Estudiante> estudiantes = texto.isEmpty()
                ? repositorio.findAllByOrderByApellidosAscNombresAsc()
                : repositorio.buscarPorNombre(texto);
        return estudiantes.stream().map(EstudianteResponse::desde).toList();
    }

    @Transactional(readOnly = true)
    public EstudianteResponse obtener(Long id) {
        return EstudianteResponse.desde(buscar(id));
    }

    @Transactional
    public EstudianteResponse registrar(EstudianteRequest solicitud) {
        EstudianteRequest datos = normalizar(solicitud);
        validarDuplicados(datos, null);
        Estudiante estudiante = new Estudiante();
        aplicar(estudiante, datos);
        return EstudianteResponse.desde(repositorio.save(estudiante));
    }

    @Transactional
    public EstudianteResponse actualizar(Long id, EstudianteRequest solicitud) {
        Estudiante estudiante = buscar(id);
        EstudianteRequest datos = normalizar(solicitud);
        validarDuplicados(datos, id);
        aplicar(estudiante, datos);
        return EstudianteResponse.desde(repositorio.saveAndFlush(estudiante));
    }

    @Transactional
    public void eliminar(Long id) {
        repositorio.delete(buscar(id));
    }

    private Estudiante buscar(Long id) {
        return repositorio.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("No existe un estudiante con el identificador " + id));
    }

    private static EstudianteRequest normalizar(EstudianteRequest solicitud) {
        return new EstudianteRequest(
                solicitud.codigo().trim(),
                normalizarEspacios(solicitud.nombres()),
                normalizarEspacios(solicitud.apellidos()),
                solicitud.correo().trim().toLowerCase(Locale.ROOT),
                solicitud.carrera(),
                solicitud.ciclo());
    }

    private static void aplicar(Estudiante estudiante, EstudianteRequest datos) {
        estudiante.setCodigo(datos.codigo());
        estudiante.setNombres(datos.nombres());
        estudiante.setApellidos(datos.apellidos());
        estudiante.setCorreo(datos.correo());
        estudiante.setCarrera(datos.carrera());
        estudiante.setCiclo(datos.ciclo());
    }

    private void validarDuplicados(EstudianteRequest datos, Long id) {
        Map<String, String> errores = new LinkedHashMap<>();
        boolean codigoRepetido = id == null
                ? repositorio.existsByCodigo(datos.codigo())
                : repositorio.existsByCodigoAndIdNot(datos.codigo(), id);
        boolean correoRepetido = id == null
                ? repositorio.existsByCorreoIgnoreCase(datos.correo())
                : repositorio.existsByCorreoIgnoreCaseAndIdNot(datos.correo(), id);
        if (codigoRepetido) {
            errores.put("codigo", "Ya existe un estudiante con este código");
        }
        if (correoRepetido) {
            errores.put("correo", "Ya existe un estudiante con este correo");
        }
        if (!errores.isEmpty()) {
            throw new ConflictoException("El estudiante ya se encuentra registrado", errores);
        }
    }

    private static String normalizarEspacios(String texto) {
        return texto.trim().replaceAll("\\s+", " ");
    }
}
