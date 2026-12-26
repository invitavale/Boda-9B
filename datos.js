/* ============ EDITA AQUÍ LOS DATOS ============
   La fecha y hora de la ceremonia van en index.html: <body data-iv-fecha="..."> */
const DATOS = {
  novio: "Juan",
  novia: "Yerianny",
  // Datos inventados de ejemplo
  padresNovio: ["Ramón Ejemplo Pérez", "Altagracia Muestra de Ejemplo"],
  padresNovia: ["Luis Modelo Gómez", "Carmen Prueba de Modelo"],
  lugares: [
    { titulo: "Ceremonia", img: "img/icono-anillos.webp", hora: "5:00 PM", lugar: "Iglesia de Ejemplo",
      direccion: "Calle Primera #123, Santo Domingo Este",
      maps: "https://www.google.com/maps/search/?api=1&query=Santo+Domingo+Este" },
    { titulo: "Recepción", img: "img/icono-copas.webp", hora: "6:30 PM", lugar: "Salón de Eventos Ejemplo",
      direccion: "Av. Segunda #456, Santo Domingo Norte",
      maps: "https://www.google.com/maps/search/?api=1&query=Santo+Domingo+Norte" }
  ],
  itinerario: [
    ["5:00", "Ceremonia", "El momento de decir que sí"],
    ["6:30", "Bienvenida", "Recibimos a todos en el salón"],
    ["7:30", "Cena", "Buffet y palabras de los novios"],
    ["9:30", "Hora loca", "Música, baile y el lanzamiento del ramo"],
    ["12:00", "Brindis", "Recibimos juntos el año nuevo"]
  ],
  tonos: [["vino", "Vino"], ["rosa", "Rosa palo"], ["oliva", "Oliva"], ["mantequilla", "Mantequilla"], ["cafe", "Café"], ["negro", "Negro"]],
  galeria: ["img/g1.jpg", "img/g2.jpg", "img/g3.jpg", "img/g4.jpg", "img/g5.jpg", "img/g6.jpg"],
  album: "https://invitavale.com/",   // el QR (img/qr-album.svg) debe llevar al mismo álbum
  cuentas: [
    { de: "Yerianny Modelo Prueba", banco: "Banco de Ejemplo", tipo: "Cuenta corriente", numero: "000-000000-1" },
    { de: "Juan Ejemplo Muestra", banco: "Banco de Ejemplo", tipo: "Cuenta de ahorro", numero: "000-000000-0" }
  ]
};
