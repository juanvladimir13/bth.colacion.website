import type { IEspecialidad, IDocenteEspecialidad, IDocentes, UnidadEducativa, IEstudiantes } from "@datatypes/datatypes";

export const ESPECIALIDADES: IEspecialidad[] = [
  { id: 1, nombre: 'SISTEMAS INFORMÁTICOS', title: 'sistemas-informaticos', cantidadTitulados: 121, estudiantes: 363 },
  { id: 6, nombre: 'MECÁNICA AUTOMOTRIZ', title: 'mecanica', cantidadTitulados: 96, estudiantes: 313 },
  { id: 5, nombre: 'GASTRONOMÍA', title: 'gastronomia', cantidadTitulados: 99, estudiantes: 314 },
  { id: 7, nombre: 'TEXTILES Y CONFECCIONES', title: 'textiles', cantidadTitulados: 47, estudiantes: 166 },
  { id: 3, nombre: 'CONTADURÍA GENERAL', title: 'contaduria', cantidadTitulados: 49, estudiantes: 184 },
  { id: 2, nombre: 'CONSTRUCCIÓN CIVIL', title: 'construccion', cantidadTitulados: 25, estudiantes: 102 },
  { id: 4, nombre: 'ELECTRÓNICA', title: 'electronica', cantidadTitulados: 51, estudiantes: 150 },
];

export const UNIDADES_EDUCATIVAS: UnidadEducativa[] = [
  { nombre: '12 DE ABRIL', estudiantes: 154 },
  { nombre: 'CNL. CIRO MEALLA', estudiantes: 286 },
  { nombre: 'DARÍO MAYSER', estudiantes: 40 },
  { nombre: 'EL PROGRESO', estudiantes: 76 },
  { nombre: 'ELIZARDO PÉREZ', estudiantes: 20 },
  { nombre: 'ENRIQUE DE OSSO III', estudiantes: 281 },
  { nombre: 'GUILLERMO JORDÁN', estudiantes: 208 },
  { nombre: 'JOSÉ DAVID BERRIOS', estudiantes: 136 },
  { nombre: 'JUAN CARLOS BARRIENTOS PÉREZ', estudiantes: 169 },
  { nombre: 'PATUJÚ', estudiantes: 124 },
  { nombre: 'SANTA CLARA', estudiantes: 68 }
];

export const DOCENTE_ESPECIALIDAD: IDocenteEspecialidad[] = [
  {
    id: 1,
    especialidad: 'SISTEMAS INFORMÁTICOS',
    docentes: [
      { id: 1, nombre: "Lic. Luis Edmundo Mamani Paredez", paralelo: "A" },
      { id: 2, nombre: "Lic. Elias Belmonte Chauca", paralelo: "B" },
      { id: 3, nombre: "Lic. Silvina Mayerlin Velasquez Gutierrez", paralelo: "C" },
      { id: 4, nombre: "Ing. Juan Vladimir Ramirez Flores", paralelo: "D" },
      { id: 5, nombre: "Lic. Juan Martinez Mamani", paralelo: "E" },
    ],
  },
  {
    id: 2,
    especialidad: 'CONSTRUCCIÓN CIVIL',
    docentes: [
      { id: 6, nombre: "Lic. Richard Vasquez Pérez", paralelo: "A" }
    ],
  },
  {
    id: 3,
    especialidad: 'CONTADURÍA GENERAL',
    docentes: [
      { id: 7, nombre: "Lic. Luis Rimberto Yelma Cisneros", paralelo: "A" },
      { id: 8, nombre: "Lic. Martha Colque Ali", paralelo: "B" }
    ],
  },
  {
    id: 4,
    especialidad: 'ELECTRÓNICA',
    docentes: [
      { id: 9, nombre: "Lic. Favio Esteban Suárez Pizarro", paralelo: "A" },
      { id: 10, nombre: "Ing. Juan Marco Uño Cruz", paralelo: "B" }
    ],
  },
  {
    id: 5,
    especialidad: 'GASTRONOMÍA',
    docentes: [
      { id: 11, nombre: "Lic. Dorcas Villarpando Diaz", paralelo: "A" },
      { id: 12, nombre: "Lic. Arminda Albis Calizaya", paralelo: "B" },
      { id: 13, nombre: "Lic. Carla Patricia Palenque Cazón", paralelo: "C" },
      { id: 14, nombre: "Lic. Esther Tarifa Tarifa", paralelo: "D" }
    ],
  },
  {
    id: 6,
    especialidad: 'MECÁNICA AUTOMOTRIZ',
    docentes: [
      { id: 15, nombre: "Lic. Ismael Zuna Condori", paralelo: "A" },
      { id: 16, nombre: "Lic. Wilber Calderón Vallejos", paralelo: "B" },
      { id: 17, nombre: "Tec. Felipe Gonzales Condori", paralelo: "C" },
      { id: 18, nombre: "Tec. Rider Ramirez Alfonzo", paralelo: "D" }
    ],
  },
  {
    id: 7,
    especialidad: 'TEXTILES Y CONFECCIONES',
    docentes: [
      { id: 19, nombre: "Lic. Roberto Guaranca Tinta", paralelo: "A" },
      { id: 20, nombre: "Lic. Marizol Segovia Cazón", paralelo: "B" },
    ],
  },
];

export const DOCENTES: IDocentes[] = [
  {
    id: 1,
    especialidad: 'SISTEMAS INFORMÁTICOS',
    docentes: [
      "Lic. Eleuteria Rocha León",
      "Lic. Maritza Huallpa",
      "Lic. Elias Belmonte Chauca",
      "Lic. Silvina Mayerlin Velasquez Gutierrez",
      "Ing. Juan Vladimir Ramirez Flores",
      "Lic. Juan Martinez Mamani",
      "<strong>Coordinador</strong>",
      "Lic. Luis Edmundo Mamani Paredez",
    ],
  },
  {
    id: 2,
    especialidad: 'CONSTRUCCIÓN CIVIL',
    docentes: [
      "Lic. Wilber Castro",
      "Lic. Yolanda Flores Bejarano",
      "<strong>Coordinador</strong>",
      "Lic. Richard Vasquez Pérez",
    ],
  },
  {
    id: 3,
    especialidad: 'CONTADURÍA GENERAL',
    docentes: [
      "Lic. Teófilo Gabriel Camiño Santos",
      "Lic. Luis Rimberto Yelma Cisneros",
      "Lic. Martha Colque Ali",
      "Lic. Pablo Vargas Duran",
      "<strong>Coordinador</strong>",
      "Lic. Pablo Vargas Duran",
    ],
  },
  {
    id: 4,
    especialidad: 'ELECTRÓNICA',
    docentes: [
      "Tec. Fanny Landivar Burgos",
      "Ing. Juan Marco Uño Cruz",
      "<strong>Coordinador</strong>",
      "Lic. Favio Esteban Suárez Pizarro",
    ],
  },
  {
    id: 5,
    especialidad: 'GASTRONOMÍA',
    docentes: [
      "Lic. Rosell Adela Segovia Ramos",
      "Lic. Fidel E. Zabaleta Nina Choque",
      "Lic. Arminda Albis Calizaya",
      "Lic. Carla Patricia Palenque Cazón",
      "Lic. Esther Tarifa Tarifa",
      "<strong>Coordinador</strong>",
      "Lic. Dorcas Villarpando Diaz",
    ],
  },
  {
    id: 6,
    especialidad: 'MECÁNICA AUTOMOTRIZ',
    docentes: [
      "Lic. Ruben Mamani Azurduy",
      "Tec. Alexander Mamani Pachuri",
      "Lic. Wilber Calderón Vallejos",
      "Tec. Felipe Gonzales Condori",
      "Tec. Rider Ramirez Alfonzo",
      "<strong>Coordinador</strong>",
      "Lic. Ismael Zuna Condori",
    ],
  },
  {
    id: 7,
    especialidad: 'TEXTILES Y CONFECCIONES',
    docentes: [
      "Lic. Florinda Rodríguez Vargas",
      "Lic. Marizol Segovia Cazón",
      "<strong>Coordinador</strong>",
      "Lic. Roberto Guaranca Tinta",
    ],
  },
];

