/*
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-app.js";
import {
  getDatabase,
  ref,
  update,
  onValue,
} from "https://www.gstatic.com/firebasejs/10.12.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDMqMR1VQjtzZQqqTUvPak0or8goZhQphk",
  authDomain: "bth-san-julian-e1397.firebaseapp.com",
  databaseURL: "https://bth-san-julian-e1397-default-rtdb.firebaseio.com",
  projectId: "bth-san-julian-e1397",
  storageBucket: "bth-san-julian-e1397.appspot.com",
  messagingSenderId: "236594009526",
  appId: "1:236594009526:web:471ae96b4d8164cef55d17",
  measurementId: "G-JX1ZPQE3NX",
};*/

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const updateEstudiante = (userId, value) => {
  const databaseName = document.title;
  const userRef = ref(database, `${databaseName}/${userId}`);

  update(userRef, { assistance: value })
    .then(() => { })
    .catch((error) => { });
};

const onListener = () => {
  const databaseName = document.title;
  const dataRef = ref(database, `${databaseName}`);
  onValue(dataRef, (snapshot) => {
    const data = snapshot.val();
    updateAssistance(data);
  });
};

const updateAssistance = (data) => {
  for (const key in data) {
    const estudiante = data[key];
    const assistancePuntual = document.querySelector(
      `[data-puntual="${key}"]`,
    );
    const assistanceAtrasado = document.querySelector(
      `[data-atrasado="${key}"]`,
    );

    if (assistanceAtrasado && assistancePuntual) {
      if (estudiante.assistance == "") {
        assistancePuntual.removeAttribute("checked");
        assistanceAtrasado.removeAttribute("checked");
      }

      if (estudiante.assistance == "P" && !assistancePuntual.checked) {
        assistancePuntual.checked = true;
      }

      if (estudiante.assistance == "A" && !assistanceAtrasado.checked) {
        assistanceAtrasado.checked = true;
      }
    }
  }
};

addEventListener("load", () => {
  const estudiantesHTML = document.querySelectorAll("[type='radio']");
  const estudiantes = Array.from(estudiantesHTML);

  estudiantes.forEach((estudiante) => {
    estudiante.addEventListener("change", (evt) => {
      const id = evt.target.getAttribute("data-id");
      const value = evt.target.value;
      updateEstudiante(id, value);
    });
  });

  onListener();
});
