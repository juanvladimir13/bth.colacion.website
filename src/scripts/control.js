import {
  requireRoles,
  ROUTE_PERMISSIONS,
  subscribeToPath,
  updateData,
} from "@lib/firebase";

let initialized = false;

const updateEstudiante = (userId, value) => {
  const databaseName = document.title;
  updateData(`${databaseName}/${userId}`, { assistance: value }).catch(
    (error) => {
      console.error("[Control] Error al actualizar asistencia:", error);
    },
  );
};

const updateAssistance = (data) => {
  if (!data) return;

  for (const key in data) {
    const estudiante = data[key];
    if (!estudiante) continue;

    const assistancePuntual = document.querySelector(
      `[data-puntual="${key}"]`,
    );
    const assistanceAtrasado = document.querySelector(
      `[data-atrasado="${key}"]`,
    );

    if (assistanceAtrasado && assistancePuntual) {
      if (estudiante.assistance === "") {
        assistancePuntual.checked = false;
        assistanceAtrasado.checked = false;
      } else if (estudiante.assistance === "P" && !assistancePuntual.checked) {
        assistancePuntual.checked = true;
      } else if (estudiante.assistance === "A" && !assistanceAtrasado.checked) {
        assistanceAtrasado.checked = true;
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
      console.error("[Control] Error al escuchar Realtime Database:", error);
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