export const ESTUDIANTES: IEstudiantes[] = [
  { id: 6, estudiantes: [{ "id": 1, "nombre": "Apaza Choque Mayda", "ue": "12 De Abril" }, { "id": 2, "nombre": "Arroyo Caceres Marioli", "ue": "Juan Carlos Barrientos Perez" }, { "id": 3, "nombre": "Barja Renteria Alex Sandro", "ue": "Guillermo Jordan" }, { "id": 4, "nombre": "Braga Vaca Luany", "ue": "Cnl. Ciro Mealla" }, { "id": 5, "nombre": "Carmona Luna Yilmavys Agustina", "ue": "Enrique de Osso III" }, { "id": 6, "nombre": "Chaira Quispe Vidmar", "ue": "Santa Clara" }, { "id": 7, "nombre": "Condori Castillo Luis", "ue": "Enrique de Osso III" }, { "id": 8, "nombre": "Cruz Huarachi Sulma Maribel", "ue": "Santa Clara" }, { "id": 9, "nombre": "Flores Aycahuara Sergio", "ue": "Patuju" }, { "id": 10, "nombre": "Flores Calizaya Yessica", "ue": "Guillermo Jordan" }, { "id": 11, "nombre": "Gonzales Andrade Jhork Wilmar", "ue": "Guillermo Jordan" }, { "id": 12, "nombre": "Huarachi Carey Jesus David", "ue": "Santa Clara" }, { "id": 13, "nombre": "Mamani Layme Silveria", "ue": "Juan Carlos Barrientos Perez" }, { "id": 14, "nombre": "Mamani Villegas Lea", "ue": "Santa Clara" }, { "id": 15, "nombre": "Muñoz Claros Remberto", "ue": "Patuju" }, { "id": 16, "nombre": "Ortega Mancilla Yenifer Dayana", "ue": "Guillermo Jordan" }, { "id": 17, "nombre": "Pacsi Quecaña Grober Rolando", "ue": "Enrique de Osso III" }, { "id": 18, "nombre": "Placencia Copa Ervin Yandel", "ue": "Enrique de Osso III" }, { "id": 19, "nombre": "Quispe Guzman Jhon Maicoll", "ue": "Cnl. Ciro Mealla" }, { "id": 20, "nombre": "Rivera Camacho Javier", "ue": "Cnl. Ciro Mealla" }, { "id": 21, "nombre": "Vallejos Guevara Jhonn Jhenrri", "ue": "Guillermo Jordan" }, { "id": 22, "nombre": "Villalta Chaurara Priscila", "ue": "Patuju" }, { "id": 23, "nombre": "Zambrana Aucachi David", "ue": "Santa Clara" }, { "id": 24, "nombre": "Choque Gutierrez Luis Edwin", "ue": "Patuju" }, { "id": 25, "nombre": "Montes Mosquera Elizabeth", "ue": "Jose David Berrios" }] },
  { id: 1, estudiantes: [{ "id": 1, "nombre": "Alvez Lino Yamil", "ue": "Cnl. Ciro Mealla" }, { "id": 2, "nombre": "Belmonte Bernal Joel David", "ue": "Cnl. Ciro Mealla" }, { "id": 3, "nombre": "Belzu Duran Yasmin", "ue": "Cnl. Ciro Mealla" }, { "id": 4, "nombre": "Carrillo Moscoso Juninho Fernan", "ue": "Cnl. Ciro Mealla" }, { "id": 5, "nombre": "Chaparro Uscamayta Jelen", "ue": "Cnl. Ciro Mealla" }, { "id": 6, "nombre": "Claros Cortez Luciana", "ue": "Cnl. Ciro Mealla" }, { "id": 7, "nombre": "Coa Ovando Carlos Manuel", "ue": "Cnl. Ciro Mealla" }, { "id": 8, "nombre": "Condo Cari Gonzalo", "ue": "Cnl. Ciro Mealla" }, { "id": 9, "nombre": "Coronado Condo Jhesenia", "ue": "Cnl. Ciro Mealla" }, { "id": 10, "nombre": "Cruz Gonzales Jose Carlos", "ue": "Cnl. Ciro Mealla" }, { "id": 11, "nombre": "Cuba Tiain Karla Patricia", "ue": "Cnl. Ciro Mealla" }, { "id": 12, "nombre": "Cueto Cassio Ruben Basilio", "ue": "Cnl. Ciro Mealla" }, { "id": 13, "nombre": "Diaz Ibarra Victor Hugo", "ue": "Cnl. Ciro Mealla" }, { "id": 14, "nombre": "Duran Fajardo Brenda Dayana", "ue": "Cnl. Ciro Mealla" }, { "id": 15, "nombre": "Huaranca Huaranca Franco", "ue": "Cnl. Ciro Mealla" }, { "id": 16, "nombre": "Ibarra Mamani Daniel", "ue": "Cnl. Ciro Mealla" }, { "id": 17, "nombre": "Mamani Ruiz Nardy Liset", "ue": "Cnl. Ciro Mealla" }, { "id": 18, "nombre": "Olivera Cartagena Reiner Alexis", "ue": "Cnl. Ciro Mealla" }, { "id": 19, "nombre": "Pereira Morales Oliver", "ue": "Guillermo Jordan" }, { "id": 20, "nombre": "Plata Moirenda Araceli", "ue": "Cnl. Ciro Mealla" }, { "id": 21, "nombre": "Quintanilla Ayllon Mauricio", "ue": "Cnl. Ciro Mealla" }, { "id": 22, "nombre": "Ramos Guasace Juan Pedro", "ue": "Cnl. Ciro Mealla" }, { "id": 23, "nombre": "Ramos Lopez Maria Elizabeth", "ue": "Guillermo Jordan" }, { "id": 24, "nombre": "Vargas Vera Robert Alan", "ue": "Cnl. Ciro Mealla" }, { "id": 25, "nombre": "Valencia Cartagena Rister", "ue": "Cnl. Ciro Mealla" }] },
  {
    id: 2, estudiantes: [
      { "id": 26, "nombre": "Abrego Montalvan Angel Daniel", "ue": "Santa Clara" }, { "id": 27, "nombre": "Cabral Rodriguez Jhon Maikol", "ue": "Santa Clara" }, { "id": 28, "nombre": "Caceres Choque Orlando", "ue": "Cnl. Ciro Mealla" }, { "id": 29, "nombre": "Canqui Gamarra Brenda Paola", "ue": "Cnl. Ciro Mealla" }, { "id": 30, "nombre": "Colque Velasquez Noelia", "ue": "Cnl. Ciro Mealla" }, { "id": 31, "nombre": "Fernandez Carmona Ricardo Martin", "ue": "Cnl. Ciro Mealla" }, { "id": 32, "nombre": "Ledezma Almanza Jhoel Angel", "ue": "Cnl. Ciro Mealla" }, { "id": 33, "nombre": "Mamani Barboza Milenka", "ue": "Cnl. Ciro Mealla" }, { "id": 34, "nombre": "Martinez Mamani Jhoseth Adailton", "ue": "Cnl. Ciro Mealla" }, { "id": 35, "nombre": "Orellana Condori Jose Luis", "ue": "Cnl. Ciro Mealla" }, { "id": 36, "nombre": "Peñaranda Zeballos Ana Miley", "ue": "Cnl. Ciro Mealla" }, { "id": 37, "nombre": "Poiqui Hurtado Dayana Belen", "ue": "Cnl. Ciro Mealla" }, { "id": 38, "nombre": "Ramos Copa Nicolas", "ue": "Cnl. Ciro Mealla" }, { "id": 39, "nombre": "Rosales Quispe Paula Ariane", "ue": "Cnl. Ciro Mealla" }, { "id": 40, "nombre": "Villca Alvarado Kevin Alfredo", "ue": "Cnl. Ciro Mealla" }, { "id": 41, "nombre": "Villca Cruz Erika Quedy", "ue": "Cnl. Ciro Mealla" }, { "id": 42, "nombre": "Yucra Cruz Lizet", "ue": "Cnl. Ciro Mealla" }, { "id": 43, "nombre": "Colque Samudio Caleb Braian", "ue": "El Progreso" }, { "id": 44, "nombre": "Huallpa Fajardo Yakelin", "ue": "El Progreso" }, { "id": 45, "nombre": "Melgar Melgar Lilian", "ue": "Patuju" }, { "id": 46, "nombre": "Quecaña Vargas Carla", "ue": "Patuju" }, { "id": 47, "nombre": "Colque Llavera Liseth", "ue": "Cnl. Ciro Mealla" }, { "id": 48, "nombre": "Mendoza Gutierrez Eneli", "ue": "Cnl. Ciro Mealla" }, { "id": 49, "nombre": "Peñaranda Paco Camila Lisbeth", "ue": "Cnl. Ciro Mealla" }
    ]
  },
  {
    id: 3, estudiantes: [
      { "id": 50, "nombre": "Alvarado Sejas Aylen Yenedit", "ue": "Enrique de Osso III" }, { "id": 51, "nombre": "Arias Campos Sindy Paola", "ue": "Enrique de Osso III" }, { "id": 52, "nombre": "Bazan Barboza Salome", "ue": "Enrique de Osso III" }, { "id": 53, "nombre": "Bernal Gutierrez Mayli Dayana", "ue": "Enrique de Osso III" }, { "id": 54, "nombre": "Copa Tupa Sebastian", "ue": "Enrique de Osso III" }, { "id": 55, "nombre": "Copagira Coila Luis Fernando", "ue": "Enrique de Osso III" }, { "id": 56, "nombre": "Davalos Paz Dioney Eduardo", "ue": "Enrique de Osso III" }, { "id": 57, "nombre": "Enriquez Filigrana Yenedy", "ue": "Enrique de Osso III" }, { "id": 58, "nombre": "Freudenthal Flores Luis Gustavo", "ue": "Enrique de Osso III" }, { "id": 59, "nombre": "Mamani Copa Maria Nela", "ue": "Enrique de Osso III" }, { "id": 60, "nombre": "Medrano Guzman Francini Odalis", "ue": "Enrique de Osso III" }, { "id": 61, "nombre": "Meriles Tito Danner", "ue": "Enrique de Osso III" }, { "id": 62, "nombre": "Montaño Condori Said", "ue": "Enrique de Osso III" }, { "id": 63, "nombre": "Patzi Peñaranda Abigail", "ue": "Enrique de Osso III" }, { "id": 64, "nombre": "Porcel Morales Franklin", "ue": "Enrique de Osso III" }, { "id": 65, "nombre": "Quispe Hidalgo Anderson", "ue": "Enrique de Osso III" }, { "id": 66, "nombre": "Quispe Portuguez Cinthia", "ue": "Enrique de Osso III" }, { "id": 67, "nombre": "Quispe Torrico Nathalia", "ue": "Enrique de Osso III" }, { "id": 68, "nombre": "Ramirez Jacome Cristhian", "ue": "Enrique de Osso III" }, { "id": 69, "nombre": "Ramos Quispe Alvaro Ali", "ue": "Enrique de Osso III" }, { "id": 70, "nombre": "Saucedo Flores Milenka Daylene", "ue": "Enrique de Osso III" }, { "id": 71, "nombre": "Serrano Sarabia Josue David", "ue": "Enrique de Osso III" }, { "id": 72, "nombre": "Trigo Sanchez Isabel", "ue": "Enrique de Osso III" }, { "id": 73, "nombre": "Tupa Martinez Genesis Noelia", "ue": "Enrique de Osso III" }, { "id": 74, "nombre": "Ortega David", "ue": "Santa Clara" }
    ]
  },
  {
    id: 4, estudiantes: [
      { "id": 75, "nombre": "Alegre Estevez Anayely", "ue": "Patujú" }, { "id": 76, "nombre": "Alejandro Santos Yuliza", "ue": "Patujú" }, { "id": 77, "nombre": "Arancibia Mamani Arminda Vanesa", "ue": "Patujú" }, { "id": 78, "nombre": "Arauz Montero Dariana", "ue": "Enrique de Osso III" }, { "id": 79, "nombre": "Ayala Rivera Ana Cristina", "ue": "Patujú" }, { "id": 80, "nombre": "Benavidez Quispe Janet", "ue": "12 de Abril" }, { "id": 81, "nombre": "Calderon Masias Ivan Alejandro", "ue": "12 de Abril" }, { "id": 82, "nombre": "Chura Guzman Cely Mar", "ue": "Enrique de Osso III" }, { "id": 83, "nombre": "Chura Guzman Lyz Mayte", "ue": "Enrique de Osso III" }, { "id": 84, "nombre": "Colque Melendres Jose Ruben", "ue": "Patujú" }, { "id": 85, "nombre": "Cuba Choque Samuel", "ue": "Patujú" }, { "id": 86, "nombre": "Flores Sejas Luis Gustavo", "ue": "Enrique de Osso III" }, { "id": 87, "nombre": "Guerrero Vidaurre Mayerlin", "ue": "Patujú" }, { "id": 88, "nombre": "Heredia Ortiz Luis Hector", "ue": "Patujú" }, { "id": 89, "nombre": "Jancko Valdivia Oliver", "ue": "12 de Abril" }, { "id": 90, "nombre": "Mamani Morales Leidy Jeraldine", "ue": "Jose David Berrios" }, { "id": 91, "nombre": "Maras Rojas Yaquelin Estefani", "ue": "Patujú" }, { "id": 92, "nombre": "Nogales Condori Triniti Araceli", "ue": "Enrique de Osso III" }, { "id": 93, "nombre": "Pacsi Sossa Yessenia", "ue": "12 de Abril" }, { "id": 94, "nombre": "Perez Rea Yilda Arleth", "ue": "Patujú" }, { "id": 95, "nombre": "Prado Salazar Ivan Matias", "ue": "Enrique de Osso III" }, { "id": 96, "nombre": "Ramos Copa Henry", "ue": "Patujú" }, { "id": 97, "nombre": "Sandoval Paredes Jose Luis", "ue": "Guillermo Jordán" }, { "id": 98, "nombre": "Tejerina Soliz Eunise", "ue": "12 de Abril" }, { "id": 99, "nombre": "Uzeda Condori Elizabeth", "ue": "12 de Abril" }
    ]
  },
  {
    id: 5, estudiantes: [

      { "id": 100, "nombre": "Bautista Arrosti Luis", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 101, "nombre": "Canavire Ramirez Karina", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 102, "nombre": "Cruz Ramos Cristian", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 103, "nombre": "Cuba Mamani Seli", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 104, "nombre": "Fernandez Carvajal Lizet", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 105, "nombre": "Jimenez Mosua Samira", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 106, "nombre": "Mena Barrientos Enrrique", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 107, "nombre": "Montaño Seña Mary Bella", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 108, "nombre": "Moscoso Mostasero Sindel Mariel", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 109, "nombre": "Sullca Condori Vladimir", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 110, "nombre": "Vicente Urista Alexander", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 111, "nombre": "Aramayo Ochoa Hector", "ue": "Guillermo Jordán" }, { "id": 112, "nombre": "Filigrana Quiroga Alexander", "ue": "Guillermo Jordán" }, { "id": 113, "nombre": "Jimenez Arroyo Cristian", "ue": "Guillermo Jordán" }, { "id": 114, "nombre": "Martinez Veliz Elvis", "ue": "Guillermo Jordán" }, { "id": 115, "nombre": "Peñaloza Prado Mari Leydi", "ue": "Guillermo Jordán" }, { "id": 116, "nombre": "Renjifo Pinto Sheila Brigitte", "ue": "Guillermo Jordán" }, { "id": 117, "nombre": "Romero Chumira Carlos Enrique", "ue": "Guillermo Jordán" }, { "id": 118, "nombre": "Sanchez Garcia Paola", "ue": "Guillermo Jordán" }, { "id": 119, "nombre": "Sipe Vargas Delmira", "ue": "Guillermo Jordán" }, { "id": 120, "nombre": "Chavez Semo Maria Dely", "ue": "Jose David Berrios" }, { "id": 121, "nombre": "Gutierrez Catorceno Franz Rolfsen", "ue": "Jose David Berrios" }
    ]
  },

  {
    id: 7,
    estudiantes: [{ "id": 1, "nombre": "Aldana Peñaranda Maria Del Carmen", "ue": "Enrique de Osso III" }, { "id": 2, "nombre": "Barra Kala Anahi", "ue": "Enrique de Osso III" }, { "id": 3, "nombre": "Escalante Vaca Morelia", "ue": "Enrique de Osso III" }, { "id": 4, "nombre": "Flores Alvarez Angelica", "ue": "Enrique de Osso III" }, { "id": 5, "nombre": "Llampa Pinto Maria Fernanda", "ue": "Enrique de Osso III" }, { "id": 6, "nombre": "Mamani Choque Davinia", "ue": "Enrique de Osso III" }, { "id": 7, "nombre": "Renjifo Lopez Neidy Ariane", "ue": "Enrique de Osso III" }, { "id": 8, "nombre": "Rojas Colque Alvaro", "ue": "Enrique de Osso III" }, { "id": 9, "nombre": "Salazar Ovario Cielo Sarahi", "ue": "Enrique de Osso III" }, { "id": 10, "nombre": "Vale Mercado Brenda Lynn", "ue": "Enrique de Osso III" }, { "id": 11, "nombre": "Chaurara Sanchez Herilin", "ue": "Patujú" }, { "id": 12, "nombre": "Fernandez Puma Luz Esmeralda", "ue": "Patujú" }, { "id": 13, "nombre": "Gonzales Arancibia Delicia", "ue": "Patujú" }, { "id": 14, "nombre": "Pedraza Ayala Ariana", "ue": "Patujú" }, { "id": 15, "nombre": "Ramos Viruez Estefania", "ue": "Patujú" }, { "id": 16, "nombre": "Retamoso Itorrez Yersi", "ue": "Patujú" }, { "id": 17, "nombre": "Zabaleta Condori Heidy Liliana", "ue": "El Progreso" }, { "id": 18, "nombre": "Cardenas Mamani Elizabeth", "ue": "Santa Clara" }, { "id": 19, "nombre": "Duran Morales Viviana", "ue": "Santa Clara" }, { "id": 20, "nombre": "Ramos Colque Fidel", "ue": "Santa Clara" }, { "id": 21, "nombre": "Tapia Ochoa Juan Yamil", "ue": "Santa Clara" }, { "id": 22, "nombre": "Menchaca Flores Paola Khaterin", "ue": "12 De Abril" }, { "id": 23, "nombre": "Zola Leon Edwin", "ue": "12 De Abril" }, { "id": 24, "nombre": "Meneces Garcia Gladys", "ue": "Patujú" }, { "id": 25, "nombre": "Leon Castillo Leidy Sara", "ue": "Santa Clara" }, { "id": 26, "nombre": "Rodriguez Limberg", "ue": "Santa Clara" }]
  },
  {
    id: 8,
    estudiantes: [
      { "id": 27, "nombre": "Copa Camiño Evelin", "ue": "El Progreso" }, { "id": 28, "nombre": "Castro Tirado Leydi", "ue": "Jose David Berrios" }, { "id": 29, "nombre": "Heredia Cuestas Marisabel", "ue": "Jose David Berrios" }, { "id": 30, "nombre": "Mico Araca Lisbeth", "ue": "Jose David Berrios" }, { "id": 31, "nombre": "Terrazas Tejerina Eliane", "ue": "Jose David Berrios" }, { "id": 32, "nombre": "Cardenas Palenque Yohana", "ue": "Guillermo Jordan" }, { "id": 33, "nombre": "Castro Torrez Celeste Mariam", "ue": "Guillermo Jordan" }, { "id": 34, "nombre": "Condori Alizar Ruddy", "ue": "Guillermo Jordan" }, { "id": 35, "nombre": "Cruz Garnica Maria Nikol", "ue": "Guillermo Jordan" }, { "id": 36, "nombre": "Herrera Sullka Maricel", "ue": "Guillermo Jordan" }, { "id": 37, "nombre": "Janco Cori Ayde", "ue": "Guillermo Jordan" }, { "id": 38, "nombre": "Rojas Quinteros Maria Isabel", "ue": "Guillermo Jordan" }, { "id": 39, "nombre": "Villca Camacho Arazely", "ue": "Guillermo Jordan" }, { "id": 40, "nombre": "Azurduy Romero Luis Carlos", "ue": "Juan Carlos Barrientos" }, { "id": 41, "nombre": "Callacopa Medina Arminda", "ue": "Juan Carlos Barrientos" }, { "id": 42, "nombre": "Colque Cisneros Yuleidy", "ue": "Juan Carlos Barrientos" }, { "id": 43, "nombre": "Gutierrez Zapata Yony", "ue": "Juan Carlos Barrientos" }, { "id": 44, "nombre": "Iraipi Zarate Keli Wendi", "ue": "Juan Carlos Barrientos" }, { "id": 45, "nombre": "Martinez Gutierrez Saray", "ue": "Juan Carlos Barrientos" }, { "id": 46, "nombre": "Oilo Vargas Lizeth", "ue": "Juan Carlos Barrientos" }, { "id": 47, "nombre": "Reyes Cuba Jhisel", "ue": "Juan Carlos Barrientos" }, { "id": 48, "nombre": "Choque Rios Maria Soledad", "ue": "Juan Carlos Barrientos" }, { "id": 49, "nombre": "Maraza Ortiz Desire Denise", "ue": "Guillermo Jordan" }
    ]
  },
  {
    id: 9,
    estudiantes: [{ "id": 1, "nombre": "Cesari Masai Fernando", "ue": "Cnl. Ciro Mealla" }, { "id": 2, "nombre": "Flores Zarate Laura Andrea", "ue": "Cnl. Ciro Mealla" }, { "id": 3, "nombre": "Garcia Serrano Roly", "ue": "Cnl. Ciro Mealla" }, { "id": 4, "nombre": "Huaylla Flores Jose Daniel", "ue": "Cnl. Ciro Mealla" }, { "id": 5, "nombre": "Moreira Caceres Mariela Eva", "ue": "Cnl. Ciro Mealla" }, { "id": 6, "nombre": "Copa Rojas Max", "ue": "12 De Abril" }, { "id": 7, "nombre": "Cruz Vargas Ilver Grover", "ue": "12 De Abril" }, { "id": 8, "nombre": "Laime Salazar Brandon", "ue": "12 De Abril" }, { "id": 9, "nombre": "Aiza Muruchi Efrain", "ue": "Juan Carlos Barrientos" }, { "id": 10, "nombre": "Condori Clemente Marcelo Matias", "ue": "Juan Carlos Barrientos" }, { "id": 11, "nombre": "Orpeza Telera Guillermo", "ue": "Juan Carlos Barrientos" }, { "id": 12, "nombre": "Palacios Alvarado Brissa Lilibeth", "ue": "Juan Carlos Barrientos" }, { "id": 13, "nombre": "Piuca Gutierrez Alex", "ue": "Juan Carlos Barrientos" }, { "id": 14, "nombre": "Rivera Menacho Henry Maycol", "ue": "Juan Carlos Barrientos" }, { "id": 15, "nombre": "Zarate Jucumari Nayive", "ue": "Juan Carlos Barrientos" }, { "id": 16, "nombre": "Guardia Supayabe Marioli", "ue": "Patuju" }, { "id": 17, "nombre": "Hinojosa Rivera Maribel", "ue": "Patuju" }, { "id": 18, "nombre": "Montoya Zurita Efrain", "ue": "Patuju" }, { "id": 19, "nombre": "Tiaqui Mamani Alberth", "ue": "Patuju" }, { "id": 20, "nombre": "Arias Rojas Carlos Daniel", "ue": "Santa Clara" }, { "id": 21, "nombre": "Fernandez Santos Beymar", "ue": "Santa Clara" }, { "id": 22, "nombre": "Saygua Vargas Gaston", "ue": "Santa Clara" }, { "id": 23, "nombre": "Yomeye Saucedo Marco Antonio", "ue": "Guillermo Jordan" }, { "id": 24, "nombre": "Gutiérrez Quispe Moisés", "ue": "El Progreso" }, { "id": 25, "nombre": "Rojas Flores Brighith Nail", "ue": "Santa Clara" }, { "id": 26, "nombre": "Yucra Llaveta Ricardo", "ue": "Juan Carlos Barrientos" }]
  },
  {
    id: 10,
    estudiantes: [{ "id": 27, "nombre": "Prado Llanos Yoselin", "ue": "12 De Abril" }, { "id": 28, "nombre": "Villanueva Cerrogrande Adrian", "ue": "12 De Abril" }, { "id": 29, "nombre": "Carrasco Catary Leonel", "ue": "Cnl. Ciro Mealla" }, { "id": 30, "nombre": "Flores Yelma Alexander", "ue": "Cnl. Ciro Mealla" }, { "id": 31, "nombre": "Martinez Gary", "ue": "Cnl. Ciro Mealla" }, { "id": 32, "nombre": "Puma Aymuro Froilan", "ue": "Cnl. Ciro Mealla" }, { "id": 33, "nombre": "Copa Garcia Eliezer", "ue": "El Progreso" }, { "id": 34, "nombre": "Huarina Adan Erwin", "ue": "Enrique De Osso Iii" }, { "id": 35, "nombre": "Vega Muñoz Erland Russel", "ue": "Enrique de Osso III" }, { "id": 36, "nombre": "Villamil Castillo Leonel", "ue": "Enrique de Osso III" }, { "id": 37, "nombre": "Alvis Pedraza Gabriel", "ue": "Guillermo Jordán" }, { "id": 38, "nombre": "Cabrera Cruz Yosiney Rocio", "ue": "Guillermo Jordán" }, { "id": 39, "nombre": "Flores Flores Pedro", "ue": "Guillermo Jordán" }, { "id": 40, "nombre": "Gonzales Higueras Nancy", "ue": "Guillermo Jordán" }, { "id": 41, "nombre": "Tarifa Palacios Celeste Dalmira", "ue": "Guillermo Jordán" }, { "id": 42, "nombre": "Bravo Condori Ruth Solemi", "ue": "Jose David Berrios" }, { "id": 43, "nombre": "Cahuana Aguilar Reinaldo", "ue": "Jose David Berrios" }, { "id": 44, "nombre": "Colque Herrera Jose Manuel", "ue": "Jose David Berrios" }, { "id": 45, "nombre": "Flores Jachacollo Jhenifer", "ue": "Jose David Berrios" }, { "id": 46, "nombre": "Garcia Ignacio Luis Gabriel", "ue": "Jose David Berrios" }, { "id": 47, "nombre": "Ruiz Falon Liz Jaden Patricia", "ue": "Jose David Berrios" }, { "id": 48, "nombre": "Vedia Torrico Richard", "ue": "Jose David Berrios" }, { "id": 49, "nombre": "Gomez Mostacedo Rhoy Riki", "ue": "Juan Carlos Barrientos Peréz" }, { "id": 50, "nombre": "Gonzales Urzagaste Luis Diego", "ue": "Patujú" }, { "id": 51, "nombre": "Rodriguez Blanco Rafael", "ue": "Patujú" }]
  },
  { id: 11, estudiantes: [{ "id": 1, "nombre": "Peñaranda Paco Laura Yolanda", "ue": "Cnl. Ciro Mealla" }, { "id": 2, "nombre": "Terrazas Velarde Dafne Jhuleisy", "ue": "Cnl. Ciro Mealla" }, { "id": 3, "nombre": "Banegas Cruz Juan De Dios", "ue": "Cnl. Ciro Mealla" }, { "id": 4, "nombre": "Poma Ochoa Lisandra", "ue": "Cnl. Ciro Mealla" }, { "id": 5, "nombre": "Chiri Huanca Hector", "ue": "Patuju" }, { "id": 6, "nombre": "Quispe Mamani Nadia Nathaly", "ue": "Cnl. Ciro Mealla" }, { "id": 7, "nombre": "Condo Contreras Mariela", "ue": "Cnl. Ciro Mealla" }, { "id": 8, "nombre": "Montero Trujillo Lianet", "ue": "Cnl. Ciro Mealla" }, { "id": 9, "nombre": "Roca Rosas Alejandra", "ue": "Cnl. Ciro Mealla" }, { "id": 10, "nombre": "Torrez Montero Carolina", "ue": "Patuju" }, { "id": 11, "nombre": "Seron Seron Silvia Eugenia", "ue": "Patuju" }, { "id": 12, "nombre": "Leon Estrada Mariluz", "ue": "Cnl. Ciro Mealla" }, { "id": 13, "nombre": "Rodriguez Mamani Anahi Briseyda", "ue": "Cnl. Ciro Mealla" }, { "id": 14, "nombre": "Chauca Llavera Abigail", "ue": "Cnl. Ciro Mealla" }, { "id": 15, "nombre": "Vasquez Arias Jhosvania", "ue": "Cnl. Ciro Mealla" }, { "id": 16, "nombre": "Quispe Prado Oliver", "ue": "Guillermo Jordan" }, { "id": 17, "nombre": "Renteria Choque Juan Cristobal", "ue": "Cnl. Ciro Mealla" }, { "id": 18, "nombre": "Blanco Villalba Silvia", "ue": "Patuju" }, { "id": 19, "nombre": "Salva Choque Maria Yanet", "ue": "Cnl. Ciro Mealla" }, { "id": 20, "nombre": "Maija Lopez Alejandra", "ue": "Patuju" }, { "id": 21, "nombre": "Tinuco Chiri Noelia", "ue": "Patuju" }, { "id": 22, "nombre": "Guerrero Rengifo Yosselin", "ue": "Cnl. Ciro Mealla" }, { "id": 23, "nombre": "Ticona Ramos Yesenia", "ue": "Cnl. Ciro Mealla" }, { "id": 24, "nombre": "Salvatierra Escalante Jorge Samuel", "ue": "Cnl. Ciro Mealla" }, { "id": 25, "nombre": "Yan Carla Sausedo Molina", "ue": "Patuju" }] },
  { id: 12, estudiantes: [{ "id": 26, "nombre": "Guizada Fernandez Jhessenia", "ue": "El Progreso" }, { "id": 27, "nombre": "Camara Tintilay Elias", "ue": "El Progreso" }, { "id": 28, "nombre": "Roman Padilla Erika", "ue": "El Progreso" }, { "id": 29, "nombre": "Lopez Ibarra Ruth Neyda", "ue": "El Progreso" }, { "id": 30, "nombre": "Daza Sardina Laura Alejandra", "ue": "El Progreso" }, { "id": 31, "nombre": "Fernandez Pumari Ana Yamile", "ue": "El Progreso" }, { "id": 32, "nombre": "Socaño Garcia Abigail Celeste", "ue": "El Progreso" }, { "id": 33, "nombre": "Leon Choque Hilda", "ue": "Enrique de Osso III" }, { "id": 34, "nombre": "Llanos Vaca Monserrath", "ue": "Enrique de Osso III" }, { "id": 35, "nombre": "Soleto Yuco Selina", "ue": "Enrique de Osso III" }, { "id": 36, "nombre": "Sejas Ledezma Araceli", "ue": "Enrique de Osso III" }, { "id": 37, "nombre": "Mordagon Mamani Claudia Andrea", "ue": "Enrique de Osso III" }, { "id": 38, "nombre": "Candia Nogales Abril", "ue": "Enrique de Osso III" }, { "id": 39, "nombre": "Herrera Siles Selena", "ue": "Jose David Berrios" }, { "id": 40, "nombre": "Jancko Chura Avigail", "ue": "Jose David Berrios" }, { "id": 41, "nombre": "Arce Flores Cintia", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 42, "nombre": "Cabrera Gonzales Erik Bejamin", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 43, "nombre": "Tarqui Huaranca Kelly", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 44, "nombre": "Barba Campos Daniel", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 45, "nombre": "Villegas Alfonzo Kely Yessica", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 46, "nombre": "Chucata Taboada Abigail Ester", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 47, "nombre": "Quispe Caseres Ayelin Banina", "ue": "Juan Carlos Barrientos Pérez" }, { "id": 48, "nombre": "Almazan Pacheco Aracely Gisel", "ue": "12 De Abril" }, { "id": 49, "nombre": "Almazan Huaylla Nilda", "ue": "Enrique de Osso III" }] },
  {
    id: 13, estudiantes: [
      { "id": 50, "nombre": "Choque Calle Sheila Lissi", "ue": "Enrique de Osso III" }, { "id": 51, "nombre": "Nova Flores Maria Jose", "ue": "Enrique de Osso III" }, { "id": 52, "nombre": "Zambrana Diaz Daniela", "ue": "Enrique de Osso III" }, { "id": 53, "nombre": "Herrera Otiz Yanel Dayani", "ue": "Enrique de Osso III" }, { "id": 54, "nombre": "Pachuri Santos Kamily", "ue": "Enrique de Osso III" }, { "id": 55, "nombre": "Aguirre Cuenca Maria Belen", "ue": "Enrique de Osso III" }, { "id": 56, "nombre": "Jerez Ayala Carla Lorena", "ue": "Enrique de Osso III" }, { "id": 57, "nombre": "Eve Aguilera Andrea", "ue": "Enrique de Osso III" }, { "id": 58, "nombre": "Barbosa Barba Erik Jesus", "ue": "Enrique de Osso III" }, { "id": 59, "nombre": "Campos Arancibia Mario Francisco", "ue": "Enrique de Osso III" }, { "id": 60, "nombre": "Candia Paz Rodrigo", "ue": "Enrique de Osso III" }, { "id": 61, "nombre": "Aguilera Novoa Raiza Suseth", "ue": "Juan Carlos Barrientos" }, { "id": 62, "nombre": "Bravo Aguirre José Fernando", "ue": "Enrique de Osso III" }, { "id": 63, "nombre": "Copa Zurita José Luis", "ue": "Enrique de Osso III" }, { "id": 64, "nombre": "Negrete Garcia Maria Fernanda", "ue": "Enrique de Osso III" }, { "id": 65, "nombre": "Masabi Fernández Adrianhe", "ue": "Enrique de Osso III" }, { "id": 66, "nombre": "Ramos Arce Lizzie Marisel", "ue": "Enrique de Osso III" }, { "id": 67, "nombre": "Gil Escalante Carolina Fernanda", "ue": "Enrique de Osso III" }, { "id": 68, "nombre": "Vaca Picha Najheli", "ue": "Enrique de Osso III" }, { "id": 69, "nombre": "Coraite Ruiz Richel", "ue": "Enrique de Osso III" }, { "id": 70, "nombre": "Quispe Ochoa Anali", "ue": "Enrique de Osso III" }, { "id": 71, "nombre": "Arenas Maldonado Nathali Wendy", "ue": "Enrique de Osso III" }, { "id": 72, "nombre": "Sanchez Lopez Nikol", "ue": "Enrique de Osso III" }, { "id": 73, "nombre": "Moreira Jimenez Hamri Germayoly", "ue": "Enrique de Osso III" }, { "id": 74, "nombre": "Colque Rios Daney Pilar", "ue": "Enrique de Osso III" }
    ]
  },
  {
    id: 14, estudiantes: [

      { "id": 75, "nombre": "Vargas Lara Mayerli", "ue": "Guillermo Jordan" }, { "id": 76, "nombre": "Bejarano Cortez Mayerlin", "ue": "Guillermo Jordan" }, { "id": 77, "nombre": "Solis Añez Katherin", "ue": "Guillermo Jordan" }, { "id": 78, "nombre": "Rodriguez Nuñez Yosselin", "ue": "Enrique de Osso III" }, { "id": 79, "nombre": "Encinas Cruz Dainer", "ue": "12 De Abril" }, { "id": 80, "nombre": "Huaylla Calderon Pablo", "ue": "12 De Abril" }, { "id": 81, "nombre": "Torrez Baltazar Yessica", "ue": "12 De Abril" }, { "id": 82, "nombre": "Sequeli Chijo Grimelia Anahi", "ue": "12 De Abril" }, { "id": 83, "nombre": "Jorge Torrejon Juan David", "ue": "Enrique de Osso III" }, { "id": 84, "nombre": "Dorado Chacon Erika", "ue": "12 De Abril" }, { "id": 85, "nombre": "Bustamante Cruz Aracely Dayana", "ue": "12 De Abril" }, { "id": 86, "nombre": "Condori Sequeli Kendy Mileydi", "ue": "12 De Abril" }, { "id": 87, "nombre": "Cespedez Torrico Lu Esmeralda", "ue": "Guillermo Jordan" }, { "id": 88, "nombre": "Valencia Paracta Jemni Fer", "ue": "12 De Abril" }, { "id": 89, "nombre": "Saavedra Condo Sandra", "ue": "12 De Abril" }, { "id": 90, "nombre": "Peredo Masibi Katerin", "ue": "12 De Abril" }, { "id": 91, "nombre": "Choque Andrade Luis Brayan", "ue": "Guillermo Jordan" }, { "id": 92, "nombre": "Cardozo Villarpando Marinel", "ue": "Guillermo Jordan" }, { "id": 93, "nombre": "Pajari Quena Luis Mario", "ue": "Guillermo Jordan" }, { "id": 94, "nombre": "Baltazar Campos Danny", "ue": "Guillermo Jordan" }, { "id": 95, "nombre": "Araca Benavidez Eva Mary", "ue": "12 De Abril" }, { "id": 96, "nombre": "Ibarra Masias Neonilda", "ue": "12 De Abril" }, { "id": 97, "nombre": "Mendoza Olivera Raul Fernando", "ue": "12 De Abril" }, { "id": 98, "nombre": "Gonzales Condori Abigail", "ue": "Guillermo Jordan" }, { "id": 99, "nombre": "Choque Pairo Arely", "ue": "12 De Abril" }
    ]
  },
  { id: 15, estudiantes: [{ "id": 1, "nombre": "Aillon Choque Juan Gabriel", "ue": "Cnl. Ciro Mealla" }, { "id": 2, "nombre": "Ajiji Vaca Gilberto Carlos", "ue": "Cnl. Ciro Mealla" }, { "id": 3, "nombre": "Ala Cuba David Alberto", "ue": "Cnl. Ciro Mealla" }, { "id": 4, "nombre": "Aruquipa Choque Alfredo", "ue": "Cnl. Ciro Mealla" }, { "id": 5, "nombre": "Caba Melendres Fredy", "ue": "Cnl. Ciro Mealla" }, { "id": 6, "nombre": "Caceres Chaparro Dawin", "ue": "Cnl. Ciro Mealla" }, { "id": 7, "nombre": "Caceres Huaylla Edson Diego", "ue": "Cnl. Ciro Mealla" }, { "id": 8, "nombre": "Chaparro Uscamayta Franklin", "ue": "Cnl. Ciro Mealla" }, { "id": 9, "nombre": "Colque Mamani Reily Franco", "ue": "12 De Abril" }, { "id": 10, "nombre": "Cuestas Caceres Jhonatan Samir", "ue": "Cnl. Ciro Mealla" }, { "id": 11, "nombre": "Cururo Balcazar Franco", "ue": "Cnl. Ciro Mealla" }, { "id": 12, "nombre": "Flores Escalante Jose Luis", "ue": "Cnl. Ciro Mealla" }, { "id": 13, "nombre": "Gallinate Mamani Ramon", "ue": "Cnl. Ciro Mealla" }, { "id": 14, "nombre": "Gutierrez Peñaranda Beymar", "ue": "Cnl. Ciro Mealla" }, { "id": 15, "nombre": "Hurtado Ibarra Luis Miguel", "ue": "Cnl. Ciro Mealla" }, { "id": 16, "nombre": "Maldonado Caceres Carlos Daniel", "ue": "Cnl. Ciro Mealla" }, { "id": 17, "nombre": "Mamani Mamani Jerald Rodrigo", "ue": "Cnl. Ciro Mealla" }, { "id": 18, "nombre": "Mamani Saygua Diego Rodrigo", "ue": "Cnl. Ciro Mealla" }, { "id": 19, "nombre": "Marino Santos Sheila Yanina", "ue": "Cnl. Ciro Mealla" }, { "id": 20, "nombre": "Montero Choque Abraham", "ue": "Cnl. Ciro Mealla" }, { "id": 21, "nombre": "Nuñez Arenas Edgar", "ue": "Cnl. Ciro Mealla" }, { "id": 22, "nombre": "Salazar Aymuro Erwin", "ue": "Cnl. Ciro Mealla" }, { "id": 23, "nombre": "Vela Roque Darwin", "ue": "Cnl. Ciro Mealla" }, { "id": 24, "nombre": "Villca Villca Kevin", "ue": "Cnl. Ciro Mealla" }, { "id": 25, "nombre": "Zuna Diaz Brayan", "ue": "Cnl. Ciro Mealla" }] },
  { id: 16, estudiantes: [{ "id": 26, "nombre": "Aldana Putare Alexader", "ue": "Enrique de Osso III" }, { "id": 27, "nombre": "Arenas Leon Brayan", "ue": "Enrique de Osso III" }, { "id": 28, "nombre": "Avila Huari Maria Isabel", "ue": "Patuju" }, { "id": 29, "nombre": "Ayala Aramayo Juan Angel", "ue": "Enrique de Osso III" }, { "id": 30, "nombre": "Calderon Yepez Ferddy", "ue": "Enrique de Osso III" }, { "id": 31, "nombre": "Cruz Rivera Amibael Rodrigo", "ue": "El Progreso" }, { "id": 32, "nombre": "Fernandez Ribera Jhon Pedro", "ue": "Enrique de Osso III" }, { "id": 33, "nombre": "Guevara Meza Leonel", "ue": "Enrique de Osso III" }, { "id": 34, "nombre": "Gutierrez Zelaya Nicolas", "ue": "Enrique de Osso III" }, { "id": 35, "nombre": "Janko Lopez Edi Lover Bradt", "ue": "Enrique de Osso III" }, { "id": 36, "nombre": "Janko Piuca Pablo", "ue": "Jose David Berrios" }, { "id": 37, "nombre": "Lira Nina Fidel Kevin", "ue": "Enrique de Osso III" }, { "id": 38, "nombre": "Narvaez Amador Yhailton Clever", "ue": "Enrique de Osso III" }, { "id": 39, "nombre": "Narvaez Eizaguirre Silder", "ue": "Enrique de Osso III" }, { "id": 40, "nombre": "Orias Padilla Luis David", "ue": "Enrique de Osso III" }, { "id": 41, "nombre": "Palomero Bautista Alex Alberto", "ue": "Enrique de Osso III" }, { "id": 42, "nombre": "Porcel Morales Frans", "ue": "Enrique de Osso III" }, { "id": 43, "nombre": "Puma Rodriguez Rodrigo", "ue": "Enrique de Osso III" }, { "id": 44, "nombre": "Puma Rodriguez Shait Alain", "ue": "Enrique de Osso III" }, { "id": 45, "nombre": "Sardina Chaurara Fabio Junior", "ue": "El Progreso" }, { "id": 46, "nombre": "Uriona Roque Fernando", "ue": "Enrique de Osso III" }, { "id": 47, "nombre": "Vargas Lupaty Clider", "ue": "Enrique de Osso III" }, { "id": 48, "nombre": "Vargas Perez Carlos", "ue": "Enrique de Osso III" }, { "id": 49, "nombre": "Villegas Choquevillca Jose David", "ue": "Enrique de Osso III" }, { "id": 50, "nombre": "Yampa Ceron Alberto", "ue": "Enrique de Osso III" }, { "id": 51, "nombre": "Yucra Valencia David", "ue": "Enrique de Osso III" }] },
  { id: 17, estudiantes: [{ "id": 52, "nombre": "Alcibia Medrano Maximiliano", "ue": "Guillermo Jordan" }, { "id": 53, "nombre": "Aquino Torrez Jose Armando", "ue": "Santa Clara" }, { "id": 54, "nombre": "Arredondo Charupa Luz Andrea", "ue": "Guillermo Jordan" }, { "id": 55, "nombre": "Camposperez Oscar Daniel", "ue": "Guillermo Jordan" }, { "id": 56, "nombre": "Castro Escobar Alvaro", "ue": "Guillermo Jordan" }, { "id": 57, "nombre": "Chura Serrano Ronal", "ue": "Guillermo Jordan" }, { "id": 58, "nombre": "Condori Gusman Limber", "ue": "Guillermo Jordan" }, { "id": 59, "nombre": "Contreras Reynaga Josue Ricardo", "ue": "Guillermo Jordan" }, { "id": 60, "nombre": "Cuenca Perez Bismark Daniel", "ue": "Guillermo Jordan" }, { "id": 61, "nombre": "Delgadillo Huayhua Yeison Denzel", "ue": "Guillermo Jordan" }, { "id": 62, "nombre": "Felipe Tangara Nestor", "ue": "Santa Clara" }, { "id": 63, "nombre": "Flores Mamani Beimar", "ue": "Guillermo Jordan" }, { "id": 64, "nombre": "Gallardo Toro Ronaldiñho", "ue": "Guillermo Jordan" }, { "id": 65, "nombre": "Gonsales Ramirez Nehemias Alexander", "ue": "Guillermo Jordan" }, { "id": 66, "nombre": "Laime Tiaqui Albaro Olvis", "ue": "Santa Clara" }, { "id": 67, "nombre": "Miranda Cruz Natanael", "ue": "Guillermo Jordan" }, { "id": 68, "nombre": "Molle Garcia Bladimir", "ue": "12 De Abril" }, { "id": 69, "nombre": "Murillo Escalante Alexandre", "ue": "Guillermo Jordan" }, { "id": 70, "nombre": "Pary Cruz Josue Kevin", "ue": "Guillermo Jordan" }, { "id": 71, "nombre": "Puma Ayza Josue Joel", "ue": "12 De Abril" }, { "id": 72, "nombre": "Puma Llanos Ronald", "ue": "Guillermo Jordan" }, { "id": 73, "nombre": "Villarroel Morales Alex", "ue": "Guillermo Jordan" }, { "id": 74, "nombre": "Vilte Perez Diego", "ue": "Guillermo Jordan" }] },
  {
    id: 18, estudiantes: [
      { "id": 75, "nombre": "Acuña Cayo Isaias", "ue": "Jose David Berrios" }, { "id": 76, "nombre": "Bogolla Condori Ruben Ezequel", "ue": "Juan Carlos Barrientos Perez" }, { "id": 77, "nombre": "Bustillo Llaveta Jhon Rimber", "ue": "Jose David Berrios" }, { "id": 78, "nombre": "Choque Flores David", "ue": "El Progreso" }, { "id": 79, "nombre": "Choque Ireño Ronaldo", "ue": "Guillermo Jordan" }, { "id": 80, "nombre": "Galindo Parada Frank", "ue": "Patuju" }, { "id": 81, "nombre": "Garcia Colque Brayan", "ue": "Jose David Berrios" }, { "id": 82, "nombre": "Guerra Ortiz Leonel Duban", "ue": "Jose David Berrios" }, { "id": 83, "nombre": "Herrera Siles Franco", "ue": "Jose David Berrios" }, { "id": 84, "nombre": "Hilera Andrade Gabriel", "ue": "Juan Carlos Barrientos Perez" }, { "id": 85, "nombre": "Lopez Socaño José Luis", "ue": "Patuju" }, { "id": 86, "nombre": "Loza Arias Roger Martin", "ue": "Guillermo Jordan" }, { "id": 87, "nombre": "Mendo Mendo Milton", "ue": "Patuju" }, { "id": 88, "nombre": "Mollo Ramos Gabriel", "ue": "Juan Carlos Barrientos Perez" }, { "id": 89, "nombre": "Montero Rojas Deybi Rodrigo", "ue": "Jose David Berrios" }, { "id": 90, "nombre": "Mora Diego Waldo", "ue": "Patuju" }, { "id": 91, "nombre": "Pachacopa Rodriguez Oscar", "ue": "Jose David Berrios" }, { "id": 92, "nombre": "Pedraza Tomicha Franklin", "ue": "Patuju" }, { "id": 93, "nombre": "Pinedo Saniso Juan Rene", "ue": "Patuju" }, { "id": 94, "nombre": "Quiroga Aceituno Guimer Hadid", "ue": "Jose David Berrios" }, { "id": 95, "nombre": "Rojas Cabezas Richar", "ue": "12 De Abril" }, { "id": 96, "nombre": "Zelaya Alberto Elieser", "ue": "Cnl. Ciro Mealla" }
    ]
  },
  { id: 19, estudiantes: [{ "id": 1, "nombre": "Arriague Rodriguez Reyna Noelia", "ue": "Jose David Berrios" }, { "id": 2, "nombre": "Espinoza Ramos Maribel", "ue": "Jose David Berrios" }, { "id": 3, "nombre": "Chambi Mamani Daiana Milene", "ue": "Jose David Berrios" }, { "id": 4, "nombre": "Perez Alegria Mirian", "ue": "Jose David Berrios" }, { "id": 5, "nombre": "Balcera Fernandez Sonia", "ue": "Jose David Berrios" }, { "id": 6, "nombre": "Villalobos Araca Misaeli", "ue": "Jose David Berrios" }, { "id": 7, "nombre": "Puma Mico Claudia", "ue": "Jose David Berrios" }, { "id": 8, "nombre": "Herboso Almanza Anyeli", "ue": "Jose David Berrios" }, { "id": 9, "nombre": "Zarate Merida Yhenny", "ue": "Jose David Berrios" }, { "id": 10, "nombre": "Ari Conde Brenda Karol", "ue": "12 De Abril" }, { "id": 11, "nombre": "Calla Ramos Denilson", "ue": "12 De Abril" }, { "id": 12, "nombre": "Gil Chamo Carla Patricia", "ue": "12 De Abril" }, { "id": 13, "nombre": "Vidal Robles Damarys", "ue": "Cnl. Ciro Mealla" }, { "id": 14, "nombre": "Mendez Moreno Soraida", "ue": "Cnl. Ciro Mealla" }, { "id": 15, "nombre": "Arancibia Cardozo Marisol", "ue": "Cnl. Ciro Mealla" }, { "id": 16, "nombre": "Orosco Gonzales Marvin", "ue": "Cnl. Ciro Mealla" }, { "id": 17, "nombre": "Choque Montero Yoselin", "ue": "Cnl. Ciro Mealla" }, { "id": 18, "nombre": "Maximo Ayala Yordina", "ue": "Patuju" }, { "id": 19, "nombre": "Saavedra Caba Jhon Efrain", "ue": "Guilemo Jordan" }, { "id": 20, "nombre": "Copa Chambi Selena", "ue": "Santa Clara" }, { "id": 21, "nombre": "Castillo Subia Mary Liz", "ue": "Santa Clara" }] },
  {
    id: 20, estudiantes: [
      { "id": 22, "nombre": "Algarañaz Jimenez Jhorgely", "ue": "Juan Carlos Barriento Pérez" }, { "id": 23, "nombre": "Castro Aguirre Yessica Yosselin", "ue": "Juan Carlos Barriento Pérez" }, { "id": 24, "nombre": "Choque Mansilla Victoria Argentina", "ue": "Juan Carlos Barriento Pérez" }, { "id": 25, "nombre": "Colque Quispe Shirley Yuliza", "ue": "Juan Carlos Barriento Pérez" }, { "id": 26, "nombre": "Flores Vedia Liz Jhaneth", "ue": "Juan Carlos Barriento Pérez" }, { "id": 27, "nombre": "Guaman Mayta Bryan Kevin", "ue": "Juan Carlos Barriento Pérez" }, { "id": 28, "nombre": "Huanaco Camacho Jorge Luis", "ue": "Juan Carlos Barriento Pérez" }, { "id": 29, "nombre": "Llaveta Condori Edemir Beymar", "ue": "Juan Carlos Barriento Pérez" }, { "id": 30, "nombre": "Maturano Jimenez Alexander", "ue": "Juan Carlos Barriento Pérez" }, { "id": 31, "nombre": "Pinto Mamani Juanito", "ue": "Juan Carlos Barriento Pérez" }, { "id": 32, "nombre": "Yucra Mamani Mary Luz", "ue": "Juan Carlos Barriento Pérez" }, { "id": 33, "nombre": "Laura Qyuipe Deysi", "ue": "Juan Carlos Barriento Pérez" }, { "id": 34, "nombre": "Pibo Rocha Eldy", "ue": "Juan Carlos Barriento Pérez" }, { "id": 35, "nombre": "Juaniquina Cuestas Yosselin", "ue": "El Progreso" }, { "id": 36, "nombre": "Rios Quecaña Helen", "ue": "El Progreso" }, { "id": 37, "nombre": "Rodriguez Fernandez Nayeli Abigail", "ue": "El Progreso" }, { "id": 38, "nombre": "Sanchez Gutierrez Nelsy", "ue": "El Progreso" }, { "id": 39, "nombre": "Tango Mallon Araceli", "ue": "El Progreso" }, { "id": 40, "nombre": "Flores Quiñones Maria Esther", "ue": "Guillermo Jordán" }, { "id": 41, "nombre": "Zurita Fernandez Zulma", "ue": "Guillermo Jordán" }, { "id": 42, "nombre": "Choque Ibarra Heidy", "ue": "Guillermo Jordán" }, { "id": 43, "nombre": "Lopez Tintaya Nilda", "ue": "Guillermo Jordán" }, { "id": 44, "nombre": "Castillo Reyes Ana Kelly", "ue": "Santa Clara" }, { "id": 45, "nombre": "Colque Horellana Rosalia", "ue": "Santa Clara" }, { "id": 46, "nombre": "Rodriguez Medina Jhissel", "ue": "Santa Clara" }, { "id": 47, "nombre": "Sejas Cervantes Maricel", "ue": "Enrique de Osso III" }
    ]
  },
];

