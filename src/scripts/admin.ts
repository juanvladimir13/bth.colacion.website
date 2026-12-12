import {
  getAuthErrorMessage,
  getUserProfile,
  onAuthChange,
  registerUserWithRole,
  signInWithEmail,
  signOutUser,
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

function initAdmin(): void {
  const loadingEl = document.getElementById("admin-loading");
  const loginSection = document.getElementById("login-section");
  const sessionSection = document.getElementById("session-section");
  const registerSection = document.getElementById("register-section");
  const usersSection = document.getElementById("users-section");

  const loginForm = document.getElementById("login-form") as HTMLFormElement | null;
  const loginEmailInput = document.getElementById("login-email") as HTMLInputElement | null;
  const loginPasswordInput = document.getElementById("login-password") as HTMLInputElement | null;
  const loginSubmit = document.getElementById("login-submit") as HTMLButtonElement | null;
  const loginFeedback = document.getElementById("login-feedback");

  const sessionEmail = document.getElementById("session-email");
  const sessionRoleBadge = document.getElementById("session-role-badge");
  const sessionNoRole = document.getElementById("session-no-role");
  const linkControl = document.getElementById("link-control");
  const linkLocutor = document.getElementById("link-locutor");
  const logoutButton = document.getElementById("logout-button") as HTMLButtonElement | null;

  const registerForm = document.getElementById("register-form") as HTMLFormElement | null;
  const registerEmailInput = document.getElementById("register-email") as HTMLInputElement | null;
  const registerPasswordInput = document.getElementById("register-password") as HTMLInputElement | null;
  const registerRoleSelect = document.getElementById("register-role") as HTMLSelectElement | null;
  const registerSubmit = document.getElementById("register-submit") as HTMLButtonElement | null;
  const registerFeedback = document.getElementById("register-feedback");

  const usersList = document.getElementById("users-list") as HTMLUListElement | null;
  const usersEmpty = document.getElementById("users-empty");

  let unsubscribeUsers: Unsubscribe | null = null;

  const stopUsersSubscription = () => {
    if (unsubscribeUsers) {
      unsubscribeUsers();
      unsubscribeUsers = null;
    }
  };

  loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFeedback(loginFeedback);

    const email = loginEmailInput?.value.trim() ?? "";
    const password = loginPasswordInput?.value ?? "";

    if (!email || !password) {
      showFeedback(loginFeedback, "Ingresa tu correo y contraseña.", "error");
      return;
    }

    if (loginSubmit) {
      loginSubmit.disabled = true;
      loginSubmit.textContent = "Ingresando...";
    }

    try {
      await signInWithEmail(email, password);
      loginForm.reset();
    } catch (error) {
      console.error("[Admin] Error al iniciar sesión:", error);
      showFeedback(loginFeedback, getAuthErrorMessage(error), "error");
    } finally {
      if (loginSubmit) {
        loginSubmit.disabled = false;
        loginSubmit.textContent = "Iniciar sesión";
      }
    }
  });

  logoutButton?.addEventListener("click", async () => {
    if (logoutButton) {
      logoutButton.disabled = true;
      logoutButton.textContent = "Cerrando sesión...";
    }

    try {
      stopUsersSubscription();
      await signOutUser();
    } catch (error) {
      console.error("[Admin] Error al cerrar sesión:", error);
    } finally {
      if (logoutButton) {
        logoutButton.disabled = false;
        logoutButton.textContent = "Cerrar sesión";
      }
    }
  });

  registerForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFeedback(registerFeedback);

    const email = registerEmailInput?.value.trim() ?? "";
    const password = registerPasswordInput?.value ?? "";
    const rol = registerRoleSelect?.value ?? "";

    if (!email) {
      showFeedback(registerFeedback, "Ingresa un correo electrónico válido.", "error");
      return;
    }

    if (password.length < 6) {
      showFeedback(
        registerFeedback,
        "La contraseña debe tener al menos 6 caracteres.",
        "error",
      );
      return;
    }

    if (!isUserRole(rol)) {
      showFeedback(registerFeedback, "Selecciona un rol válido.", "error");
      return;
    }

    if (registerSubmit) {
      registerSubmit.disabled = true;
      registerSubmit.textContent = "Registrando...";
    }

    try {
      const created = await registerUserWithRole(email, password, rol, {
        keepCurrentSession: true,
      });
      registerForm.reset();
      showFeedback(
        registerFeedback,
        `Usuario ${created.correo} registrado con rol "${created.rol}".`,
        "success",
      );
    } catch (error) {
      console.error("[Admin] Error al registrar usuario:", error);
      showFeedback(registerFeedback, getAuthErrorMessage(error), "error");
    } finally {
      if (registerSubmit) {
        registerSubmit.disabled = false;
        registerSubmit.textContent = "Registrar usuario";
      }
    }
  });

  try {
    onAuthChange(async (user) => {
      if (loadingEl) loadingEl.hidden = true;
      stopUsersSubscription();
      clearFeedback(registerFeedback);

      if (!user) {
        if (sessionSection) sessionSection.hidden = true;
        if (registerSection) registerSection.hidden = true;
        if (usersSection) usersSection.hidden = true;
        if (loginSection) loginSection.hidden = false;
        return;
      }

      if (loginSection) loginSection.hidden = true;
      if (sessionSection) sessionSection.hidden = false;
      if (sessionEmail) sessionEmail.textContent = user.email ?? user.uid;

      let rol: UserRole | null = null;
      try {
        const profile = await getUserProfile(user.uid);
        rol = profile?.rol ?? null;
      } catch (error) {
        console.error("[Admin] Error al consultar perfil en Realtime Database:", error);
      }

      if (sessionRoleBadge) {
        sessionRoleBadge.textContent = rol ?? "sin rol";
      }

      if (sessionNoRole) {
        if (!rol) {
          sessionNoRole.textContent = `Tu cuenta no tiene un rol asignado en Realtime Database (/users/${user.uid}).`;
          sessionNoRole.hidden = false;
        } else {
          sessionNoRole.hidden = true;
        }
      }

      if (linkControl) {
        linkControl.hidden = rol !== "admin" && rol !== "control";
      }
      if (linkLocutor) {
        linkLocutor.hidden = rol !== "admin" && rol !== "locutor";
      }

      const isAdmin = rol === "admin";
      if (registerSection) registerSection.hidden = !isAdmin;
      if (usersSection) usersSection.hidden = !isAdmin;

      if (isAdmin && usersList) {
        unsubscribeUsers = subscribeToPath<Record<string, IUserProfile>>(
          "users",
          (data) => {
            renderUsersList(usersList, usersEmpty, data);
          },
          (error) => {
            console.error("[Admin] Error al escuchar /users:", error);
          },
        );
      }
    });
  } catch (error) {
    console.error("[Admin] Error al inicializar Firebase Auth:", error);
    if (loadingEl) loadingEl.hidden = true;
    if (loginSection) loginSection.hidden = false;
    showFeedback(loginFeedback, getAuthErrorMessage(error), "error");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAdmin, { once: true });
} else {
  initAdmin();
}
