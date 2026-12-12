import {
  canAccessRoute,
  getUserRole,
  isFirebaseConfigured,
  onAuthChange,
  signOutUser,
  type UserRole,
} from "@lib/firebase";

function initHeaderAuth(): void {
  const adminItem = document.getElementById("header-admin-item");
  const controlItem = document.getElementById("header-control-item");
  const locutorItem = document.getElementById("header-locutor-item");
  const logoutItem = document.getElementById("header-logout-item");
  const logoutButton = document.getElementById(
    "header-logout-btn",
  ) as HTMLButtonElement | null;

  const showGuestState = () => {
    if (adminItem) adminItem.hidden = false;
    if (controlItem) controlItem.hidden = true;
    if (locutorItem) locutorItem.hidden = true;
    if (logoutItem) logoutItem.hidden = true;
  };

  if (!logoutItem || !logoutButton || !isFirebaseConfigured()) {
    showGuestState();
    return;
  }

  logoutButton.addEventListener("click", async () => {
    logoutButton.disabled = true;
    try {
      await signOutUser();
      showGuestState();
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
    onAuthChange(async (user) => {
      if (!user) {
        showGuestState();
        return;
      }

      if (adminItem) adminItem.hidden = true;
      logoutItem.hidden = false;

      let rol: UserRole | null = null;
      try {
        rol = await getUserRole(user.uid);
      } catch (error) {
        console.error("[Header] Error al consultar el rol del usuario:", error);
      }

      if (controlItem) {
        controlItem.hidden = !canAccessRoute(rol, "control");
      }
      if (locutorItem) {
        locutorItem.hidden = !canAccessRoute(rol, "locutor");
      }
    });
  } catch (error) {
    console.error("[Header] Error al observar la sesión:", error);
    showGuestState();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeaderAuth, { once: true });
} else {
  initHeaderAuth();
}
