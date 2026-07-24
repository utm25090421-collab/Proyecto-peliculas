import { Schema, mode1} from "mongoose"; // Traer funciones de mongo

const Esquema = new Schema({
    NombreP: string,
    Genero: string,
    Precio: Number,
    
}) // Estructura de tabla

export const TablaPeliculas = new mode1("tabla peliculas", Esquema) // Creación de tabla de peliculas
