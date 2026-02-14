//Desarrollar el insertar datos, editar, mostrar y eliminar en localStorage


//Declara una función para validar el formulario antes de guardar o actualizar datos.
function validateForm() {
    let email = document.getElementById("email").value;
    let name = document.getElementById("nombre").value;
    let doc = document.getElementById("documento").value;

//Obtiene los valores escritos por el usuario en los campos del formulario.    
    if (email === "" || name === "" || doc === "") {
        alert("Por favor, complete todos los campos obligatorios.");   //Verifica si algún campo está vacío.
        return false;
    }

    if (!email.includes("@")) {                                        //Muestra un mensaje y detiene el proceso si falta algún dato.
        alert("Por favor, ingrese un correo electrónico válido.");     //Verifica que el correo tenga @.
        return false;                                                  
    }
    return true;                                                       //Si no es válido, muestra error y no permite continuar.
}

function showData() {                                                 //Se encarga de mostrar los datos guardados en la tabla.
    let listData;                                                     //Declara una variable para almacenar los datos.
    if (localStorage.getItem("listData") == null){                    //Si no hay datos guardados, crea un arreglo vacío.
        listData = [];
    } else {
        listData = JSON.parse(localStorage.getItem("listData"));      //Si hay datos, los convierte de texto a arreglo.
    }
    let html = "";                                                    //Variable donde se va armando el contenido de la tabla.
    listData.forEach(function(Element, index) {                       // Recorre cada registro guardado.
    html += `<tr>                                                     
                <td>${Element.email}</td>
                <td>${Element.nombre}</td>
                <td>${Element.doc}</td>
                <td>
                    <button class="btn btn-warning btn-sm me-2" onclick="editData(${index})"><i class="bi bi-pencil"></i> Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteData(${index})"><i class="bi bi-trash"></i> Eliminar</button>
                </td>
            </tr>`;
    });
    document.getElementById("tableData").getElementsByTagName("tbody")[0].innerHTML = html;
}

function deleteData(index) {                                        //Elimina un registro según su posición.
    let listData = JSON.parse(localStorage.getItem("listData"));    //Obtiene los datos guardados.
    listData.splice(index, 1);                                      //Elimina un solo registro del arreglo.
    localStorage.setItem("listData", JSON.stringify(listData));     //Guarda el arreglo actualizado.
    showData();                                                     //Refresca la tabla.
    alert("Registro eliminado exitosamente.");                      //Muestra confirmación.
}

function editData(index) {                                          //Prepara un registro para ser editado.
    let listData = JSON.parse(localStorage.getItem("listData"));    //Obtiene el registro seleccionado.
    let item = listData[index];
    document.getElementById("email").value = item.email;            //Carga los datos en el formulario.
    document.getElementById("nombre").value = item.nombre;
    document.getElementById("documento").value = item.doc;
    document.getElementById("studentId").value = index;             //Guarda el índice del registro que se va a editar.
    document.getElementById("btnAdd").style.display = "none";       //Oculta el botón Agregar.
    document.getElementById("btnUpdate").style.display = "block";   //Muestra el botón Actualizar.
    document.getElementById("btnUpdate").onclick = updateData;      //Asigna la función de actualización.
}

function updateData() {                                             //Recupera el índice del registro a actualizar.
    let index = document.getElementById("studentId").value;
    let email = document.getElementById("email").value;
    let name = document.getElementById("nombre").value;
    let doc = document.getElementById("documento").value;
    if (!validateForm()) return;                                    //Valida el formulario antes de actualizar.
    let listData = JSON.parse(localStorage.getItem("listData"));
    listData[index] = {email: email, nombre: name, doc: doc};       //Reemplaza el registro antiguo por el nuevo.
    localStorage.setItem("listData", JSON.stringify(listData));     //Guarda los cambios.
    showData();                                                     //Actualiza la tabla.
    document.getElementById("email").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("documento").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("btnAdd").style.display = "block";
    document.getElementById("btnUpdate").style.display = "none";
    alert("Registro actualizado exitosamente.");
}

// crate data

window.onload = function() { showData(); };                          //Muestra los datos automáticamente al cargar la página.
function addData() {
    if (validateForm() == true) {                                    //Solo agrega datos si el formulario es válido.
        let email = document.getElementById("email").value;
        let name = document.getElementById("nombre").value;
        let doc = document.getElementById("documento").value;
    
        let listData;
        if (localStorage.getItem("listData") == null) {
            listData = [];
        } else {
            listData = JSON.parse(localStorage.getItem("listData"));
        }
        let exists = listData.some(item => item.email === email || item.doc === doc);    //Verifica que correo o documento no estén repetidos.
        if (exists) {
            alert("El correo electrónico o el número de documento ya existe.");
            return;                                                                      //Si existe, no guarda el registro.
        }
        listData.push({
            email: email, nombre: name, doc: doc });                                     //Agrega el nuevo registro.
            
        localStorage.setItem("listData", JSON.stringify(listData));                      //Guarda en localStorage.
        showData();                                                                      //Actualiza la tabla.
        document.getElementById("email").value = "";
        document.getElementById("nombre").value = "";
        document.getElementById("documento").value = "";
        alert("Registro agregado exitosamente.");
    }

}

function deleteAllData() {
    if (confirm("¿Estás seguro de que quieres borrar todos los datos?")) {    //Pide confirmación antes de borrar todo.
        localStorage.removeItem("listData");                                  //Elimina todos los datos guardados.
        showData();                                                           //Actualiza la tabla.
        alert("Todos los datos han sido borrados.");
    }
}

document.getElementById("btnBorrarTodo").addEventListener("click", deleteAllData);  //Asigna la función de borrar todo al botón.

document.getElementById("btnUpdate").style.display = "none";                        //Oculta el botón actualizar al inicio.
