# AGENTS.md

Guía de contexto y convenciones para agentes de programación que trabajen en este repositorio.

## Descripción del proyecto

Sitio web estático y **PWA** instalable construido con **Astro 7** para el acto de colación y entrega de títulos a nivel Técnico Medio del **Módulo Tecnológico Productivo BTH San Julián** (`bth-colacion`).

- Idioma del contenido y la interfaz: español (`lang="es"`, `es_BO`).
- Diseño orientado a dispositivos móviles (*mobile-first*, contenedores centrados con `max-width: 425px`).
- Soporte *offline* completo mediante Service Worker y manifiesto web (`@vite-pwa/astro`).
- Infraestructura **Firebase** configurada para Hosting, Realtime Database y Authentication.
- Los datos del evento (especialidades, unidades educativas, docentes y estudiantes) se gestionan en archivos YAML dentro de `src/content/`.

## Stack técnico

- **Framework**: Astro `^7.4.14` (generación estática, `@astrojs/compiler` `^4.0.0`).
- **PWA**: `@vite-pwa/astro` `^2.0.5` (v2 basado en `@unplugin-pwa/vite`, con *named export* `AstroPWAIntegration` y estrategia `generateSW` de Workbox).
- **Firebase**: SDK modular `firebase` `^13.5.0` (Authentication y Realtime Database) + Firebase CLI (`firebase.json`, `.firebaserc`, `database.rules.json`).
- **Runtime y gestor de paquetes**: Bun `>=1.2.0` (`bun.lock`) como gestor de paquetes y ejecutor de scripts por defecto, junto a **Node `>=22.14.0`** requerido en ejecución por `@vite-pwa/astro` v2 (`@unplugin-pwa/core` importa `findPackageJSON` de `node:module`). Los scripts `dev`, `build` y `preview` ejecutan `astro` directamente (sobre Node) sin `bunx --bun`.
- **Lenguaje**: TypeScript en modo estricto (`extends: "astro/tsconfigs/strict"`). `typescript` está fijado a `^6` porque `astro check` no soporta TypeScript 7. El `tsconfig.json` no usa `baseUrl` (los `paths` son relativos con `./src/...`).
- **Datos**: YAML importado directamente mediante `@rollup/plugin-yaml` `^4.1.2` (tipado de módulo en `src/types/yml.d.ts`).
- **Estilos**: CSS nativo con variables en `src/styles/global.css` y estilos con alcance local (*scoped*) en cada componente `.astro`. No usa Tailwind ni otros frameworks CSS.

## Comandos

```bash
bun install                      # Instalar dependencias
bun run dev                      # Servidor de desarrollo (astro dev)
bun run build                    # Compilar sitio estático y PWA en dist/ (astro build)
bun run preview                  # Previsualizar compilación local con PWA (astro preview)
bun run host                     # Previsualizar expuesto en la red local (astro preview --host)
bun run check                    # Verificación de tipos Astro/TypeScript (astro check, debe dar 0 errores)
bun run seed:auth                # Cargar usuarios de prueba en Firebase Auth y /users (RTDB)
bun run seed:db                  # Cargar mock-estudiantes.json en Firebase Realtime Database
firebase emulators:start         # Emuladores locales (Auth, Realtime Database, Hosting y UI)
firebase deploy --only database  # Desplegar reglas de Realtime Database (database.rules.json)
firebase deploy --only hosting   # Desplegar dist/ en Firebase Hosting
```

## Estructura y alias de importación

Alias configurados en `tsconfig.json`:

