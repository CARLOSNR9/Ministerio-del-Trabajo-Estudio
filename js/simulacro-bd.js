document.addEventListener('DOMContentLoaded', () => {
    const simulacroContainer = document.getElementById('simulacro-container');
    const preguntaActualDiv = document.getElementById('pregunta-actual');
    const retroalimentacionDiv = document.getElementById('retroalimentacion');
    const resultadosDiv = document.getElementById('resultados');
    const numeroPreguntaEl = document.getElementById('numero-pregunta');
    const textoPreguntaEl = document.getElementById('texto-pregunta');
    const opcionesRespuestaEl = document.getElementById('opciones-respuesta');
    const mensajeRetroEl = document.getElementById('mensaje-retro');
    const explicacionEl = document.getElementById('explicacion');
    const siguienteBtn = document.getElementById('siguiente-pregunta');
    const puntajeFinalEl = document.getElementById('puntaje-final');
    const mensajeAprobacionEl = document.getElementById('mensaje-aprobacion');
    const reiniciarBtn = document.getElementById('reiniciar-simulacro');

    let preguntas = [];
    let preguntasSeleccionadas = [];
    let indiceActual = 0;
    let respuestasCorrectas = 0;
    const TOTAL_PREGUNTAS = 20;
    const PUNTAJE_APROBATORIO = 65;
    const KEY_HISTORIAL = 'historial_bases_de_datos';

    const getRandomQuestions = (allQuestions, num) => {
        const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, num);
    };

    const mostrarPregunta = () => {
        const pregunta = preguntasSeleccionadas[indiceActual];
        preguntaActualDiv.style.display = 'block';
        retroalimentacionDiv.style.display = 'none';
        resultadosDiv.style.display = 'none';

        numeroPreguntaEl.textContent = `Pregunta ${indiceActual + 1} de ${TOTAL_PREGUNTAS}`;
        textoPreguntaEl.textContent = pregunta.pregunta;
        opcionesRespuestaEl.innerHTML = '';

        pregunta.opciones.forEach(opcion => {
            const boton = document.createElement('button');
            boton.textContent = opcion;
            boton.classList.add('opcion-btn');
            boton.addEventListener('click', () => verificarRespuesta(opcion));
            opcionesRespuestaEl.appendChild(boton);
        });
    };

    const verificarRespuesta = (opcionSeleccionada) => {
        const pregunta = preguntasSeleccionadas[indiceActual];
        const respuestaCorrecta = pregunta.opciones.find(opcion => opcion.startsWith(pregunta.respuestaCorrecta));
        const esCorrecta = opcionSeleccionada === respuestaCorrecta;

        mensajeRetroEl.innerHTML = '';

        const mensajeUsuario = document.createElement('span');
        mensajeUsuario.textContent = `Tú respondiste: ${opcionSeleccionada}. `;
        mensajeRetroEl.appendChild(mensajeUsuario);

        const mensajeResultado = document.createElement('span');
        mensajeResultado.textContent = esCorrecta ? '¡Es correcto! ✅' : '¡Está mal! ❌';
        mensajeResultado.style.color = esCorrecta ? '#28a745' : '#dc3545';
        mensajeRetroEl.appendChild(mensajeResultado);

        if (!esCorrecta) {
            const mensajeCorrecta = document.createElement('p');
            mensajeCorrecta.textContent = `La opción que debiste haber marcado es: ${respuestaCorrecta}.`;
            mensajeRetroEl.appendChild(mensajeCorrecta);
        }

        explicacionEl.textContent = `Explicación: ${pregunta.explicacion}`;
        retroalimentacionDiv.style.display = 'block';

        if (esCorrecta) {
            respuestasCorrectas++;
        }

        const botonesOpcion = opcionesRespuestaEl.querySelectorAll('.opcion-btn');
        botonesOpcion.forEach(boton => boton.disabled = true);
    };

    const guardarHistorial = (puntaje) => {
        const historialString = localStorage.getItem(KEY_HISTORIAL);
        let historial = historialString ? JSON.parse(historialString) : [];
        historial.push(puntaje);
        localStorage.setItem(KEY_HISTORIAL, JSON.stringify(historial));
    };

    const siguientePregunta = () => {
        indiceActual++;
        if (indiceActual < TOTAL_PREGUNTAS) {
            mostrarPregunta();
        } else {
            mostrarResultados();
        }
    };

    const mostrarResultados = () => {
        preguntaActualDiv.style.display = 'none';
        resultadosDiv.style.display = 'block';

        const puntaje = (respuestasCorrectas / TOTAL_PREGUNTAS) * 100;
        puntajeFinalEl.textContent = `Tu puntaje es: ${puntaje.toFixed(2)} / 100`;

        if (puntaje >= PUNTAJE_APROBATORIO) {
            mensajeAprobacionEl.textContent = '¡Felicidades! Has aprobado la prueba. 🎉';
            mensajeAprobacionEl.style.color = '#28a745';
        } else {
            mensajeAprobacionEl.textContent = `¡Lo siento! No has alcanzado el puntaje mínimo de ${PUNTAJE_APROBATORIO} puntos. Sigue estudiando. 📚`;
            mensajeAprobacionEl.style.color = '#dc3545';
        }
        
        // Guardar el puntaje en el historial
        guardarHistorial(parseFloat(puntaje.toFixed(2)));
    };

    const reiniciarSimulacro = () => {
        indiceActual = 0;
        respuestasCorrectas = 0;
        preguntasSeleccionadas = getRandomQuestions(preguntas, TOTAL_PREGUNTAS);
        mostrarPregunta();
    };

    siguienteBtn.addEventListener('click', siguientePregunta);
    reiniciarBtn.addEventListener('click', reiniciarSimulacro);

    fetch('data/preguntas-bd.json')
        .then(response => response.json())
        .then(data => {
            preguntas = data;
            if (preguntas.length < TOTAL_PREGUNTAS) {
                alert(`Advertencia: No hay suficientes preguntas (${preguntas.length}) para un simulacro de ${TOTAL_PREGUNTAS} preguntas. Agrega más preguntas al archivo preguntas-bd.json.`);
                return;
            }
            reiniciarSimulacro();
        })
        .catch(error => console.error('Error al cargar las preguntas:', error));
});