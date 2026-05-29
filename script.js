function validarNombre() {
    const nombreInput = document.getElementById('nombre').value.trim();
    const errorDiv = document.getElementById('error-nombre');
    errorDiv.innerHTML = "";

    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    if (nombreInput.length < 3) {
        errorDiv.innerHTML = "Mínimo 3 caracteres.";
        return false;
    }
    if (!regexLetras.test(nombreInput)) {
        errorDiv.innerHTML = "Solo letras (sin números ni caracteres especiales).";
        return false;
    }
    return true;
}

function validarDNI() {
    const dniInput = document.getElementById('dni').value.trim();
    const errorDiv = document.getElementById('error-dni');
    errorDiv.innerHTML = "";

    if (dniInput.length !== 8 || isNaN(dniInput) || dniInput.includes('.')) {
        errorDiv.innerHTML = "Solo números. Longitud exacta de 8 dígitos.";
        return false;
    }
    return true;
}

function validarFechaNacimiento() {
    const fechaInput = document.getElementById('fechaNacimiento').value;
    const errorDiv = document.getElementById('error-fecha');
    errorDiv.innerHTML = "";

    if (!fechaInput) {
        errorDiv.innerHTML = "La fecha de nacimiento es requerida.";
        return false;
    }

    const fechaNac = new Date(fechaInput);
    const hoy = new Date();
    
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();
    
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }

    if (edad < 18) {
        errorDiv.innerHTML = "El alumno debe ser mayor de 18 años.";
        return false;
    }
    return true;
}

function validarFormulario(event) {
    event.preventDefault();

    const esNombreValido = validarNombre();
    const esDniValido = validarDNI();
    const esFechaValida = validarFechaNacimiento();

    const mensajeExito = document.getElementById('mensaje-exito');
    mensajeExito.innerHTML = ""; 

    if (esNombreValido && esDniValido && esFechaValida) {
        mensajeExito.innerHTML = "¡Inscripción exitosa!";
        return true;
    }
    return false;
}

function lanzarPreguntasProgresivas() {
    const preguntas = [
        "¿Cuál es tu nacionalidad?",
        "¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)",
        "¿Por qué elegiste esta carrera?"
    ];
    
    let respuestas = [];

    for (let i = 0; i < preguntas.length; i++) {
        let respuesta = prompt(preguntas[i]);
        
        if (respuesta === null || respuesta.trim() === "") {
            respuestas.push(`Pregunta ${i + 1}: No respondió`);
        } else {
            respuestas.push(`Pregunta ${i + 1}: ${respuesta.trim()}`);
        }
    }

    const contenedorResultado = document.getElementById('resultado-preguntas');
    contenedorResultado.innerHTML = "<h3>Respuestas Progresivas:</h3>";
    
    respuestas.forEach(resp => {
        const p = document.createElement('p');
        p.className = "question-item";
        p.innerHTML = resp;
        contenedorResultado.appendChild(p);
    });

    contenedorResultado.style.display = "block";
}