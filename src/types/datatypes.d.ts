export interface IEspecialidad {
  id: number
  nombre: string
  title: string
  cantidadTitulados: number
  estudiantes: number
}

export interface IDocente {
  id: number
  nombre: string
  paralelo: string
}

export interface IDocenteEspecialidad {
  id: number
  especialidad: string
  docentes: IDocente[]
}

export interface IDocentes {
  id: number
  especialidad: string
  docentes: string[]
}

export interface IUnidadEducativa {
  nombre: string
  estudiantes: number
  cantidadTitulados?: number
}

export interface IEstudiante {
  id: number
  nombres: string
  apellidos: string
  especialidad?: string
  ue: string
  curso_id?: number
}

export interface IEstudiantes {
  id: number
  estudiantes: IEstudiante[]
}
