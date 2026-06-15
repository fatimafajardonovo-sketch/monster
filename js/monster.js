 const contenedor = document.getElementById("contenedor__cards");

fetch("https://www.dnd5eapi.co/api/2014/monsters")
.then (response => response.json ())
.then (data => {
    data.results.forEach (monstruo => {
        const card = document.createElement("div");
        card.classList.add("monstruo__card")
            card.innerHTML = `
            <div class="monstruo__info">
                <h2>${monstruo.name}</h2>
                <button class="btn-ver-mas">Ver más</button>
            </div>`;
        const boton = card.querySelector(".btn-ver-mas");
            boton.addEventListener("click", () => {
                window.location.href =
                    `monsters-card.html?monster=${monstruo.index}`;
            });
        contenedor.appendChild(card);
    });
})
.catch(error => console.error(error));

