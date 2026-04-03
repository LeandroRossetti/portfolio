export const personalInfo = {
  name: "Leandro Rossetti",
  location: "Buenos Aires, Argentina",
  email: "leandro.rossetti92@gmail.com",
  github: "https://github.com/LeandroRossetti",
  linkedin: "https://www.linkedin.com/in/leandro-rossetti/",
};

export const workExperience = [
  {
    company: "SportClub",
    location: "Buenos Aires, Argentina",
    position: "Desarrollador de Software",
    period: "Ene 2024 - Presente",
    achievements: [
      "-Desarrollo de páginas webs para visualizar información del sistema interno .",
      "He trabajado principalmente en el front-end, donde desarrollé una aplicación web que consume datos de una API interna. Esta aplicación permite consultar información esencial y clasificada de más de 100.000 socios activos a partir de su DNI, facilitando una visualización clara y organizada para los usuarios internos.",
      "También desarrollé un bot en Node.js que opera dentro de un canal de Discord corporativo. Este bot interpreta comandos con parámetros específicos y puede realizar acciones como actualizaciones o eliminaciones en la base de datos, generar reportes automáticos, adjuntar archivos y enviarlos por correo, o mostrar directamente la información solicitada en el chat.",
    ],
  },
  {
    company: "SportClub",
    location: "Buenos Aires, Argentina",
    position: "Administrador de Sistemas",
    period: "Nov 2015 - Dic 2023",
    achievements: [
      "- Soporte técnico N1/N2 para +80 sedes.",
      "- Mantenimiento de servidores y redes networking (instalación física y lógica).",
      "- Administración de bases de datos SQL Server y sistema de tickets interno.",
    ],
  },
  {
    company: "Positivo BGH",
    location: "Buenos Aires, Argentina",
    position: "Tecnico PostVenta",
    period: "Ene 2014 - Sept 2015",
    achievements: [
      "-Reparación de equipos de retail.",
      "-Testear hardware y software.",
      "-Desarmar totalmente un equipo para realizar repuestos.",
      "-Dar soporte a los services oficiales de la marca.",
    ],
  },
];

export const education = [
  {
    institution: "IFTS N ° 18",
    location: "CABA, Argentina",
    degree: "Tecnico Superior en Desarrollo de Software",
    period: "Mar 2022 - Jun 2026",
    achievements: [
      "El Técnico Superior en Desarrollo de Software estará capacitado para producir software, lo que comprende su diseño detallado, reutilización del software  existentes o programándolos enteramente, y verificación unitaria, así como su depuración, optimización y mantenimiento. Este técnico podrá desempeñarse en organizaciones de diversos tipos: empresas que realizan desarrollo de software por encargo de organizaciones locales o extranjeras, que proveen software junto con otros servicios de asesoramiento y consultoría, y, en menor número, que desarrollan sus propios productos de software para vender en el país o en el exterior",
    ],
  },
    {
    institution: "EEST N°1",
    location: "Buenos Aires, Argentina",
    degree: "Tecnico en Informatica",
    period: "Mar 2007 - Dic 2010",
    achievements: [
      "El Técnico en Informática Profesional y Personal es un graduado de nivel secundario técnico capacitado para instalar, mantener y configurar equipos, redes y software. Su perfil se centra en brindar soporte técnico, diagnosticar fallas y capacitar usuarios, actuando como nexo entre la tecnología y su uso eficiente en entornos personales o empresariales.",
    ],
  },
];
export const skills = {
  programmingLanguages: [
    "TypeScript",
    "JavaScript",
    "Python",
    "C++",

  ],
  frontendDevelopment: [

    "Reactjs",
    "Astro",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "MaterialUI",
    "Bootstrap"

  ],
  backendDevelopment: ["Nodejs", "Expressjs", "Django", "FastApi"],
  databaseAndStorage: ["SQL SERVER", "MongoDb", "MySQL", "SQL Lite", "Firebase"],
  cloudAndDevOps: ["AWS", "Google Cloud"],
  toolsAndServices: ["Clerk (Auth)", "Sanity (CMS)"],
};

export const projects = [
  {
    title: "Pinturerias Berro",
    github: "https://github.com/LeandroRossetti/TPFINAL-ROSSETTI-REACT",
    description: [
      "Es un proyecto de e-commerce sencillo que se utiliza para el curso de React en CoderHouse.",

      "La web lista varios productos de una pintureria y permite agregarlos a un carrito para simular una compra. Se utilizo almacenamiento online con Firebase para simular el stock y detalles de los productos.",
    ],
  },
  {
    title: "MicaTrainer",
    github: "https://github.com/LeandroRossetti/micastro",
    description: [
      "Desarrollo de Landing Page creado con Astro.",
      "Se utilizo TailwindCSS para dar estilo.",
      "Desarrollado para personal trainner para mostrar su trabajo y poder captar clientes y ventas.",
    ],
  },
];

export const awards = [
  {
    name: "Desarrollo FrontEnd React",
    issuer: "CoderHouse",
    date: "Feb 2024",
    type: "Internacional",
    position: "Second Place",
  },
  {
    name: "JavaScript",
    issuer: "CoderHouse",
    date: "Mar 2022",
    type: "Nacional",
    position: "Second Runner-up",
  },
  {
    name: "Desarrollo Web",
    issuer: "Coderhouse",
    date: "Jun 2021",
    type: "Nacional",
    position: "First Runner-up",
  },
  {
    name: "Argentina Programa",
    issuer: "Ministerio de Desarrollo Productivo",
    date: "Ene 2021",
    type: "Nacional",
    position: "First Prize",
  },
  {
    name: "Introducción a C#.NET",
    issuer: "EducacionIT",
    date: "Sep 2022",
    type: "Nacional",
    position: "Second Prize",
  },
];
