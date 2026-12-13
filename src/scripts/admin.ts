import {
  canAccessPath,
  getAuthErrorMessage,
  getUserRole,
  onAuthChange,
  signInWithEmail,
  signOutUser,
  type UserRole,
} from "@lib/firebase";

const DEFAULT_ADMIN_REDIRECT = "/admin/control";

function showFeedback(element: HTMLElement | null, message: string): void {
  if (!element) return;
  element.textContent = message;
  element.classList.add("feedback-error");
  element.hidden = false;
}

function clearFeedback(element: HTMLElement | null): void {
  if (!element) return;
  element.textContent = "";
  element.hidden = true;
}

function initAdmin(): void {
  const loadingEl = document.getElementById("admin-loading");
  const loginSection = document.getElementById("login-section");
  const noRoleSection = document.getElementById("no-role-section");
  const noRoleMessage = document.getElementById("no-role-message");
  const adminLogoutBtn = document.getElementById("admin-logout-btn") as HTMLButtonElement | null;

  const loginForm = document.getElementById("login-form") as HTMLFormElement | null;
  const loginEmailInput = document.getElementById("login-email") as HTMLInputElement | null;
  const loginPasswordInput = document.getElementById("login-password") as HTMLInputElement | null;
  const loginSubmit = document.getElementById("login-submit") as HTMLButtonElement | null;
  const loginFeedback = document.getElementById("login-feedback");

  const params = new URLSearchParams(window.location.search);
  const nextTarget = params.get("next");

  loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearFeedback(loginFeedback);

    const email = loginEmailInput?.value.trim() ?? "";
    const password = loginPasswordInput?.value ?? "";

    if (!email || !password) {
      showFeedback(loginFeedback, "Ingresa tu correo y contraseña.");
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
      showFeedback(loginFeedback, getAuthErrorMessage(error));
    } finally {
      if (loginSubmit) {
        loginSubmit.disabled = false;
        loginSubmit.textContent = "Iniciar sesión";
      }
    }
  });

  adminLogoutBtn?.addEventListener("click", async () => {
    adminLogoutBtn.disabled = true;
    try {
      await signOutUser();
    } catch (error) {
      console.error("[Admin] Error al cerrar sesión:", error);
    } finally {
      adminLogoutBtn.disabled = false;
    }
  });

  try {
    onAuthChange(async (user) => {
      if (!user) {
        if (loadingEl) loadingEl.hidden = true;
        if (noRoleSection) noRoleSection.hidden = true;
        if (loginSection) loginSection.hidden = false;
        return;
      }

      if (loginSection) loginSection.hidden = true;
      if (noRoleSection) noRoleSection.hidden = true;
      if (loadingEl) loadingEl.hidden = false;

      let rol: UserRole | null = null;
      try {
        rol = await getUserRole(user.uid);
      } catch (error) {
        console.error("[Admin] Error al consultar rol:", error);
      }

      if (!rol) {
        if (loadingEl) loadingEl.hidden = true;
        if (noRoleMessage) {
          noRoleMessage.textContent = `La cuenta ${user.email ?? user.uid} (UID: ${user.uid}) no tiene un rol asignado en Realtime Database.`;
        }
        if (noRoleSection) noRoleSection.hidden = false;
        return;
      }

      if (nextTarget && canAccessPath(rol, nextTarget)) {
        window.location.replace(nextTarget);
        return;
      }

      if (canAccessPath(rol, DEFAULT_ADMIN_REDIRECT)) {
        window.location.replace(DEFAULT_ADMIN_REDIRECT);
        return;
      }

      window.location.replace("/");
    });
  } catch (error) {
    console.error("[Admin] Error al inicializar Firebase Auth:", error);
    if (loadingEl) loadingEl.hidden = true;
    if (loginSection) loginSection.hidden = false;
    showFeedback(loginFeedback, getAuthErrorMessage(error));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAdmin, { once: true });
} else {
  initAdmin();
}
