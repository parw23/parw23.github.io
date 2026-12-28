// Aquí vive todo el texto de tu portafolio, en español (es) y en inglés (en).
// Cambia lo que está entre comillas y la página se actualiza sola.
// Si cambias algo en un idioma, recuerda cambiarlo también en el otro.

export const nombre = "Parwa Alagon";

// Lo que dejes vacío ("") no aparece en la página.
export const contacto = {
  correo: "parwa.alagon@utec.edu.pe",
  linkedin: "https://www.linkedin.com/in/parwa-alexandra-alagon-aguilar-61798a193/",
  github: "",
  cv: "",
};

// Fotos de los proyectos. Mientras estén vacías se ve un dibujo en su lugar.
// 1. Guarda la imagen en la carpeta public/fotos, por ejemplo robot.jpg.
// 2. Escribe aquí su ruta: "fotos/robot.jpg".
// Se ven mejor las imágenes horizontales, de unos 1200 x 600 píxeles.
export const fotos = {
  robot: "",
  direccion: "",
  almacen: "",
  actuador: "",
};

export const herramientas = [
  { es: "Diseño CAD", en: "CAD design", lista: "OnShape, Inventor, Fusion 360, SolidWorks" },
  { es: "Simulación", en: "Simulation", lista: "Ansys Fluent, Matlab" },
  { es: "Automatización", en: "Automation", lista: "LOGO! Soft Comfort, CADe SIMU" },
  { es: "Programación y datos", en: "Programming and data", lista: "Python, C++, HTML, R, Excel" },
];

