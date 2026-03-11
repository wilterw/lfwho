// js/landing-script.js

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('landing-form');
    const modal = document.getElementById('success-modal');
    const closeModalButton = document.getElementById('close-modal');
    const submitButton = document.getElementById('submit-btn');
    const sponsorInput = document.getElementById('sponsor'); // El nuevo campo oculto

    // Webhook URL
    const webhookUrl = 'https://n8n.socialmarketinglatino.com/webhook/landing-lifewave';

    // --- NUEVO: CÓDIGO PARA EXTRAER EL SPONSOR DE LA URL ---
    try {
        // Obtenemos la ruta del archivo: ej. "/embudo/fidelpc.html"
        const path = window.location.pathname;
        // Obtenemos la última parte de la ruta: "fidelpc.html"
        const pageName = path.split('/').pop();
        // Le quitamos la extensión .html para obtener el nombre limpio: "fidelpc"
        const sponsorName = pageName.replace('.html', '');

        // Asignamos el nombre del sponsor al campo oculto del formulario
        if (sponsorInput && sponsorName) {
            sponsorInput.value = sponsorName;
        }
    } catch (e) {
        console.error("No se pudo extraer el nombre del sponsor de la URL:", e);
        sponsorInput.value = "indefinido"; // Asignar un valor por defecto en caso de error
    }
    // --- FIN DEL CÓDIGO NUEVO ---

    form.addEventListener('submit', async function(event) {
        event.preventDefault();

        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';

        const nombre = document.getElementById('nombre').value;
        const whatsapp = document.getElementById('whatsapp').value;
        const referidoUrl = document.getElementById('referido').value;
        const whatsappGroup = document.getElementById('whatsapp_group').value;
        const correo = document.getElementById('correo').value;
        const sponsor = sponsorInput.value; // Obtenemos el valor del sponsor del campo oculto
        
        let subdominio = '';
        try {
            const urlParts = referidoUrl.split('/');
            if (urlParts.length > 3 && urlParts[2].includes('lifewave.com')) {
                subdominio = urlParts[3];
            }
        } catch (e) {
            console.error("No se pudo extraer el subdominio del enlace:", e);
        }

        // --- (La función para generar el config.js se mantiene igual) ---
        const generateConfigFileContent = (data) => {
            return `
// js/config.js

// ----------------------------------------------------
// DATOS DEL AFILIADO - GENERADO AUTOMÁTICAMENTE
// ----------------------------------------------------
const affiliateData = {
    name: "${data.nombre}",
    whatsapp: "${data.whatsapp}",
    affiliateLink: "${data.referido}",
    whatsappGroup: "${data.whatsappGroup}"
};

// ----------------------------------------------------
// ENLACES DE COMPRA PARA CADA PRODUCTO
// ----------------------------------------------------
const productLinks = {
    x39: "https://www.lifewave.com/${data.subdominio}/store/product/X39",
    x49: "https://www.lifewave.com/${data.subdominio}/store/product/X49",
    icewave: "https://www.lifewave.com/${data.subdominio}/store/product/IceWave",
    yAgeAeon: "https://www.lifewave.com/${data.subdominio}/store/product/Y-Age-Aeon",
    yAgeGlutathione: "https://www.lifewave.com/${data.subdominio}/store/product/Y-Age-Glutathione",
    yAgeCarnosine: "https://www.lifewave.com/${data.subdominio}/store/product/Y-Age-Carnosine",
    energyEnhancer: "https://www.lifewave.com/${data.subdominio}/store/product/Energy-Enhancer",
    silentNights: "https://www.lifewave.com/${data.subdominio}/store/product/Silent-Nights",
    sp6Complete: "https://www.lifewave.com/${data.subdominio}/store/product/SP6-Complete"
};
`;
        };

        const configFileContent = generateConfigFileContent({
            nombre,
            whatsapp,
            referido: referidoUrl,
            whatsappGroup,
            subdominio
        });
        
        // Preparamos TODOS los datos para enviar al webhook, INCLUYENDO EL SPONSOR
        const formDataForWebhook = {
            nombre,
            whatsapp,
            referido: referidoUrl,
            whatsapp_group: whatsappGroup,
            correo,
            subdominio,
            configFileContent: configFileContent,
            sponsor: sponsor // <- AQUÍ AÑADIMOS LA NUEVA VARIABLE
        };

        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formDataForWebhook),
            });

            if (response.ok) {
                modal.style.display = 'flex';
                form.reset(); 
            } else {
                const errorData = await response.json();
                alert(`Error al enviar la solicitud: ${errorData.message || 'Inténtalo de nuevo.'}`);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Hubo un problema con el envío. Por favor, revisa tu conexión y vuelve a intentarlo.');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = 'Construir Mi Página';
        }
    });

    closeModalButton.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});