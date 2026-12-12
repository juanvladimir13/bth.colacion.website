import { isFirebaseConfigured, onAuthChange, signOutUser } from "@lib/firebase";

function initHeaderAuth(): void {
  const logoutItem = document.getElementById("header-logout-item");
  const logoutButton = document.getElementById(
    "header-logout-btn",
  ) as HTMLButtonElement | null;

  if (!logoutItem || !logoutButton || !isFirebaseConfigured()) {
    return;
  }

  logoutButton.addEventListener("click", async () => {
    logoutButton.disabled = true;
    try {
      await signOutUser();
      if (window.location.pathname.startsWith("/admin")) {
        window.location.replace("/");
      }
    } catch (error) {
      console.error("[Header] Error al cerrar sesión:", error);
    } finally {
      logoutButton.disabled = false;
    }
  });

  try {
    onAuthChange((user) => {
      logoutItem.hidden = !user;
    });
  } catch (error) {
    console.error("[Header] Error al observar la sesión:", error);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeaderAuth, { once: true });
} else {
  initHeaderAuth();
}
