
import { writeFile, readFile } from 'fs';

// Función para escribir datos en un archivo
const escribirArchivo = (nombreArchivo, datos) =>{
    return new Promise((resolve, reject) => {
        writeFile(nombreArchivo, datos, (err) => {
            if (err) {
                return reject(err);
            }
            resolve('Datos escritos correctamente en el archivo.');
        });
    });
}

// Función para leer datos de un archivo
const leerArchivo = (nombreArchivo) => {
    return new Promise((resolve, reject) => {
        readFile(nombreArchivo, 'utf8', (err, data) => {
            if (err) {
                return reject(err);
            }
            resolve(data);
        });
    });
}

// Nombre del archivo
const nombreArchivo = 'datos.txt';

// Datos a escribir
const datos = 'Hola, este es un ejemplo de escritura y lectura asíncrona en Node.js.';

// Escribir en el archivo
escribirArchivo(nombreArchivo, datos)
    .then((mensaje) => {
        console.log(mensaje);
        // Leer del archivo después de escribir
        return leerArchivo(nombreArchivo);
    })
    .then((contenido) => {
        console.log('Contenido del archivo:');
        console.log(contenido);
    })
    .catch((error) => {
        console.error('Error:', error);
    });