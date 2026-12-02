interface Libro {  id: number;  titulo: string;  autor: string;  disponible: boolean;}
const LIMITE_PRESTAMOS = 3;const libros: Libro[] = [ { id: 1, titulo: "El Hobbit", autor: "Tolkien", disponible: true },  
                                                     { id: 2, titulo: "Dune", autor: "Frank Herbert", disponible: true },  
                                                     { id: 3, titulo: "1984", autor: "George Orwell", disponible: false }];
let prestamosActivos = 0;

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


export function prestarLibro(id: number): void {
  const libro = libros.find((libro) => libro.id === id);

  if (!libro) {
    console.log(`No se encontró un libro con el ID ${id}.`);
    return;
  }

  if (!libro.disponible) {
    console.log(`El libro "${libro.titulo}" no está disponible.`);
    return;
  }

  if (prestamosActivos >= LIMITE_PRESTAMOS) {
    console.log("Se alcanzó el límite de préstamos.");
    return;
  }

  libro.disponible = false;
  prestamosActivos++;
  console.log(`Se prestó el libro "${libro.titulo}".`);

function buscarLibro(titulo: string): Libro | undefined {

    return libros.find(libro =>
        libro.titulo.toLowerCase() === titulo.toLowerCase()
    );


}