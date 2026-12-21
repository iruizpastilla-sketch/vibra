(function () {
  "use strict";
  // Datos del negocio centralizados. Una sola fuente de verdad para los scripts.
  // El contenido crítico va SIEMPRE también en el HTML (la web funciona sin JS).
  window.__BRAND__ = {
    nombre: "Vibra Street Food",
    claim: "SIENTE LA VIBRA",
    ciudad: "Lleida",
    direccion: "Carrer de Jaume II, 77 — 25001 Lleida",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Carrer+de+Jaume+II+77+25001+Lleida",
    telefono: "973 20 87 27",
    telefonoEnlace: "tel:+34973208727",
    email: "ruizruiz.bu@gmail.com",
    instagram: "@vibrastreetfood",
    instagramUrl: "https://www.instagram.com/vibrastreetfood",
    // Delivery: fichas reales del local en Glovo y Uber Eats.
    delivery: {
      glovo: "https://glovoapp.com/es/es/lleida/stores/tremola-lleida",
      uber: "https://www.ubereats.com/es/store/vibra-street-food/WP0HFCpOVDeJAS2pDlGrjQ"
    },
    // Horarios. "lineas" es el texto que se muestra; "tramos" lo que usa main.js
    // para calcular "Abierto ahora / Hoy abrimos a las...". Dias: 0 domingo ... 6 sabado.
    horarios: {
      normal: {
        titulo: "Temporada normal",
        lineas: ["Martes a viernes — 17:00 a 00:00", "Sábado y domingo — 12:00 a 00:00", "Lunes cerrado"],
        tramos: [
          { dias: [2, 3, 4, 5], abre: "17:00", cierra: "00:00" },
          { dias: [6, 0], abre: "12:00", cierra: "00:00" }
        ]
      },
      verano: {
        titulo: "Verano (29 junio – 14 septiembre)",
        fechas: { desde: "06-29", hasta: "09-14" },
        lineas: ["Martes a domingo — 18:00 a 00:00", "Lunes cerrado"],
        tramos: [
          { dias: [2, 3, 4, 5, 6, 0], abre: "18:00", cierra: "00:00" }
        ]
      },
      // Días sueltos cerrados (festivos), en AAAA-MM-DD: main.js los da por "Hoy cerrado".
      // Los pasados se pueden quitar.
      diasCerrados: ["2026-12-23", "2026-12-24", "2026-12-25", "2026-12-31", "2027-01-01"],
      // Días sueltos con otro horario, en AAAA-MM-DD: main.js usa este tramo ese día. Los pasados se pueden quitar.
      diasEspeciales: { "2026-12-26": { abre: "17:00", cierra: "00:00" } }
    },
    // Reservas: desde el 30/11/2026, nuestro programa (reservar.html lleva un botón a esta dirección).
    reservasUrl: "https://reservas.vibrastreetfood.com/"
  };
})();
