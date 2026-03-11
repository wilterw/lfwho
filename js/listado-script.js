// js/listado-script.js

document.addEventListener('DOMContentLoaded', () => {
    const spreadsheetApiUrl = 'https://script.google.com/macros/s/AKfycbx9q6puklF0RT6Qyc3kIb1KgPcNJAPRNTdyg-ZTzj9mfq5MQg87jquQR_nZf0r8Babu/exec';
    
    const tableBody = document.getElementById('landings-table-body');
    const mainTitle = document.querySelector('.main-content h1');

    let reportSponsor = null;
    try {
        const path = window.location.pathname;
        const pageName = path.split('/').pop();

        if (pageName.startsWith('reporte-')) {
            const sponsorNameRaw = pageName.replace('reporte-', '').replace('.html', '');
            reportSponsor = sponsorNameRaw.charAt(0).toUpperCase() + sponsorNameRaw.slice(1);
        }
    } catch (e) {
        console.error("No se pudo extraer el nombre del sponsor para el reporte:", e);
    }

    if (reportSponsor && mainTitle) {
        mainTitle.textContent = `Reporte de Prospectos de ${reportSponsor}`;
    }

    fetch(spreadsheetApiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al conectar con la API de Google Sheets.');
            }
            return response.json();
        })
        .then(data => {
            tableBody.innerHTML = '';

            let dataToShow = data;
            if (reportSponsor) {
                dataToShow = data.filter(lead => lead.Sponsor && lead.Sponsor.toLowerCase() === reportSponsor.toLowerCase());
            }

            if (dataToShow && dataToShow.length > 0) {
                // INICIAMOS EL CONTADOR
                let counter = 1;
                dataToShow.forEach(lead => {
                    const newRow = document.createElement('tr');
                    
                    let statusClass = '';
                    let statusText = lead.Estatus || '';

                    if (statusText.toLowerCase() === 'en linea') {
                        statusClass = 'status-en-linea';
                    } else if (statusText.toLowerCase() === 'en construccion') {
                        statusClass = 'status-en-construccion';
                    }
                    
                    const pageLink = `http://${lead.Pagina}.lifewaveelite.com`;

                    // CÓDIGO HTML DE LA FILA MODIFICADO
                    newRow.innerHTML = `
                        <td data-label="#">${counter}</td>
                        <td data-label="Nombre">${lead.Nombre}</td>
                        <td data-label="Página"><a href="${pageLink}" target="_blank">${pageLink}</a></td>
                        <td data-label="Estatus" class="${statusClass}">${statusText}</td>
                    `;
                    tableBody.appendChild(newRow);
                    // INCREMENTAMOS EL CONTADOR
                    counter++;
                });
            } else {
                tableBody.innerHTML = '<tr><td colspan="4" class="text-center py-4">No hay prospectos para mostrar.</td></tr>';
            }
        })
        .catch(error => {
            console.error('Error al cargar los datos:', error);
            tableBody.innerHTML = '<tr><td colspan="4" class="text-center py-4">Error al cargar los datos. Por favor, revisa que la URL de la API sea correcta.</td></tr>';
        });
});