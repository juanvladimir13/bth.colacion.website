import {
  getAuthErrorMessage,
  registerUserWithRole,
  requireRoles,
  ROUTE_PERMISSIONS,
  subscribeToPath,
  type IUserProfile,
  type UserRole,
} from "@lib/firebase";
import type { Unsubscribe } from "firebase/database";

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

function renderUsersList(
  listEl: HTMLUListElement,
  emptyEl: HTMLElement | null,
  users: Record<string, IUserProfile> | null,
): void {
  listEl.innerHTML = "";
  const entries = users ? Object.values(users) : [];

  if (entries.length === 0) {
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;

  entries
    .sort((a, b) => a.correo.localeCompare(b.correo))
    .forEach((profile) => {
      const li = document.createElement("li");
      li.className = "user-item";

      const emailSpan = document.createElement("span");
      emailSpan.className = "user-email";
      emailSpan.textContent = profile.correo;

      const roleSpan = document.createElement("span");
      roleSpan.className = "user-role";
      roleSpan.textContent = profile.rol;

      li.append(emailSpan, roleSpan);
      listEl.appendChild(li);
    });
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

  const usersList = document.getElementById("users-list") as HTMLUListElement | null;
  const usersEmpty = document.getElementById("users-empty");

  let formBound = false;
  let unsubscribeUsers: Unsubscribe | null = null;

  const bindForm = () => {
    if (formBound || !registerForm) return;
    formBound = true;

    registerForm.addEventListener("submit", async (event) => {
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

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Registrando...";
      }

      try {
        const created = await registerUserWithRole(email, password, rol, {
          keepCurrentSession: true,
        });
        registerForm.reset();
        showFeedback(
          feedbackEl,
          `Usuario ${created.correo} registrado con rol "${created.rol}".`,
          "success",
        );
      } catch (error) {
        console.error("[Registro] Error al registrar usuario:", error);
        showFeedback(feedbackEl, getAuthErrorMessage(error), "error");
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "Registrar usuario";
        }
      }
    });
  };

  requireRoles(ROUTE_PERMISSIONS.registro, {
    redirectTo: "/admin",
    onAuthorized: () => {
      if (loadingEl) loadingEl.hidden = true;
      if (contentEl) contentEl.hidden = false;
      bindForm();

      if (usersList && !unsubscribeUsers) {
        unsubscribeUsers = subscribeToPath<Record<string, IUserProfile>>(
          "users",
          (data) => {
            renderUsersList(usersList, usersEmpty, data);
          },
          (error) => {
            console.error("[Registro] Error al escuchar /users:", error);
          },
        );
      }
    },
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initRegistro, { once: true });
} else {
  initRegistro();
}
