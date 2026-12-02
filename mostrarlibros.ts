export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
}

export function mostrarLibros(libros: Libro[]): void {
  if (libros.length === 0) {
    console.log("No hay libros registrados en la biblioteca.");
    return;
  }

  for (const libro of libros) {
    const estado = libro.disponible ? "Disponible" : "Prestado";
    console.log(`[${libro.id}] "${libro.titulo}" — ${libro.autor} (${estado})`);
  }
}