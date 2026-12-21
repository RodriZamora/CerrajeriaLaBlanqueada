// Datos del negocio: editar acá para cambiar teléfonos, horarios, textos, etc.
export const NEGOCIO = {
  nombre: 'Cerrajería La Blanqueada',
  celular: '+598 98 346 119',
  celularLink: 'tel:+59898346119',
  fijo: '2487 8973',
  fijoLink: 'tel:+59824878973',
  whatsappNumero: '59898346119',
  whatsappMensaje: 'Hola, me gustaría obtener más información sobre...',
  ubicacion: 'Montevideo, Uruguay',
  mapsLink: 'https://www.google.com/maps?q=Cerrajería+La+Blanqueada',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3273.2340403627145!2d-56.16100462430242!3d-34.87546887190055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959f814eb4261da3%3A0x23eb3c729f136500!2sCerrajer%C3%ADa%20La%20Blanqueada!5e0!3m2!1ses!2suy!4v1741046599217!5m2!1ses!2suy',
  horarios: [
    { dias: 'Lunes a viernes', horas: '9:00 a 18:00' },
    { dias: 'Sábados', horas: '9:00 a 13:00' },
  ],
};

export const whatsappLink = (msg = NEGOCIO.whatsappMensaje) =>
  `https://wa.me/${NEGOCIO.whatsappNumero}?text=${encodeURIComponent(msg)}`;

export const SERVICIOS = [
  {
    titulo: 'Cerrajería residencial',
    bajada: 'Casas y apartamentos',
    img: '/cerrajeria3Ok.webp',
  },
  {
    titulo: 'Cerrajería para empresas',
    bajada: 'Comercios y oficinas',
    img: '/cerrajeria1Ok.webp',
  },
  {
    titulo: 'Cerrajería automotriz',
    bajada: 'Vehículos',
    img: '/cerrajeriaAutomotrizOk.webp',
  },
];

export const ESPECIALIDADES = [
  'Apertura de puertas',
  'Cambio de cerraduras',
  'Reparación de cerraduras',
  'Instalación de sistemas de seguridad',
];

export const TRABAJOS = Array.from({ length: 9 }, (_, i) => ({
  sm: `/trabajos/${i + 1}-sm.webp`,
  lg: `/trabajos/${i + 1}.webp`,
  alt: `Trabajo realizado por Cerrajería La Blanqueada ${i + 1}`,
}));
