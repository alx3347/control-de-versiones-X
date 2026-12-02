interface Libro {
  id: number;
  titulo: string;
  autor: string;
  disponible: boolean;
}

export type ResultadoDevolucion =
  | { correcta: true; prestamosActivos: number }
  | { correcta: false; mensaje: string; prestamosActivos: number };

export function devolverLibro(
  idLibro: number,
  libros: Libro[],
  prestamosActivos: number,
): ResultadoDevolucion {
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
