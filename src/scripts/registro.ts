import {
  getAuthErrorMessage,
  onAuthChange,
  registerUserWithRole,
  type UserRole,
} from "@lib/firebase";

const ALLOWED_ROLES: UserRole[] = ["admin", "control", "locutor"];

function isUserRole(value: string): value is UserRole {
  return ALLOWED_ROLES.includes(value as UserRole);
}

function showFeedback(
  element: HTMLElement | null,
  message: string,
  type: "error" | "success",
): void {
  if (!element) return;
  element.textContent = message;
  element.classList.remove("feedback-error", "feedback-success");
  element.classList.add(type === "error" ? "feedback-error" : "feedback-success");
  element.hidden = false;
}

function clearFeedback(element: HTMLElement | null): void {
  if (!element) return;
  element.textContent = "";
  element.hidden = true;
}

function initRegistro(): void {
  const loadingEl = document.getElementById("registro-loading");
  const contentEl = document.getElementById("registro-content");

  const registerForm = document.getElementById("register-form") as HTMLFormElement | null;
  const emailInput = document.getElementById("register-email") as HTMLInputElement | null;
  const passwordInput = document.getElementById("register-password") as HTMLInputElement | null;
  const confirmPasswordInput = document.getElementById(
    "register-confirm-password",
  ) as HTMLInputElement | null;
  const roleSelect = document.getElementById("register-role") as HTMLSelectElement | null;
  const submitButton = document.getElementById("register-submit") as HTMLButtonElement | null;
  const feedbackEl = document.getElementById("register-feedback");

  let isRegistering = false;

  registerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFeedback(feedbackEl);

    const email = emailInput?.value.trim() ?? "";
    const password = passwordInput?.value ?? "";
    const confirmPassword = confirmPasswordInput?.value ?? "";
    const rol = roleSelect?.value ?? "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFeedback(feedbackEl, "Ingresa un correo electrónico válido.", "error");
      return;
    }

    if (password.length < 6) {
      showFeedback(
        feedbackEl,
        "La contraseña debe tener al menos 6 caracteres.",
        "error",
      );
      return;
    }

    if (password !== confirmPassword) {
      showFeedback(feedbackEl, "Las contraseñas no coinciden.", "error");
      return;
    }

    if (!isUserRole(rol)) {
      showFeedback(feedbackEl, "Selecciona un rol válido.", "error");
      return;
    }

    isRegistering = true;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Registrando...";
    }

    try {
      await registerUserWithRole(email, password, rol, {
        keepCurrentSession: false,
      });
      window.location.replace("/");
    } catch (error) {
      isRegistering = false;
      console.error("[Registro] Error al registrar usuario:", error);
      showFeedback(feedbackEl, getAuthErrorMessage(error), "error");
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = "Registrar usuario";
      }
    }
  });

  try {
    onAuthChange((user) => {
      if (user) {
        if (!isRegistering) {
          window.location.replace("/");
        }
        return;
      }

      if (loadingEl) loadingEl.hidden = true;
      if (contentEl) contentEl.hidden = false;
    });
  } catch (error) {
    console.error("[Registro] Error al inicializar Firebase Auth:", error);
    if (loadingEl) loadingEl.hidden = true;
    if (contentEl) contentEl.hidden = false;
    showFeedback(feedbackEl, getAuthErrorMessage(error), "error");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initRegistro, { once: true });
} else {
  initRegistro();
}
