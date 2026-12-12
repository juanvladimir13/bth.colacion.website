import {
  getAuthErrorMessage,
  requireRoles,
  ROUTE_PERMISSIONS,
  subscribeToPath,
  updateData,
} from "@lib/firebase";

let initialized = false;
let dbKey = "";
const syncedAssistance = new Map();

const showFeedback = (message) => {
  const el = document.getElementById("control-feedback");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
};

const clearFeedback = () => {
  const el = document.getElementById("control-feedback");
  if (!el) return;
  el.textContent = "";
  el.hidden = true;
};

const applyAssistanceToRadios = (userId, value) => {
  const assistancePuntual = document.querySelector(`[data-puntual="${userId}"]`);
  const assistanceAtrasado = document.querySelector(`[data-atrasado="${userId}"]`);
  if (!assistancePuntual || !assistanceAtrasado) return;

  assistancePuntual.checked = value === "P";
  assistanceAtrasado.checked = value === "A";
};

const updateEstudiante = (userId, value) => {
  if (!dbKey) return;
  clearFeedback();

  const previousValue = syncedAssistance.get(userId) ?? "";
  updateData(`${dbKey}/${userId}`, { assistance: value })
    .then(() => {
      syncedAssistance.set(userId, value);
    })
    .catch((error) => {
      console.error("[Control] Error al actualizar asistencia:", error);
      applyAssistanceToRadios(userId, previousValue);
      showFeedback(getAuthErrorMessage(error));
    });
};

const updateAssistance = (data) => {
  const snapshot = data ?? {};
  const radios = document.querySelectorAll("[data-puntual]");

  radios.forEach((puntualEl) => {
    const key = puntualEl.getAttribute("data-puntual");
    if (!key) return;
    const estudiante = snapshot[key];
    const assistance = typeof estudiante?.assistance === "string" ? estudiante.assistance : "";
    syncedAssistance.set(key, assistance);
    applyAssistanceToRadios(key, assistance);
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
      console.error("[Control] Error al escuchar Realtime Database:", error);
      showFeedback(getAuthErrorMessage(error));
    },
  );
};

const initControl = () => {
  if (initialized) return;
  initialized = true;

  const radios = document.querySelectorAll("[type='radio']");
  radios.forEach((radio) => {
    radio.addEventListener("change", (evt) => {
      const target = evt.target;
      const id = target.getAttribute("data-id");
      const value = target.value;
      if (id) {
        updateEstudiante(id, value);
      }
    });
  });

  onListener();
};

const startControlGuard = () => {
  const loadingEl = document.getElementById("control-loading");
  const contentEl = document.getElementById("control-content");
  dbKey = contentEl?.dataset.dbKey ?? "";

  requireRoles(ROUTE_PERMISSIONS.control, {
    redirectTo: "/admin",
    onAuthorized: () => {
      if (loadingEl) loadingEl.hidden = true;
      if (contentEl) contentEl.hidden = false;
      initControl();
    },
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startControlGuard, { once: true });
} else {
  startControlGuard();
}
