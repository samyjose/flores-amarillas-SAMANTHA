// Función para avanzar a la siguiente página
function siguientePagina() {
    document.getElementById('portada1').classList.remove('activa');
    document.getElementById('portada2').classList.add('activa');
}

// Función para verificar si se presionó Enter en el input
function verificarEnter(event) {
    if (event.key === 'Enter') {
        verificarFecha();
    }
}

// Función para verificar la fecha ingresada
function verificarFecha() {
    const fechaIngresada = document.getElementById('fechaInput').value.trim();
    
    // Verificar si la fecha es correcta (11 de agosto de 2024)
    if (fechaIngresada === '11/08/2024' || fechaIngresada === '11/8/2024') {
        // ¡Correcto! Mostrar página final
        document.getElementById('portada2').classList.remove('activa');
        document.getElementById('paginaFinal').classList.add('activa');
        
        // Mostrar mensaje de felicitación después de un pequeño delay
        setTimeout(() => {
            alert('💛 ¡Correcto mi amor! Esta es tu sorpresa especial con tulipanes 🌷');
        }, 500);
        
    } else {
        // Fecha incorrecta - mostrar mensaje de ayuda
        alert('💛 ¡Ay mi amor! Esa no es la fecha correcta. Piensa en agosto... 😘');
        document.getElementById('fechaInput').value = '';
        document.getElementById('fechaInput').focus();
    }
}

// Función para cerrar la página (mostrar despedida)
function cerrarPagina() {
    // Mostrar mensaje de confirmación
    const confirmacion = confirm('💛 ¿Estás segura de que quieres cerrar tu sorpresa especial? 🌷\n\n¡Los tulipanes amarillos se van a poner tristes! 😢');
    
    if (confirmacion) {
        // Mostrar mensaje de despedida
        alert('💛 ¡Gracias por ver tus tulipanes amarillos, mi amor! 🌷\nTe amo mucho, Samantha 😘💕');
        
        // Ocultar contenido principal y mostrar pantalla de despedida
        document.getElementById('contenidoPrincipal').classList.add('oculto');
        document.getElementById('pantallaDespedida').classList.remove('oculto');
    }
}

// Función para volver a ver los tulipanes
function volverATulipanes() {
    // Ocultar pantalla de despedida y mostrar contenido principal
    document.getElementById('pantallaDespedida').classList.add('oculto');
    document.getElementById('contenidoPrincipal').classList.remove('oculto');
    
    // Resetear a la primera página
    document.getElementById('portada1').classList.add('activa');
    document.getElementById('portada2').classList.remove('activa');
    document.getElementById('paginaFinal').classList.remove('activa');
    
    // Limpiar el input de fecha
    document.getElementById('fechaInput').value = '';
    
    // Mostrar mensaje de bienvenida de regreso
    setTimeout(() => {
        alert('💛 ¡Bienvenida de vuelta a tus tulipanes, mi amor! 🌷');
    }, 500);
}

// Mensaje de bienvenida cuando se carga la página
setTimeout(() => {
    alert('💛 ¡Hola Samantha! Tengo una sorpresa especial para ti con tulipanes 🌷');
}, 1000);