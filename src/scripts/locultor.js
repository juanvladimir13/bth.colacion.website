/*import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.1/firebase-app.js";
import {
  getDatabase,
  ref,
  onValue,
  update,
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

    const checkedElement = document.getElementById(`data-checkbox-${key}`);
    if (checkedElement && checkedElement.checked !== estudiante.registered) {
      checkedElement.checked = estudiante.registered;
    }

    if (estudiante.registered) {
      const nombre = document.getElementById(`estudiante-nombre-${key}`);
      if (!nombre.classList.contains("estudiante-through"))
        nombre.classList.add("estudiante-through");
    }

    const onlineElement = document.querySelector(
      `[data-registered="${key}"]`,
    );

    if (onlineElement) {
      let className = "offline";
      if (estudiante.assistance == "P") {
        className = "online";
      }

      if (estudiante.assistance == "A") {
        className = "late";
      }

      const online = onlineElement.classList.item(1);
      if (online != className) {
        onlineElement.classList.remove("online", "offline", "late");
        onlineElement.classList.add(className);
      }
    }
  }
};

const updateRegistered = (userId, value) => {
  const databaseName = document.title;
  const userRef = ref(database, `${databaseName}/${userId}`);
  const $assitance = document.querySelector(`[data-registered="${userId}"]`);

  if ($assitance.classList.contains("online")) {
    update(userRef, { registered: value })
      .then(() => { })
      .catch((error) => {
        return false;
      });

    const nombre = document.getElementById(`estudiante-nombre-${userId}`);
    if (value) {
      if (!nombre.classList.contains("estudiante-through")) {
        nombre.classList.add("estudiante-through");
      }
      return true;
    } else {
      if (nombre.classList.contains("estudiante-through")) {
        nombre.classList.remove("estudiante-through");
      }
      return false;
    }
  }
  return false;
};

addEventListener("load", () => {
  const estudiantesHTML = document.querySelectorAll("[type='checkbox']");
  const estudiantes = Array.from(estudiantesHTML);

  estudiantes.forEach((estudiante) => {
    estudiante.addEventListener("change", (evt) => {
      const idKey = evt.target.getAttribute("id");
      const id = idKey.match(/\d+/)[0];
      const value = evt.target.checked;
      evt.target.checked = updateRegistered(id, value);
    });
  });

  onListener();
});
