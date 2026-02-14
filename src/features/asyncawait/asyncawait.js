//funcion que simula que peticion asincronica ( como fecha y una API)

function obtenerUsuarioPorId(id){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const usuarios = [ {id: 1, nombre:"Ana", rol: "intructor"},
                {id: 2, nombre:"Camilo", rol: "Aprendiz"}];
            const usuario = usuario.find(u => u.id ===id);
            
            if (usuario) {
                resolve(usuario);
            }else{
                reject(new Error("Usuario no encontrado"));
            }
        }, 2000)
    });
}

async function mostrarUsuario(id){
    try {
        console.log("Buscando Usuario......");

        const usuario = await obtenerUsuarioPorId(id);
        console.log("Resolve => Usuario no encontrado");

    } catch (error) {
        console.log("Reject => error:", error.message)
    } finally{
        console.log("Proceso terminado.");
    }
} 

mostrarUsuario(1);
mostrarUsuario(50);