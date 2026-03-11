// js/enviar-correos.js

document.addEventListener('DOMContentLoaded', () => {
    // --- CONFIGURACIÓN ---
    const spreadsheetApiUrl = 'https://script.google.com/macros/s/AKfycbx9q6puklF0RT6Qyc3kIb1KgPcNJAPRNTdyg-ZTzj9mfq5MQg87jquQR_nZf0r8Babu/exec';
    const webhookUrlCorte = 'https://n8n.socialmarketinglatino.com/webhook/notificacion-corte';
    const webhookUrlActivacion = 'https://n8n.socialmarketinglatino.com/webhook/notificacion-activacion';

    // --- PLANTILLAS HTML PARA LOS CORREOS ---
    // Puedes reemplazar este contenido HTML con el diseño que prefieras.
    const emailTemplateCorte = `
        <h1>Aviso de Corte de Servicio</h1>
        <p>Hola [NOMBRE],</p>
        <p>Lamentamos informarte que tu página ha sido puesta en revisión para ser desactivada. Por favor, contacta a tu sponsor para más detalles.</p>
        <p>Gracias,</p>
        <p>El equipo de LifeWave Elite</p>
    `;
    const emailTemplateActivacion = `
        <h1>¡Tu Página Ha Sido Activada!</h1>
        <p>Hola [NOMBRE],</p>
        <p>¡Buenas noticias! Tu nueva página de distribuidor de LifeWave ya está en línea y lista para ser usada.</p>
        <p>Puedes acceder a ella aquí: [PAGINA_URL]</p>
        <p>¡Mucho éxito!</p>
        <p>El equipo de LifeWave Elite</p>
    `;

    // --- ELEMENTOS DEL DOM ---
    const prospectsList = document.getElementById('prospects-list');
    const selectAllCheckbox = document.getElementById('select-all');
    const btnCorte = document.getElementById('btn-corte');
    const btnActivacion = document.getElementById('btn-activacion');
    const modal = document.getElementById('notification-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    const closeModalBtn = document.getElementById('close-modal');
    const searchInput = document.getElementById('search-input');

    // --- FUNCIÓN PARA MOSTRAR LA VENTANA MODAL ---
    function showModal(title, message) {
        modalTitle.textContent = title;
        modalMessage.textContent = message;
        modal.style.display = 'flex';
    }

    // --- FUNCIÓN PARA CARGAR LOS PROSPECTOS DESDE GOOGLE SHEETS ---
    async function loadProspects() {
        try {
            const response = await fetch(spreadsheetApiUrl);
            if (!response.ok) throw new Error('Error al conectar con la base de datos.');
            const data = await response.json();

            prospectsList.innerHTML = ''; // Limpiar "Cargando..."
            if (data && data.length > 0) {
                data.forEach(prospect => {
                    // Solo mostramos prospectos que tengan nombre y correo
                    if (prospect.Nombre && prospect.Correo) {
                        const listItem = document.createElement('li');
                        listItem.className = 'prospect-item';
                        listItem.innerHTML = `
                            <input type="checkbox" class="prospect-checkbox" data-nombre="${prospect.Nombre}" data-correo="${prospect.Correo}" data-pagina="${prospect.Pagina}">
                            <div class="prospect-details">
                                <span class="prospect-name">${prospect.Nombre}</span>
                                <span class="prospect-email">${prospect.Correo}</span>
                            </div>
                        `;
                        prospectsList.appendChild(listItem);
                    }
                });
            } else {
                prospectsList.innerHTML = '<p>No se encontraron prospectos.</p>';
            }
        } catch (error) {
            console.error(error);
            prospectsList.innerHTML = `<p>Error al cargar los prospectos: ${error.message}</p>`;
        }
    }

    // --- FUNCIÓN PARA ENVIAR LOS DATOS AL WEBHOOK DE N8N ---
    async function sendDataToWebhook(emailType) {
        const selectedCheckboxes = document.querySelectorAll('.prospect-checkbox:checked');
        if (selectedCheckboxes.length === 0) {
            showModal('Atención', 'Debes seleccionar al menos un prospecto para enviar el correo.');
            return;
        }

        const recipients = [];
        selectedCheckboxes.forEach(cb => {
            recipients.push({
                nombre: cb.dataset.nombre,
                correo: cb.dataset.correo,
                pagina: `http://${cb.dataset.pagina}.lifewaveelite.com`
            });
        });

        const isCorte = emailType === 'corte';
        const webhookUrl = isCorte ? webhookUrlCorte : webhookUrlActivacion;
        const emailTemplate = isCorte ? emailTemplateCorte : emailTemplateActivacion;
        const currentButton = isCorte ? btnCorte : btnActivacion;
        const originalButtonText = currentButton.textContent;

        const payload = {
            recipients: recipients,
            email_type: emailType,
            html_content: emailTemplate
        };
        
        btnCorte.disabled = true;
        btnActivacion.disabled = true;
        currentButton.textContent = "Enviando...";

        try {
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error('La respuesta del servidor no fue exitosa.');
            
            showModal('Éxito', `La solicitud de envío de correos de "${emailType}" para ${recipients.length} prospecto(s) ha sido enviada correctamente.`);
            
            selectedCheckboxes.forEach(cb => cb.checked = false);
            selectAllCheckbox.checked = false;

        } catch (error) {
            console.error(error);
            showModal('Error', `Hubo un problema al enviar la solicitud: ${error.message}`);
        } finally {
            btnCorte.disabled = false;
            btnActivacion.disabled = false;
            currentButton.textContent = originalButtonText;
        }
    }
    
    // --- FUNCIÓN PARA FILTRAR LA LISTA ---
    function filterProspects() {
        const searchTerm = searchInput.value.toLowerCase();
        const items = prospectsList.getElementsByClassName('prospect-item');

        for (let i = 0; i < items.length; i++) {
            const name = items[i].querySelector('.prospect-name').textContent.toLowerCase();
            const email = items[i].querySelector('.prospect-email').textContent.toLowerCase();
            
            if (name.includes(searchTerm) || email.includes(searchTerm)) {
                items[i].style.display = 'flex';
            } else {
                items[i].style.display = 'none';
            }
        }
    }

    // --- EVENT LISTENERS ---
    selectAllCheckbox.addEventListener('change', () => {
        const checkboxes = document.querySelectorAll('.prospect-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = selectAllCheckbox.checked;
        });
    });

    btnCorte.addEventListener('click', () => sendDataToWebhook('corte'));
    btnActivacion.addEventListener('click', () => sendDataToWebhook('activacion'));
    closeModalBtn.addEventListener('click', () => modal.style.display = 'none');
    
    searchInput.addEventListener('keyup', filterProspects);

    // --- INICIALIZACIÓN ---
    loadProspects();
});