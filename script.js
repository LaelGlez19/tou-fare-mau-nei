// =====================================
// MENÚ DE NAVEGACIÓN
// =====================================

const menuBtn = document.getElementById("menuBtn");

const menu = document.getElementById("menu");


menuBtn.addEventListener("click", () => {

    const abierto = menu.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", abierto);

    menuBtn.textContent = abierto ? "✕" : "☰";

});


// Cerrar menú al seleccionar una sección

menu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});


// =====================================
// FILTROS DE UBICACIONES
// =====================================

const botonesFiltro = document.querySelectorAll(".filter");

const ubicaciones = document.querySelectorAll(".venue");


botonesFiltro.forEach(boton => {

    boton.addEventListener("click", () => {

        const seleccion = boton.dataset.filter;


        // Actualizar botón activo

        botonesFiltro.forEach(item => {

            item.classList.remove("active");

        });

        boton.classList.add("active");


        // Filtrar ubicaciones

        ubicaciones.forEach(ubicacion => {

            const mostrar =

                seleccion === "todas" ||

                ubicacion.dataset.venue === seleccion;


            ubicacion.classList.toggle("hidden", !mostrar);

        });

    });

});


// =====================================
// AÑO AUTOMÁTICO DEL FOOTER
// =====================================

document.getElementById("year").textContent =

    new Date().getFullYear();


