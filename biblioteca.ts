interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
}
const LIMITE_PRESTAMOS = 3;
const libros: Libro[] = [
  { id: 1, titulo: "El Hobbit", autor: "Tolkien", disponible: true },
  { id: 2, titulo: "Dune", autor: "Frank Herbert", disponible: true },
  { id: 3, titulo: "1984", autor: "George Orwell", disponible: false },
];
let prestamosActivos = 0;


export type ResultadoDevolucion =
  | { correcta: true; prestamosActivos: number }
  | { correcta: false; mensaje: string; prestamosActivos: number };


export function devolverLibro(idLibro: number): ResultadoDevolucion {
  const libro = libros.find((libro) => libro.id === idLibro);

  if (!libro) {
    return {
      correcta: false,
      mensaje: `No existe un libro con ID ${idLibro}.`,
      prestamosActivos,
    };
  }

  if (libro.disponible) {
    return {
      correcta: false,
      mensaje: `"${libro.titulo}" no está prestado.`,
      prestamosActivos,
    };
  }

  if (prestamosActivos <= 0) {
    return {
      correcta: false,
      mensaje: "No hay préstamos activos para registrar la devolución.",
      prestamosActivos,
    };
  }

  libro.disponible = true;
  return { correcta: true, prestamosActivos: prestamosActivos - 1 };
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

function buscarLibro(titulo: string): Libro | undefined {

    return libros.find(libro =>
        libro.titulo.toLowerCase() === titulo.toLowerCase()
    );

}