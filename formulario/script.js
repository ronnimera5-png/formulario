// Función para validar el formulario antes de enviarlo
function validateForm() {
    // Obtenemos los valores de los campos del formulario
    var nombre = document.getElementById("nombre").value;
    var apellido = document.getElementById("apellido").value;
    var email = document.getElementById("email").value;
    var telefono = document.getElementById("telefono").value;
    var cedula = document.getElementById("cedula").value;
    var edad = document.getElementById("edad").value;

    // Verificamos si algún campo está vacío
    if (nombre == "" || apellido == "" || email == "" || telefono == "" || cedula == "" || edad == "") {
        alert("Todos los campos son obligatorios."); // Mostramos un mensaje de alerta
        return false; // No enviamos el formulario
    }

    // Verificamos que el teléfono tenga exactamente 10 dígitos
    if (telefono.length != 10 || isNaN(telefono)) {
        alert("El teléfono debe tener 10 dígitos."); // Mensaje de alerta si el teléfono no es válido
        return false; // No enviamos el formulario
    }

    // Verificamos que la cédula tenga exactamente 10 dígitos
    if (cedula.length != 10 || isNaN(cedula)) {
        alert("La cédula debe tener 10 dígitos."); // Mensaje de alerta si la cédula no es válida
        return false; // No enviamos el formulario
    }

    // Verificamos que la edad sea un número mayor que 0
    if (edad <= 0) {
        alert("La edad debe ser un número mayor que 0."); // Mensaje de alerta si la edad no es válida
        return false; // No enviamos el formulario
    }

    // Verificamos que el correo electrónico tenga un formato válido
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; // Expresión regular para validar el correo
    if (!emailPattern.test(email)) {
        alert("Por favor ingresa un correo válido."); // Mensaje de alerta si el correo no es válido
        return false; // No enviamos el formulario
    }

    // Si todas las validaciones son correctas, mostramos un mensaje de éxito
    alert("Formulario enviado correctamente.");
    return true; // Enviamos el formulario
}