export const textos = {
  es: {
    menu: { proyectos: "Proyectos", sobreMi: "Sobre mí", contacto: "Contacto" },
    portada: {
      titulo: "Estudiante de Ingeniería Mecánica en UTEC",
      presentacion:
        "Diseño, simulo y construyo mecanismos: desde un robot para masaje neonatal hasta la dirección de un vehículo de Shell Eco-marathon.",
      boton: "Ver proyectos",
      botonContacto: "Contacto",
      botonJarvis: "Habla con Jarvis",
      mecanismo: "Mueve el mecanismo de tijera",
    },
    proyectos: {
      titulo: "Proyectos y experiencia",
      lista: [
        {
          dibujo: "robot",
          nombre: "Robot para masaje neonatal",
          rol: "Prácticas de investigación, University of Alberta",
          fechas: "Diciembre 2025 a abril 2026",
          detalle: [
            "Definí los requisitos clínicos y mecánicos para automatizar el masaje a recién nacidos en cuidados intensivos.",
            "Desarrollé el modelo cinemático de un mecanismo de tijera con centro de movimiento remoto (RCM).",
            "Analicé sus singularidades y planteé una actuación por tendones para mitigarlas.",
            "Formulé la optimización matemática del diseño con criterios de rigidez.",
          ],
        },
        {
          dibujo: "direccion",
          nombre: "Dirección para Shell Eco-marathon",
          rol: "Líder de dirección, KON TEAM UTEC",
          fechas: "2024 a 2026",
          detalle: [
            "Representé al equipo en Brasil en 2024 y 2025, y pasamos la inspección técnica.",
            "Diseñé el sistema de dirección considerando desempeño y manufactura.",
            "Simulé los componentes críticos con análisis CFD.",
            "Lo fabriqué en aluminio y acero con corte láser, soldadura e impresión 3D.",
          ],
        },
        {
          dibujo: "almacen",
          nombre: "Plataforma web de materiales con IA",
          rol: "Prácticas en planificación de mantenimiento, Austral Group",
          fechas: "Abril a noviembre 2025",
          detalle: [
            "Desarrollé una plataforma web, asistida por IA, que verifica si los materiales están disponibles en almacén.",
            "Creé una macro que optimiza la programación del mantenimiento según personal, talleres y restricciones de planta.",
            "Apoyé la migración de SAP R/3 a SAP S/4HANA.",
          ],
        },
        {
          dibujo: "actuador",
          nombre: "Actuadores blandos",
          rol: "Asistencia de investigación, MicroBiorobotics Laboratory",
          fechas: "2024 a 2025",
          detalle: [
            "Caractericé actuadores neumáticos de nylon y TPU, evaluando su flexibilidad y desempeño mecánico.",
            "Diseñé e implementé un circuito con nitinol, una aleación con memoria de forma, para controlarlos.",
          ],
        },
      ],
      cursosTitulo: "Proyectos de curso",
      cursos: [
        ["Diseño y simulación de una prótesis de rodilla", "2024"],
        ["Automatización de una planta de conservas de atún", "2024"],
        ["Diseño de un intercambiador de calor", "2024"],
        ["Plan de mantenimiento de un sistema de bombeo", "2024"],
        ["Diseño y construcción de una bomba de ariete", "2024"],
        ["Construcción de un motor de flujo axial", "2023"],
      ],
    },
    sobreMi: {
      titulo: "Sobre mí",
      parrafos: [
        "Estudio Ingeniería Mecánica en UTEC, en Lima, donde estoy en el 10% superior de mi promoción. Antes estudié en el COAR Cusco e hice el Bachillerato Internacional.",
        "Me interesan el diseño mecánico, la manufactura, la automatización y el mantenimiento. Busco experiencias profesionales donde pueda aplicar lo que sé y seguir aprendiendo.",
        "También fundé Perú 360, llevé la tesorería de ASME UTEC, fui finalista en la Hackathon BCP y enseñé matemáticas.",
      ],
      herramientasTitulo: "Con qué trabajo",
      idiomas: ["Idiomas", "Español, inglés (B2)"],
      becasTitulo: "Becas y reconocimientos",
      becas: [
        ["Outstanding Visiting Researcher, FURCA, University of Alberta", "2026"],
        ["Beca Emerging Leaders in the Americas Program (ELAP)", "2025 a 2026"],
        ["Beca Integral de Tercios de UTEC", "Desde 2022"],
      ],
    },
    contacto: {
      titulo: "Conversemos",
      texto: "¿Tienes una práctica, un puesto o un proyecto en mente? Me encantará saber más.",
      cv: "Ver CV en PDF",
    },
  },

  en: {
    menu: { proyectos: "Projects", sobreMi: "About me", contacto: "Contact" },
    portada: {
      titulo: "Mechanical Engineering student at UTEC",
      presentacion:
        "I design, simulate and build mechanisms, from a neonatal massage robot to the steering of a Shell Eco-marathon vehicle.",
      boton: "See projects",
      botonContacto: "Contact",
      botonJarvis: "Talk to Jarvis",
      mecanismo: "Move the scissor mechanism",
    },
    proyectos: {
      titulo: "Projects and experience",
      lista: [
        {
          dibujo: "robot",
          nombre: "Neonatal massage robot",
          rol: "Research intern, University of Alberta",
          fechas: "December 2025 to April 2026",
          detalle: [
            "Defined the clinical and mechanical requirements for automating newborn massage in intensive care.",
            "Developed the kinematic model of a scissor-linkage mechanism with a remote center of motion (RCM).",
            "Analyzed its singularities and proposed tendon-driven actuation to mitigate them.",
            "Formulated the mathematical design optimization using stiffness criteria.",
          ],
        },
        {
          dibujo: "direccion",
          nombre: "Steering for Shell Eco-marathon",
          rol: "Steering Lead Engineer, KON TEAM UTEC",
          fechas: "2024 to 2026",
          detalle: [
            "Represented the team in Brazil in 2024 and 2025, where we passed the technical inspection.",
            "Designed the steering system around performance and manufacturing needs.",
            "Simulated critical components with CFD analysis.",
            "Built it in aluminum and steel using laser cutting, welding and 3D printing.",
          ],
        },
        {
          dibujo: "almacen",
          nombre: "AI-assisted materials platform",
          rol: "Maintenance planning intern, Austral Group",
          fechas: "April to November 2025",
          detalle: [
            "Developed an AI-assisted web platform that checks whether materials are available in the warehouse.",
            "Created a macro that optimizes maintenance scheduling around staff, workshops and plant constraints.",
            "Supported the migration from SAP R/3 to SAP S/4HANA.",
          ],
        },
        {
          dibujo: "actuador",
          nombre: "Soft actuators",
          rol: "Research assistant, MicroBiorobotics Laboratory",
          fechas: "2024 to 2025",
          detalle: [
            "Characterized nylon and TPU pneumatic actuators, assessing their flexibility and mechanical performance.",
            "Designed and implemented a circuit based on nitinol, a shape memory alloy, to control them.",
          ],
        },
      ],
      cursosTitulo: "Course projects",
      cursos: [
        ["Design and simulation of a knee prosthesis", "2024"],
        ["Automation of a tuna canning plant", "2024"],
        ["Design of a heat exchanger", "2024"],
        ["Maintenance plan for a pump system", "2024"],
        ["Design and construction of a hydraulic ram pump", "2024"],
        ["Construction of an axial flow motor", "2023"],
      ],
    },
    sobreMi: {
      titulo: "About me",
      parrafos: [
        "I study Mechanical Engineering at UTEC in Lima, Peru, where I rank in the top 10% of my class. Before that I attended COAR Cusco and completed the International Baccalaureate.",
        "I am interested in mechanical design, manufacturing, automation and maintenance. I am looking for professional experience where I can apply what I know and keep learning.",
        "I also founded Peru 360, served as treasurer of ASME UTEC, was a finalist in the BCP Hackathon and taught mathematics.",
      ],
      herramientasTitulo: "What I work with",
      idiomas: ["Languages", "Spanish, English (B2)"],
      becasTitulo: "Scholarships and honors",
      becas: [
        ["Outstanding Visiting Researcher, FURCA, University of Alberta", "2026"],
        ["Emerging Leaders in the Americas Program (ELAP) Scholarship", "2025 to 2026"],
        ["UTEC Thirds Integral Scholarship", "Since 2022"],
      ],
    },
    contacto: {
      titulo: "Let's talk",
      texto: "Do you have an internship, a job or a project in mind? I would love to hear about it.",
      cv: "View CV (PDF)",
    },
  },
};
