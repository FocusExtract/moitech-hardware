document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const telefonoInput = document.getElementById('telefono');
    const asuntoInput = document.getElementById('asunto');
    const mensajeInput = document.getElementById('mensaje');
    const feedbackBox = document.getElementById('formFeedback');

    const setError = (input, errorId, message) => {
        const errorElement = document.getElementById(errorId);
        if (message) {
            input.classList.add('input-error');
            errorElement.textContent = message;
            return false;
        } else {
            input.classList.remove('input-error');
            errorElement.textContent = '';
            return true;
        }
    };

    const validateNombre = () => {
        const val = nombreInput.value.trim();
        if (val === '') {
            return setError(nombreInput, 'error-nombre', 'El nombre completo es obligatorio.');
        }
        if (val.length < 3) {
            return setError(nombreInput, 'error-nombre', 'Debe contener al menos 3 caracteres.');
        }
        if (!/^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]+$/.test(val)) {
            return setError(nombreInput, 'error-nombre', 'El nombre solo debe contener letras y espacios.');
        }
        return setError(nombreInput, 'error-nombre', '');
    };

    const validateCorreo = () => {
        const val = correoInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (val === '') {
            return setError(correoInput, 'error-correo', 'El correo electrónico es obligatorio.');
        }
        if (!emailRegex.test(val)) {
            return setError(correoInput, 'error-correo', 'Ingresa un correo electrónico válido (ej. usuario@dominio.com).');
        }
        return setError(correoInput, 'error-correo', '');
    };

    const validateTelefono = () => {
        const val = telefonoInput.value.trim();
        const phoneRegex = /^[0-9\-\+\(\)\s]{7,15}$/;
        if (val === '') {
            return setError(telefonoInput, 'error-telefono', 'El número de teléfono es obligatorio.');
        }
        if (!phoneRegex.test(val)) {
            return setError(telefonoInput, 'error-telefono', 'Ingresa un teléfono válido de 7 a 15 dígitos.');
        }
        return setError(telefonoInput, 'error-telefono', '');
    };

    const validateAsunto = () => {
        if (asuntoInput.value === '') {
            return setError(asuntoInput, 'error-asunto', 'Selecciona un motivo de consulta.');
        }
        return setError(asuntoInput, 'error-asunto', '');
    };

    const validateMensaje = () => {
        const val = mensajeInput.value.trim();
        if (val === '') {
            return setError(mensajeInput, 'error-mensaje', 'Escribe los detalles de tu solicitud.');
        }
        if (val.length < 15) {
            return setError(mensajeInput, 'error-mensaje', 'El mensaje debe tener al menos 15 caracteres.');
        }
        return setError(mensajeInput, 'error-mensaje', '');
    };

    nombreInput.addEventListener('blur', validateNombre);
    correoInput.addEventListener('blur', validateCorreo);
    telefonoInput.addEventListener('blur', validateTelefono);
    asuntoInput.addEventListener('change', validateAsunto);
    mensajeInput.addEventListener('blur', validateMensaje);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        feedbackBox.className = 'form-feedback';
        feedbackBox.textContent = '';

        const isNombreValid = validateNombre();
        const isCorreoValid = validateCorreo();
        const isTelefonoValid = validateTelefono();
        const isAsuntoValid = validateAsunto();
        const isMensajeValid = validateMensaje();

        if (isNombreValid && isCorreoValid && isTelefonoValid && isAsuntoValid && isMensajeValid) {
            feedbackBox.classList.add('success');
            feedbackBox.textContent = `¡Gracias, ${nombreInput.value.trim()}! Tu solicitud fue validada y enviada correctamente. Nos comunicaremos contigo pronto.`;
            form.reset();
        }
    });
});