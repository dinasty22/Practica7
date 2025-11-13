    let paginaActual = 1;

    // Estructura JSON principal
    let registro = {
      persona: {},
      familiares: [],
      condiciones: [],
      internamientos: []
    };

    function mostrarPagina(n) {
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById('pagina' + n).classList.add('active');
      paginaActual = n;
    }

    function siguiente(n) {
      if (n === 1) { // Guardar datos personales
        registro.persona = {
          nombre: document.getElementById('nombre').value,
          edad: document.getElementById('edad').value,
          direccion: document.getElementById('direccion').value
        };
      }
      if (n === 4) mostrarResumen();
      mostrarPagina(n + 1);
    }

    function anterior(n) {
      mostrarPagina(n - 1);
    }

    // Familiares
    function agregarFamiliar() {
      let nombre = document.getElementById('fam_nombre').value;
      let parentesco = document.getElementById('fam_parentesco').value;
      let edad = document.getElementById('fam_edad').value;
      if (nombre && parentesco && edad) {
        registro.familiares.push({ nombre, parentesco, edad });
        actualizarTabla('tablaFamiliares', registro.familiares);
        limpiarCampos('fam_');
      }
    }

    // Condiciones
    function agregarCondicion() {
      let enfermedad = document.getElementById('cond_enfermedad').value;
      let tiempo = document.getElementById('cond_tiempo').value;
      if (enfermedad && tiempo) {
        registro.condiciones.push({ enfermedad, tiempo });
        actualizarTabla('tablaCondiciones', registro.condiciones);
        limpiarCampos('cond_');
      }
    }

    // Internamientos
    function agregarInternamiento() {
      let fecha = document.getElementById('int_fecha').value;
      let centro = document.getElementById('int_centro').value;
      let diagnostico = document.getElementById('int_diagnostico').value;
      if (fecha && centro && diagnostico) {
        registro.internamientos.push({ fecha, centro, diagnostico });
        actualizarTabla('tablaInternamientos', registro.internamientos);
        limpiarCampos('int_');
      }
    }

    // Actualizar tabla visual
    function actualizarTabla(id, datos) {
      let tabla = document.getElementById(id);
      tabla.innerHTML = tabla.rows[0].outerHTML; // Mantener encabezado
      datos.forEach(obj => {
        let fila = "<tr>";
        for (let valor of Object.values(obj)) fila += `<td>${valor}</td>`;
        fila += "</tr>";
        tabla.innerHTML += fila;
      });
    }

    // Limpiar campos
    function limpiarCampos(prefijo) {
      document.querySelectorAll(`[id^=${prefijo}]`).forEach(c => c.value = "");
    }

    // Mostrar resumen final
    function mostrarResumen() {
      document.getElementById('resumen').textContent = JSON.stringify(registro, null, 2);
    }

    // Acciones
    function grabar() {
      alert("Datos grabados (almacenados temporalmente en JSON)");
      console.log(registro);
    }

    function editar() {
      mostrarPagina(1);
      document.getElementById('nombre').value = registro.persona.nombre;
      document.getElementById('edad').value = registro.persona.edad;
      document.getElementById('direccion').value = registro.persona.direccion;
    }