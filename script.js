document.addEventListener('DOMContentLoaded', () => {

    const whatsappButton = document.getElementById('whatsapp-button');
    
    whatsappButton.addEventListener('click', () => {
        // 1. Obtener los datos de los campos del formulario
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        // 2. Validar que los campos no estén vacíos
        if (name.trim() === '' || email.trim() === '') {
            alert('Por favor, completa todos los campos para continuar.');
            return; // Detiene la ejecución si hay un error
        }

        // 3. Definir el número de teléfono (sin el '+' y sin espacios)
        const phoneNumber = '543814471711';

        // 4. Crear el mensaje personalizado
        const message = `¡Hola! 👋 Me contacto desde tu landing page.\n\nMi nombre es: *${name}*\nMi correo es: *${email}*\n\n¡Quisiera recibir mi regalo! 🎁`;
        
        // 5. Codificar el mensaje para que sea seguro en una URL
        const encodedMessage = encodeURIComponent(message);

        // 6. Construir la URL final de la API de WhatsApp
        const whatsappURL = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
        
        // 7. Abrir WhatsApp en una nueva pestaña
        window.open(whatsappURL, '_blank');
    });

});