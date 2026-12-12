import {
  getAuthErrorMessage,
  requireRoles,
  ROUTE_PERMISSIONS,
  subscribeToPath,
  updateData,
} from "@lib/firebase";

let initialized = false;
let dbKey = "";
const syncedRegistered = new Map();

const showFeedback = (message) => {
  const el = document.getElementById("locutor-feedback");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
};

const clearFeedback = () => {
  const el = document.getElementById("locutor-feedback");
  if (!el) return;
  el.textContent = "";
  el.hidden = true;
};

const applyRegisteredState = (userId, isRegistered) => {
  const checkedElement = document.getElementById(`data-checkbox-${userId}`);
  if (checkedElement) {
    checkedElement.checked = Boolean(isRegistered);
  }

  const nombre = document.getElementById(`estudiante-nombre-${userId}`);
  if (nombre) {
    nombre.classList.toggle("estudiante-through", Boolean(isRegistered));
  }
};

const updateAssistance = (data) => {
  const snapshot = data ?? {};
  const statusBadges = document.querySelectorAll("[data-registered]");

  statusBadges.forEach((onlineElement) => {
    const key = onlineElement.getAttribute("data-registered");
    if (!key) return;

    const estudiante = snapshot[key];
    const isRegistered = Boolean(estudiante?.registered);
    syncedRegistered.set(key, isRegistered);
    applyRegisteredState(key, isRegistered);

    let className = "offline";
    if (estudiante?.assistance === "P") {
      className = "online";
    } else if (estudiante?.assistance === "A") {
      className = "late";
    }

    if (!onlineElement.classList.contains(className)) {
      onlineElement.classList.remove("online", "offline", "late");
      onlineElement.classList.add(className);
    }
  });
};

const onListener = () => {
  if (!dbKey) return;
  subscribeToPath(
    dbKey,
    (data) => {
      clearFeedback();
      updateAssistance(data);
    },
    (error) => {
      console.error("[Locutor] Error al escuchar Realtime Database:", error);
      showFeedback(getAuthErrorMessage(error));
    },
  );
};

const updateRegistered = (userId, value) => {
  if (!dbKey) return false;
  clearFeedback();

  const assistanceEl = document.querySelector(`[data-registered="${userId}"]`);
  const isPresent =
    assistanceEl &&
    (assistanceEl.classList.contains("online") || assistanceEl.classList.contains("late"));

  // Permite desmarcar siempre para no dejar registros bloqueados; marcar exige presencia (P o A).
  if (!value || isPresent) {
    const previousValue = syncedRegistered.get(userId) ?? false;
    applyRegisteredState(userId, value);

    updateData(`${dbKey}/${userId}`, { registered: Boolean(value) })
      .then(() => {
        syncedRegistered.set(userId, Boolean(value));
      })
      .catch((error) => {
        console.error("[Locutor] Error al actualizar registro:", error);
        applyRegisteredState(userId, previousValue);
        showFeedback(getAuthErrorMessage(error));
      });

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
  dbKey = contentEl?.dataset.dbKey ?? "";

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