| Alias | Ruta real | Propósito |
| --- | --- | --- |
| `@layouts/*` | `src/layouts/*` | Layout base (`BaseLayout.astro`: `<head>`, Open Graph y Twitter Cards con `public/og-image.png`, `canonical` dinámico con `Astro.site`, `noindex` para rutas internas, Google Fonts `Roboto`, metaetiquetas PWA, `virtual:pwa-info`, registro de `src/pwa.ts`, `<Header />` y `global.css`) |
| `@pages/*` | `src/pages/*` | Rutas del sitio |
| `@components/*` | `src/components/*` | Componentes reutilizables `.astro` |
| `@content/*` | `src/content/*` | Archivos YAML con datos del evento |
| `@datatypes/*` | `src/types/*` | Interfaces TypeScript (`datatypes.d.ts`) y declaraciones de módulos (`yml.d.ts`, `pwa.d.ts`) |
| `@lib/*` | `src/lib/*` | Servicios y utilidades cliente (ej. capa modular `src/lib/firebase/`) |
| `@scripts/*` | `src/scripts/*` | Scripts de navegador extraídos de las páginas (`admin.ts`, `header-auth.ts`, `control.js`, `locutor.js`) |

### Rutas principales (`src/pages/`)

- `/` (`index.astro`): portada institucional y orden del acto (*Programa Especial*, constante `PROGRAMA_ESPECIAL` en la propia página).
- `/plantel` (`plantel.astro`): plantel administrativo y plantel docente por especialidad (`docentes.yml`, contenedor `#plantel`).
- `/desfile` (`desfile/index.astro`): listado de especialidades con enlace al orden de ingreso (`/desfile/[id]`).
- `/desfile/[id]` (`desfile/[id].astro`): rutas estáticas generadas con `getStaticPaths()` a partir de `carreras.yml`; muestra docentes/paralelos (`docente-especialidad.yml`) y sus estudiantes (`estudiantes.yml`), con barra inferior fija de pestañas por paralelo (`ParaleloTabs.astro`) sincronizada por hash (`#paralelo-<clave>`).
- `/admin` (`admin/index.astro`): inicio de sesión con correo/contraseña (`admin.ts`), marcado con `noindex={true}`; si ya existe sesión con rol válido redirige a `?next=` o `/admin/control`.
- `/admin/control` y `/admin/control/[id]`: control de puntualidad (`P`/`A`) en Realtime Database usando `data-db-key`, protegido con `requireRoles(ROUTE_PERMISSIONS.control)` (`admin`, `control`, `locutor`).
- `/admin/locutor` y `/admin/locutor/[id]`: lectura en tiempo real del estado de ingreso y marcado de entrega de título (`registered`), protegido con `requireRoles(ROUTE_PERMISSIONS.locutor)` (`admin`, `locutor`).
- `/404` (`404.astro`): página de error 404 en español (`noindex={true}`).

### Componentes (`src/components/`)

- Generales: `Header.astro`, `Programa.astro`, `Curso.astro`, `Docente.astro`, `ParaleloTabs.astro`.
- `especialidad/`: `Especialidades.astro`, `Especialidad.astro`, `EspecialidadDocente.astro`, `EspecialidadDocenteItem.astro`.
- `estudiante/`: `EstudianteSingleItem.astro` (usado en `/desfile/[id]`), además de `EstudianteItem.astro` y `EstudianteControllerItem.astro` (variantes para control de asistencia/estado).

### Activos estáticos (`public/`)

- `public/favicon.ico`, `public/og-image.png` (`1200×630` para Open Graph/Twitter) e íconos PWA en la raíz de `public/`: `pwa-192x192.png`, `pwa-512x512.png`, `maskable-icon-512x512.png` y `apple-touch-icon-180x180.png`.
- Imágenes e iconos en `public/img/`: `escudo-bth.png`, `people.svg`, `birrete.svg`.

## Configuración PWA

Configurada en `astro.config.mjs` mediante `AstroPWAIntegration` (`@vite-pwa/astro` v2):

