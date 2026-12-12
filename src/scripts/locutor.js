import {
  requireRoles,
  ROUTE_PERMISSIONS,
  subscribeToPath,
  updateData,
} from "@lib/firebase";

let initialized = false;

const updateAssistance = (data) => {
  if (!data) return;

  for (const key in data) {
    const estudiante = data[key];
    if (!estudiante) continue;

    const checkedElement = document.getElementById(`data-checkbox-${key}`);
    if (checkedElement && checkedElement.checked !== Boolean(estudiante.registered)) {
      checkedElement.checked = Boolean(estudiante.registered);
    }

    const nombre = document.getElementById(`estudiante-nombre-${key}`);
    if (nombre) {
      nombre.classList.toggle("estudiante-through", Boolean(estudiante.registered));
    }

    const onlineElement = document.querySelector(
      `[data-registered="${key}"]`,
    );

    if (onlineElement) {
      let className = "offline";
      if (estudiante.assistance === "P") {
        className = "online";
      } else if (estudiante.assistance === "A") {
        className = "late";
      }

      if (!onlineElement.classList.contains(className)) {
        onlineElement.classList.remove("online", "offline", "late");
        onlineElement.classList.add(className);
      }
    }
  }
};

const onListener = () => {
  const databaseName = document.title;
  subscribeToPath(
    databaseName,
    (data) => {
      updateAssistance(data);
    },
    (error) => {
      console.error("[Locutor] Error al escuchar Realtime Database:", error);
    },
  );
};

const updateRegistered = (userId, value) => {
  const databaseName = document.title;
  const assistanceEl = document.querySelector(`[data-registered="${userId}"]`);

  if (assistanceEl && assistanceEl.classList.contains("online")) {
    updateData(`${databaseName}/${userId}`, { registered: value }).catch(
      (error) => {
        console.error("[Locutor] Error al actualizar registro:", error);
      },
    );

    const nombre = document.getElementById(`estudiante-nombre-${userId}`);
    if (nombre) {
      nombre.classList.toggle("estudiante-through", Boolean(value));
    }
    return Boolean(value);
  }

  return false;
};

const initLocutor = () => {
  if (initialized) return;
  initialized = true;

  const checkboxes = document.querySelectorAll("[type='checkbox']");
  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", (evt) => {
      const target = evt.target;
      const idKey = target.getAttribute("id");
      const match = idKey ? idKey.match(/\d+/) : null;
      if (!match) return;

      const id = match[0];
      const value = target.checked;
      target.checked = updateRegistered(id, value);
    });
  });

  onListener();
};

const startLocutorGuard = () => {
  const loadingEl = document.getElementById("locutor-loading");
  const contentEl = document.getElementById("locutor-content");

  requireRoles(ROUTE_PERMISSIONS.locutor, {
    redirectTo: "/admin",
    onAuthorized: () => {
      if (loadingEl) loadingEl.hidden = true;
      if (contentEl) contentEl.hidden = false;
      initLocutor();
    },
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startLocutorGuard, { once: true });
} else {
  startLocutorGuard();
}
