/*
Una Promise representa una operación que puede
completarse en el futuro.

resolve → cuando sale bien
reject → cuando hay error
*/

function verificarVocal(cadena) {

  return new Promise((resolve, reject) => {

    const ultimaLetra = cadena.slice(-1);

    const vocales = "aeiouAEIOU";

    if (vocales.includes(ultimaLetra)) {
        resolve(ultimaLetra);
    } else {
        reject("El caracter no es una vocal");
    }
  });
}

// Prueba
verificarVocal("Hola")
    .then(res => console.log("Vocal:", res))
    .catch(err => console.log(err));