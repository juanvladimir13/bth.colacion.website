# AGENTS.md

Guía de contexto y convenciones para agentes de programación que trabajen en este repositorio.

## Descripción del proyecto

Sitio web estático construido con **Astro 5** para el acto de colación y entrega de títulos a nivel Técnico Medio del **Módulo Tecnológico Productivo BTH San Julián** (`bth-colacion`).

- Idioma del contenido y la interfaz: español (`lang="es"`, `es_BO`).
- Diseño orientado a dispositivos móviles (*mobile-first*, contenedores centrados con `max-width: 425px`).
- Los datos del evento (especialidades, unidades educativas, docentes y estudiantes) se gestionan en archivos YAML dentro de `src/content/`.

## Stack técnico

- **Framework**: Astro `5.16.4` (generación estática).
- **Runtime y gestor de paquetes**: Bun `>=1.2.0` (`bun.lock`; también compatible con Node `>=18.20.8`). Usar `bun` por defecto.
- **Lenguaje**: TypeScript en modo estricto (`extends: "astro/tsconfigs/strict"`).
- **Datos**: YAML importado directamente mediante `@rollup/plugin-yaml` (tipado de módulo en `src/types/yml.d.ts`).
- **Estilos**: CSS nativo con variables en `src/styles/global.css` y estilos con alcance local (*scoped*) en cada componente `.astro`. No usa Tailwind ni otros frameworks CSS.

## Comandos

```bash
bun install         # Instalar dependencias
bun run dev         # Servidor de desarrollo (astro dev)
bun run build       # Compilar sitio estático en dist/ (astro build)
bun run preview     # Previsualizar compilación local (astro preview)
bun run host        # Previsualizar expuesto en la red local (astro preview --host)
bun run astro check # Verificación de Astro/TypeScript si aplica
```

## Estructura y alias de importación

Alias configurados en `tsconfig.json`:

| Alias | Ruta real | Propósito |
| --- | --- | --- |
| `@layouts/*` | `src/layouts/*` | Layout base (`BaseLayout.astro`: `<head>`, Open Graph, Google Fonts `Roboto`, `<Header />` y `global.css`) |
| `@pages/*` | `src/pages/*` | Rutas del sitio |
| `@components/*` | `src/components/*` | Componentes reutilizables `.astro` |
| `@content/*` | `src/content/*` | Archivos YAML con datos del evento |
| `@datatypes/*` | `src/types/*` | Interfaces TypeScript (`datatypes.d.ts`) y declaraciones (`yml.d.ts`) |

### Rutas principales (`src/pages/`)

- `/` (`index.astro`): portada institucional, listado de especialidades (`carreras.yml`) y unidades educativas (`ues.yml`).
- `/plantel` (`plantel.astro`): plantel administrativo (definido en la página) y plantel docente por especialidad (`docentes.yml`).
- `/programa-especial` (`programa-especial.astro`): orden del acto (constante `PROGRAMA_ESPECIAL` en la propia página).
- `/desfile` (`desfile/index.astro`): listado de especialidades con enlace al orden de ingreso (`/desfile/[id]`).
- `/desfile/[id]` (`desfile/[id].astro`): rutas estáticas generadas con `getStaticPaths()` a partir de `carreras.yml`; muestra docentes/paralelos (`docente-especialidad.yml`) y sus estudiantes (`estudiantes.yml`).

### Componentes (`src/components/`)

- Generales: `Header.astro`, `Programa.astro`, `Curso.astro`, `Docente.astro`.
- `especialidad/`: `Especialidades.astro`, `Especialidad.astro`, `EspecialidadDocente.astro`, `EspecialidadDocenteItem.astro`.
- `estudiante/`: `EstudianteSingleItem.astro` (usado en `/desfile/[id]`), además de `EstudianteItem.astro` y `EstudianteControllerItem.astro` (variantes para control de asistencia/estado).

### Activos estáticos (`public/`)

