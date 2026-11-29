package pe.edu.unmsm.estudiantes;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import pe.edu.unmsm.estudiantes.repository.EstudianteRepository;

@SpringBootTest
@AutoConfigureMockMvc
class EstudianteControllerTest {

    private static final String URL = "/api/estudiantes";

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper mapper;

    @Autowired
    private EstudianteRepository repositorio;

    @BeforeEach
    void limpiar() {
        repositorio.deleteAll();
    }

    private String json(String codigo, String nombres, String apellidos, String correo, String carrera, Object ciclo) throws Exception {
        var cuerpo = mapper.createObjectNode();
        cuerpo.put("codigo", codigo);
        cuerpo.put("nombres", nombres);
        cuerpo.put("apellidos", apellidos);
        cuerpo.put("correo", correo);
        cuerpo.put("carrera", carrera);
        cuerpo.putPOJO("ciclo", ciclo);
        return mapper.writeValueAsString(cuerpo);
    }

    private long registrar(String codigo, String nombres, String apellidos, String correo) throws Exception {
        String respuesta = mvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON)
                        .content(json(codigo, nombres, apellidos, correo, "INGENIERIA_DE_SOFTWARE", 5)))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        JsonNode nodo = mapper.readTree(respuesta);
        return nodo.get("id").asLong();
    }

    @Test
    void registraUnEstudianteYNormalizaSusDatos() throws Exception {
        mvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON)
                        .content(json(" 23200145 ", "  Lucía   Fernanda ", "Quispe  Mamani", "Lucia.Quispe@UNMSM.edu.pe", "INGENIERIA_DE_SOFTWARE", 5)))
                .andExpect(status().isCreated())
                .andExpect(header().string("Location", org.hamcrest.Matchers.startsWith("/api/estudiantes/")))
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.codigo").value("23200145"))
                .andExpect(jsonPath("$.nombres").value("Lucía Fernanda"))
                .andExpect(jsonPath("$.apellidos").value("Quispe Mamani"))
                .andExpect(jsonPath("$.correo").value("lucia.quispe@unmsm.edu.pe"))
                .andExpect(jsonPath("$.fechaRegistro").exists());
    }

    @Test
    void listaLosEstudiantesOrdenadosPorApellido() throws Exception {
        registrar("23200145", "Lucía", "Quispe Mamani", "lucia@unmsm.edu.pe");
        registrar("22200378", "Diego", "Flores Torres", "diego@unmsm.edu.pe");

        mvc.perform(get(URL))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].apellidos").value("Flores Torres"))
                .andExpect(jsonPath("$[1].apellidos").value("Quispe Mamani"));
    }

    @Test
    void buscaEstudiantesPorNombreSinDistinguirMayusculas() throws Exception {
        registrar("23200145", "Lucía", "Quispe Mamani", "lucia@unmsm.edu.pe");
        registrar("22200378", "Diego", "Flores Torres", "diego@unmsm.edu.pe");

        mvc.perform(get(URL).param("nombre", "LUCÍA QUIS"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].codigo").value("23200145"));
    }

    @Test
    void obtieneUnEstudiantePorSuIdentificador() throws Exception {
        long id = registrar("23200145", "Lucía", "Quispe Mamani", "lucia@unmsm.edu.pe");

        mvc.perform(get(URL + "/" + id))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.correo").value("lucia@unmsm.edu.pe"));
    }

    @Test
    void rechazaDatosInvalidosConElDetalleDeCadaCampo() throws Exception {
        mvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON)
                        .content(json("123", "L", "Quispe 3", "lucia@gmail.com", "INGENIERIA_DE_SOFTWARE", 12)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensaje").value("Revise los datos ingresados"))
                .andExpect(jsonPath("$.errores.codigo").value("El código debe tener 8 dígitos"))
                .andExpect(jsonPath("$.errores.nombres").value("Los nombres solo pueden contener letras"))
                .andExpect(jsonPath("$.errores.apellidos").value("Los apellidos solo pueden contener letras"))
                .andExpect(jsonPath("$.errores.correo").value("El correo debe ser institucional (@unmsm.edu.pe)"))
                .andExpect(jsonPath("$.errores.ciclo").value("El ciclo debe estar entre 1 y 10"));
    }

    @Test
    void rechazaCamposObligatoriosVacios() throws Exception {
        mvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errores.codigo").value("El código es obligatorio"))
                .andExpect(jsonPath("$.errores.carrera").value("La carrera es obligatoria"))
                .andExpect(jsonPath("$.errores.ciclo").value("El ciclo es obligatorio"));
    }

    @Test
    void rechazaUnaCarreraInexistente() throws Exception {
        mvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON)
                        .content(json("23200145", "Lucía", "Quispe", "lucia@unmsm.edu.pe", "MEDICINA", 5)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errores.carrera").value("La carrera seleccionada no es válida"));
    }

    @Test
    void rechazaCodigoYCorreoDuplicados() throws Exception {
        registrar("23200145", "Lucía", "Quispe Mamani", "lucia@unmsm.edu.pe");

        mvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON)
                        .content(json("23200145", "Otra", "Persona", "LUCIA@unmsm.edu.pe", "INGENIERIA_DE_SISTEMAS", 2)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.errores.codigo").value("Ya existe un estudiante con este código"))
                .andExpect(jsonPath("$.errores.correo").value("Ya existe un estudiante con este correo"));
    }

    @Test
    void actualizaUnEstudianteConservandoSusPropiosDatos() throws Exception {
        long id = registrar("23200145", "Lucía", "Quispe Mamani", "lucia@unmsm.edu.pe");

        mvc.perform(put(URL + "/" + id).contentType(MediaType.APPLICATION_JSON)
                        .content(json("23200145", "Lucía Fernanda", "Quispe Mamani", "lucia@unmsm.edu.pe", "CIENCIAS_DE_LA_COMPUTACION", 6)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombres").value("Lucía Fernanda"))
                .andExpect(jsonPath("$.carrera").value("CIENCIAS_DE_LA_COMPUTACION"))
                .andExpect(jsonPath("$.ciclo").value(6));
    }

    @Test
    void noPermiteActualizarConElCodigoDeOtroEstudiante() throws Exception {
        registrar("23200145", "Lucía", "Quispe Mamani", "lucia@unmsm.edu.pe");
        long id = registrar("22200378", "Diego", "Flores Torres", "diego@unmsm.edu.pe");

        mvc.perform(put(URL + "/" + id).contentType(MediaType.APPLICATION_JSON)
                        .content(json("23200145", "Diego", "Flores Torres", "diego@unmsm.edu.pe", "INGENIERIA_DE_SOFTWARE", 5)))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.errores.codigo").exists());
    }

    @Test
    void eliminaUnEstudiante() throws Exception {
        long id = registrar("23200145", "Lucía", "Quispe Mamani", "lucia@unmsm.edu.pe");

        mvc.perform(delete(URL + "/" + id)).andExpect(status().isNoContent());
        mvc.perform(get(URL + "/" + id)).andExpect(status().isNotFound());
    }

    @Test
    void respondeNoEncontradoParaUnEstudianteInexistente() throws Exception {
        mvc.perform(get(URL + "/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.mensaje").value("No existe un estudiante con el identificador 999"));
        mvc.perform(delete(URL + "/999")).andExpect(status().isNotFound());
    }

    @Test
    void rechazaIdentificadoresYCuerposMalFormados() throws Exception {
        mvc.perform(get(URL + "/abc")).andExpect(status().isBadRequest());
        mvc.perform(post(URL).contentType(MediaType.APPLICATION_JSON).content("{ no es json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.mensaje").value("El contenido de la solicitud no es válido"));
    }

    @Test
    void permiteSolicitudesDelFrontendConfigurado() throws Exception {
        mvc.perform(options(URL)
                        .header("Origin", "http://localhost:5173")
                        .header("Access-Control-Request-Method", "POST"))
                .andExpect(status().isOk())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:5173"));
        mvc.perform(options(URL)
                        .header("Origin", "http://sitio-externo.com")
                        .header("Access-Control-Request-Method", "POST"))
                .andExpect(status().isForbidden());
    }
}
