const detalleContenedor = document.getElementById("detalle__monstruo");

const params = new URLSearchParams(window.location.search);

const monsterId = params.get("monster");

fetch(`https://www.dnd5eapi.co/api/2014/monsters/${monsterId}`)
    .then(response => response.json())
    .then(monstruo => {

        detalleContenedor.innerHTML = `
            <div class="detalle-card">
                <h2>${monstruo.name}</h2>
                <div class="detalle-content">
                    <img src="https://www.dnd5eapi.co${monstruo.image}" alt="${monstruo.name}" class="detalle-image">
                    <div class="detalle-info">
                        <h3>Información general</h3>
                            <div class="general-info">
                            <p><strong>Nombre completo:</strong> ${monstruo.size}</p>
                            <p><strong>Tipo:</strong> ${monstruo.type}</p>
                            <p><strong>Alineamiento:</strong> ${monstruo.alignment}</p>
                        </div>
                        <h3>Estadisticas</h3>
                        <div class="estadisticas">
                            <p>Fuerza: ${monstruo.strength}</p>
                            <p>Destreza: ${monstruo.dexterity}</p>
                            <p>Constitución: ${monstruo.constitution}</p>
                            <p>Inteligencia: ${monstruo.intelligence}</p>
                            <p>Sabiduría: ${monstruo.wisdom}</p>
                            <p>Carisma: ${monstruo.charisma}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    })
    .catch(error => console.error(error));
            