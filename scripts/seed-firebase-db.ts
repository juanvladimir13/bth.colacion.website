import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const DEFAULT_FILE = 'firebase/mock-estudiantes.json';

interface StudentRecord {
  assistance: string;
  registered: boolean;
}

type StudentsBySpecialty = Record<string, Record<string, StudentRecord>>;

interface CliOptions {
  file: string;
  force: boolean;
  project?: string;
  instance?: string;
  help: boolean;
}

function printHelp(): void {
  console.info(`Uso: bun run seed:db [-- opciones]

Carga los datos de estudiantes directamente en Firebase Realtime Database
usando tu sesión autenticada de Firebase CLI (preserva la rama /users).

Opciones:
  --file <ruta>           Archivo JSON a cargar (default: ${DEFAULT_FILE})
  --project <projectId>   Proyecto Firebase (default: .firebaserc)
  --instance <instancia>  Instancia de Realtime Database (opcional)
  -f, --force             Omite la confirmación interactiva de Firebase CLI
  -h, --help              Muestra esta ayuda

Ejemplos:
  bun run seed:db
  bun run seed:db -- --force
  bun run seed:db -- --file firebase/mock-estudiantes.json --instance mi-instancia`);
}

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    file: DEFAULT_FILE,
    force: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];

    if (arg === '--') {
      continue;
    }

    if (arg === '-h' || arg === '--help') {
      options.help = true;
      continue;
    }

    if (arg === '--force' || arg === '-f') {
      options.force = true;
      continue;
    }

    const [flag, inlineValue] = arg.split('=', 2);
    const nextValue = () => {
      if (inlineValue !== undefined) return inlineValue;
      const val = argv[i + 1];
      if (!val || val.startsWith('-')) {
        throw new Error(`Falta un valor para la opción ${flag}.`);
      }
      i += 1;
      return val;
    };

    if (flag === '--file') {
      options.file = nextValue();
      continue;
    }

    if (flag === '--project') {
      options.project = nextValue();
      continue;
    }

    if (flag === '--instance') {
      options.instance = nextValue();
      continue;
    }

    throw new Error(`Opción desconocida: ${arg}. Usa --help para ver las opciones.`);
  }

  return options;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function loadAndValidateJson(filePath: string): Promise<StudentsBySpecialty> {
  const resolvedPath = path.resolve(process.cwd(), filePath);
  let raw: string;
  try {
    raw = await readFile(resolvedPath, 'utf-8');
  } catch {
    throw new Error(`No se pudo leer el archivo: ${resolvedPath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    throw new Error(`JSON inválido en ${filePath}: ${msg}`);
  }

  if (!isPlainObject(parsed)) {
    throw new Error(`El archivo ${filePath} debe contener un objeto JSON en la raíz.`);
  }

  const specialties = Object.keys(parsed);
  if (specialties.length === 0) {
    throw new Error(`El archivo ${filePath} no contiene ninguna especialidad.`);
  }

  for (const [specialty, students] of Object.entries(parsed)) {
    if (!isPlainObject(students)) {
      throw new Error(`La rama "${specialty}" debe ser un objeto de estudiantes por id.`);
    }

    for (const [studentId, record] of Object.entries(students)) {
      if (
        !isPlainObject(record) ||
        typeof record.assistance !== 'string' ||
        typeof record.registered !== 'boolean'
      ) {
        throw new Error(
          `Registro inválido en "${specialty}/${studentId}": se esperaba { assistance: string, registered: boolean }.`,
        );
      }
    }
  }

  return parsed as StudentsBySpecialty;
}

function uploadToRealtimeDatabase(filePath: string, options: CliOptions): void {
  const resolvedPath = path.resolve(process.cwd(), filePath);
  const args = ['database:update', '/', resolvedPath];

  if (options.project) {
    args.push('--project', options.project);
  }
  if (options.instance) {
    args.push('--instance', options.instance);
  }
  if (options.force) {
    args.push('--force');
  }

  const result = spawnSync('firebase', args, { stdio: 'inherit' });
  if (result.error) {
    throw new Error(`No se pudo ejecutar Firebase CLI: ${result.error.message}`);
  }
  if (result.status !== 0) {
    throw new Error(`firebase database:update finalizó con código ${result.status ?? 1}.`);
  }
}

async function main(): Promise<void> {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    printHelp();
    return;
  }

  const data = await loadAndValidateJson(options.file);
  const summary = Object.entries(data).map(([especialidad, students]) => ({
    especialidad,
    estudiantes: Object.keys(students).length,
  }));
  const total = summary.reduce((acc, item) => acc + item.estudiantes, 0);

  console.info(
    `[Seed DB] Archivo validado: ${options.file} (${summary.length} especialidades, ${total} estudiantes).`,
  );
  console.info('[Seed DB] Cargando directamente en Firebase Realtime Database...');

  uploadToRealtimeDatabase(options.file, options);

  console.info('[Seed DB] Carga completada correctamente (la rama /users no fue modificada):');
  console.table(summary);
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[Seed DB] ${message}`);
  process.exit(1);
});