- `public/favicon.ico` e imágenes/iconos en `public/img/` (`escudo-bth.png`, `people.svg`, `birrete.svg`, etc.).

## Modelo de datos YAML (`src/content/`)

- `carreras.yml` (`IEspecialidad[]`): `id`, `nombre`, `title`, `cantidadTitulados`, `estudiantes`. Su orden define el orden de despliegue en `/` y `/desfile`, y su `id` genera las rutas `/desfile/[id]`.
- `ues.yml` (`IUnidadEducativa[]`): `nombre`, `estudiantes`, `cantidadTitulados`.
- `docentes.yml` (`IDocentes[]`): listado de docentes por especialidad para `/plantel`. `EspecialidadDocenteItem.astro` usa `set:html`, por lo que admite etiquetas HTML simples como `<strong>Coordinador</strong>`.
- `docente-especialidad.yml` (`IDocenteEspecialidad[]`): asocia cada especialidad (`id`) con sus `docentes` (`id`, `nombre`, `paralelo`).
- `estudiantes.yml` (`IEstudiante[]`): lista plana con `apellidos`, `nombres`, `especialidad`, `ue` y `curso_id`.
- `estudiantes-old.yml`: respaldo histórico que no se importa actualmente; no modificar ni eliminar salvo petición explícita.

### Integridad referencial obligatoria

1. Cada `id` presente en `src/content/carreras.yml` **debe existir** con el mismo `id` en `src/content/docente-especialidad.yml`. En `src/pages/desfile/[id].astro` se accede directamente a `teachers!.docentes`, por lo que un `id` faltante hará fallar `bun run build`.
2. Cada estudiante en `src/content/estudiantes.yml` se agrupa por `estudiante.curso_id === docente.id` respecto a los docentes definidos en `src/content/docente-especialidad.yml`.
3. Al actualizar la lista de estudiantes o especialidades, verificar si también deben actualizarse los totales (`cantidadTitulados`, `estudiantes`) en `carreras.yml` y `ues.yml`.

## Variables de entorno

`astro.config.mjs` declara el esquema en `env.schema`:

- `API_URL` (`string`, `client`, `public`)
- `PORT` (`number`, `client`, `public`, opcional)
- `API_SECRET` (`string`, `server`, `secret`)

No leer ni exponer secretos de `.env` o `.env.production` en respuestas, documentación o commits.

## Convenciones de desarrollo

- **Formato** (`.editorconfig`): UTF-8, saltos de línea `LF`, indentación de **2 espacios**, sin espacios al final de línea y con salto de línea final.
- **Imports**: usar los alias definidos en `tsconfig.json` (`@components/*`, `@layouts/*`, `@content/*`, `@datatypes/*`) en lugar de rutas relativas profundas.
- **Tipos**: mantener actualizadas las interfaces en `src/types/datatypes.d.ts` cuando cambie la estructura de algún YAML.
- **Estilos**: reutilizar las variables CSS definidas en `:root` dentro de `src/styles/global.css` (`--apple-*`, `--silver-*`, `--text-*`, `--padding-*`, `--margin-*`). Evitar variables no definidas (nota: algunas reglas existentes referencian `--green-950`, pero la paleta definida es `--apple-*`).
- **Archivos generados e ignorados**: no editar manualmente `dist/` ni `.astro/`. La carpeta `docs/` está en `.gitignore` y no forma parte del sitio compilado.
- **Alcance**: hacer cambios mínimos y enfocados en la solicitud sin refactorizar componentes o datos no relacionados.

## Verificación antes de terminar

Antes de dar una tarea por completada tras modificar código, rutas o archivos YAML:

1. Ejecutar `bun run build` para verificar que Astro compila correctamente todas las rutas estáticas (incluyendo cada `/desfile/[id]`) y que los archivos YAML son válidos.
2. Si se modificaron datos en `src/content/`, confirmar que no haya errores de sintaxis YAML ni referencias huérfanas entre `carreras.yml`, `docente-especialidad.yml` y `estudiantes.yml`.
