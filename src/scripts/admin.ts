import {
  canAccessPath,
  getAuthErrorMessage,
  getUserRole,
  onAuthChange,
  signInWithEmail,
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
      if (loginSubmit) {
        loginSubmit.disabled = false;
        loginSubmit.textContent = "Iniciar sesión";
      }
    }
  });

  try {
    onAuthChange(async (user) => {
      if (!user) {
        if (loadingEl) loadingEl.hidden = true;
        if (loginSection) loginSection.hidden = false;
        return;
      }

      if (loginSection) loginSection.hidden = true;

      if (nextTarget) {
        let rol: UserRole | null = null;
        try {
          rol = await getUserRole(user.uid);
        } catch (error) {
          console.error("[Admin] Error al consultar rol:", error);
        }

        if (canAccessPath(rol, nextTarget)) {
          window.location.replace(nextTarget);
          return;
        }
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
