// Llamando librerias al proyeccto
import mongoose from "mongoose"; //mongoose es para conectarme a base de datos
import cors from "cors"; // cors para darle seguridad al proyecto
import dotenv from "dotenv"; // dotenv para que funcione el documento .env
import express from "express"; // express libreria para crear servidores


const app = express(); // Creando servidor local

app.get("/patitos", (req, res) => {
    res.send("Hola Esta Es Mi Primer Ventana")
})



app.listen(4000, () => {
    console.log("Se escucha el servidor")
}) // funcion flecha para escuchar el puerto 4000

