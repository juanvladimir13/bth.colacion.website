import {
  getAuthErrorMessage,
  getUserProfile,
  onAuthChange,
  signInWithEmail,
  signOutUser,
  type UserRole,
} from "@lib/firebase";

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
  const sessionSection = document.getElementById("session-section");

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
  const linkRegistro = document.getElementById("link-registro");
  const logoutButton = document.getElementById("logout-button") as HTMLButtonElement | null;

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

  logoutButton?.addEventListener("click", async () => {
    if (logoutButton) {
      logoutButton.disabled = true;
      logoutButton.textContent = "Cerrando sesión...";
    }

    try {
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

  try {
    onAuthChange(async (user) => {
      if (loadingEl) loadingEl.hidden = true;

      if (!user) {
        if (sessionSection) sessionSection.hidden = true;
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
      if (linkRegistro) {
        linkRegistro.hidden = rol !== "admin";
      }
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