- Usar siempre el *named export* `AstroPWAIntegration` y la opción `generateSW` (no `workbox`, que está deprecada en v2).
- `registerType: 'autoUpdate'` e `injectRegister: false`: el registro del Service Worker se realiza explícitamente en `src/pwa.ts` (`virtual:pwa-register`), importado desde `src/layouts/BaseLayout.astro`.
- El enlace `<link rel="manifest">` se inyecta en `BaseLayout.astro` vía `pwaInfo` (`virtual:pwa-info`). Los tipos de ambos módulos virtuales están declarados en `src/types/pwa.d.ts` (`@unplugin-pwa/core/info` y `@unplugin-pwa/core/vanillajs`).
- `generateSW` precachea páginas HTML/CSS/JS (excluyendo `404.html` con `globIgnores`) e `includeAssets` (activos usados del sitio) en paralelo (`parallel.enabled: true`), aplica `experimental.directoryAndTrailingSlashHandler: true`, ignora parámetros de consulta al resolver el precache (`ignoreURLParametersMatching: [/.*/]`), desactiva el fallback de SPA (`navigateFallback: null`) para no secuestrar rutas 404 ni `/__/*`, y cachea Google Fonts mediante `runtimeCaching`.
- `devOptions.enabled` está en `false`: para probar la PWA en local, compilar con `bun run build` y servir con `bun run preview`.

## Firebase (Hosting, Realtime Database y Authentication)

- Proyecto Firebase por defecto en `.firebaserc`: `actograduacion-bthsanjulian`.
- `firebase.json`:
  - `hosting`: sirve `dist/` con cabeceras `Cache-Control: no-cache` para `/sw.js` y `Content-Type: application/manifest+json; charset=utf-8` + revalidación para `/manifest.webmanifest`.
  - `database`: apunta a `database.rules.json` (reglas RBAC: `/users/$uid` lectura del propio usuario o `admin` y escritura solo `admin`; en `$especialidad/$estudianteId`, lectura pública, `assistance` escritura para `admin`/`control`/`locutor` y `registered` escritura para `admin`/`locutor`).
  - `emulators`: `auth` (`9099`), `database` (`9000`), `hosting` (`5000`) y `ui` (`4000`) con `singleProjectMode: true`.
- Capa cliente modular en `src/lib/firebase/` (importar desde `@lib/firebase` solo en scripts de navegador):
  - `config.ts`: lee `astro:env/client`, expone `firebaseConfig`, `useFirebaseEmulators`, `isFirebaseConfigured()` y `assertFirebaseConfig()`.
  - `app.ts`: inicialización *singleton* perezosa (`getFirebaseApp`, `getFirebaseAuth`, `getRealtimeDb`) con conexión automática a emuladores locales cuando `FIREBASE_USE_EMULATORS=true`.
  - `auth.ts`: `signInWithEmail`, `signOutUser`, `onAuthChange`, `getCurrentUser`, `getUserProfile`, `getUserRole`, `requireRoles` y `getAuthErrorMessage`.
  - `permissions.ts`: matriz `ROUTE_PERMISSIONS`, `canAccessRoute`, `canAccessPath`, `isSafeInternalAdminPath` y `resolveAdminRouteKey`.
  - `types.ts`: tipos `UserRole`, `IMockAuthUser` e `IUserProfile`.
  - `database.ts`: `getDbRef`, `readData`, `writeData`, `updateData`, `pushData`, `removeData` y `subscribeToPath`.
  - `index.ts`: *barrel export*.
- Scripts de carga directa (`scripts/` + `firebase/`):
  - `scripts/seed-firebase-auth.ts` (`bun run seed:auth`): carga usuarios de `firebase/mock-auth-users.json` en Firebase Auth (`FIREBASE_API_KEY`) y `/users/{uid}` vía Firebase CLI.
  - `scripts/seed-firebase-db.ts` (`bun run seed:db`): carga `firebase/mock-estudiantes.json` en Firebase Realtime Database vía Firebase CLI preservando `/users`.

## Modelo de datos YAML (`src/content/`)

- `carreras.yml` (`IEspecialidad[]`): `id`, `nombre`, `title`, `cantidadTitulados`, `estudiantes`. Su orden define el orden de despliegue en `/` y `/desfile`, y su `id` genera las rutas `/desfile/[id]`.
- `ues.yml` (`IUnidadEducativa[]`): `nombre`, `estudiantes`, `cantidadTitulados`.
- `docentes.yml` (`IDocentes[]`): listado de docentes por especialidad mostrado en `/programa#plantel`. `EspecialidadDocenteItem.astro` usa `set:html`, por lo que admite etiquetas HTML simples como `<strong>Coordinador</strong>`.
- `docente-especialidad.yml` (`IDocenteEspecialidad[]`): asocia cada especialidad (`id`) con sus `docentes` (`id`, `nombre`, `paralelo`).
- `estudiantes.yml` (`IEstudiante[]`): lista plana con `id` (numérico correlativo desde `1`), `apellidos`, `nombres`, `especialidad`, `ue` y `curso_id`.
- Existen scripts auxiliares de Python (`src/content/capitalize_yml.py`) fuera del flujo de compilación de Astro para normalización puntual de datos YAML.