export const PROGRAMA_ESPECIAL: string[] = [
  'Ingreso de los flamantes egresados por carreras y <strong>entrega de Títulos a Nivel Técnico Medio</strong>',
  'Ingreso del <strong>Estandarte del Módulo Tecnológico Productivo San Julián</strong> por la estudiante Katerin Solís Añez',
  '<strong>Himno Nacional</strong> coro general del Estado Plurinacional de Bolivia',
  'Palabras a cargo del <strong>MSc. Elías Rodríguez Delgado</strong> <i>Director del Módulo Tecnológico Productivo San Julián</i>',
  'Himno al departamento de <strong>Santa Cruz</strong>',
  'Entrega de estandarte a cargo de la estudiante <i>Katerin Solís Añez</i>, a la <strong>mejor estudiante de la Pre Promoción</strong>, la estudiante <i>Estefany Arantxa Chiliquinga Cruz</i>',
  'Palabras a cargo de la <i>Junta Distrital de padres de familia</i> del distrito San Julián <strong>Sr. Daniel Sánchez</strong>',
  'Palabras a cargo del <i>Presidente del Concejo Municipal</i> <strong>Ing. Nelson Almendras Colque</strong>',
  'Palabras de despedida a cargo de la estudiante <strong>Katerin Solís Añez</strong>',
  'Entrega de recuerdo a las autoridades por los coordinadores de las diferentes carreras',
  'Palabras a cargo del <strong>Lic. Willy Calderón Coca</strong>, <i>Honorable Alcalde Municipal de San Julián</i>',
  'Palabras de circunstancia a cargo del <i>Director Distrital de San Julián</i>, <strong>Lic. José Luis Gil Chávez</strong>',
  'Palabras a cargo de la <i>Sub-Directora de Educación Regular</i>, <strong>Lic. Claudia Mariana Arispe Román</strong>',
  'Palabras a cargo de la <i>Viceministra de Educación Alternativa y Especial</i>, <strong>MSc. Viviana Mamani Laura</strong>',
  '<strong>Brindis de Honor</strong> a cargo del <i>Lic. Roberto Guaranca Tinta</i>',
  'Desconcentración del estandarte',
  'Canción de despedida y desconcentración',
];