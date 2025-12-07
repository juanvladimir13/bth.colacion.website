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

interface UnidadEducativa {
  nombre: string
  estudiantes: number
}

export interface IEstudiante {
  id: number
  nombre: string
  ue: string
}

export interface IEstudiantes {
  id: number
  estudiantes: IEstudiante[]
}