### Integridad referencial obligatoria

1. Cada `id` presente en `src/content/carreras.yml` **debe existir** con el mismo `id` en `src/content/docente-especialidad.yml`. En `src/pages/desfile/[id].astro` se accede directamente a `teachers!.docentes`, por lo que un `id` faltante hará fallar `bun run build`.
2. Cada estudiante en `src/content/estudiantes.yml` se agrupa por `estudiante.curso_id === docente.id` respecto a los docentes definidos en `src/content/docente-especialidad.yml`.
3. Al actualizar la lista de estudiantes o especialidades, verificar si también deben actualizarse los totales (`cantidadTitulados`, `estudiantes`) en `carreras.yml` y `ues.yml`.

## Variables de entorno

`astro.config.mjs` declara el esquema en `env.schema` (plantilla segura en `.env.example`):

- **Firebase** (`client`, `public`, opcionales para no bloquear compilaciones sin credenciales):
  - `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_DATABASE_URL`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID` (`string`)
  - `FIREBASE_PROJECT_ID` (`string`, default `"actograduacion-bthsanjulian"`)
  - `FIREBASE_USE_EMULATORS` (`boolean`, default `false`)

No leer ni exponer secretos de `.env`, `.env.production` o `.env.development` en respuestas, documentación o commits. `.gitignore` ignora `.env` y `.env.*` (excepto `.env.example`): no versionar archivos de entorno.

## Convenciones de desarrollo

- **Formato** (`.editorconfig`): UTF-8, saltos de línea `LF`, indentación de **2 espacios**, sin espacios al final de línea y con salto de línea final.
- **Imports**: usar los alias definidos en `tsconfig.json` (`@components/*`, `@layouts/*`, `@content/*`, `@datatypes/*`, `@lib/*`) en lugar de rutas relativas profundas.
- **Tipos**: mantener actualizadas las interfaces en `src/types/datatypes.d.ts` cuando cambie la estructura de algún YAML.
- **Estilos**: reutilizar las variables CSS definidas en `:root` dentro de `src/styles/global.css` (`--apple-*`, `--silver-*`, `--text-*`, `--padding-*`, `--margin-*`). Evitar variables no definidas (la paleta definida es `--apple-*` y `--silver-*`; no existe `--green-*`).
- **Archivos generados e ignorados**: no editar manualmente `dist/`, `.astro/` ni `.firebase/`. La carpeta `docs/` está en `.gitignore` y no forma parte del sitio compilado.
- **Alcance**: hacer cambios mínimos y enfocados en la solicitud sin refactorizar componentes o datos no relacionados.

## Verificación antes de terminar

Antes de dar una tarea por completada tras modificar código, rutas, configuración o archivos YAML:

1. Ejecutar `bun run build` para verificar que Astro compila todas las rutas estáticas (incluyendo cada `/desfile/[id]`), que los archivos YAML son válidos y que se generan los artefactos PWA (`dist/sw.js` y `dist/manifest.webmanifest`).
2. Si se modificaron datos en `src/content/`, confirmar que no haya errores de sintaxis YAML ni referencias huérfanas entre `carreras.yml`, `docente-especialidad.yml` y `estudiantes.yml`.
3. Ejecutar `bun run check` y confirmar 0 errores de tipos (los YAML se importan como `any`: tipar con `@datatypes/datatypes` los parámetros de `map`/`filter`).
4. Si se modificaron configuraciones de Firebase (`firebase.json`, `database.rules.json` o `src/lib/firebase/`), verificar que los JSON sean válidos y que los módulos TypeScript compilen sin errores de tipos.
