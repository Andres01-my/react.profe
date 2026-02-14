// Descripción de Callbacks:
// Los callbacks son funciones que se pasan como argumentos a otras funciones y se ejecutan después de que se complete una operación.
// Se utilizan comúnmente en JavaScript para manejar operaciones asíncronas, como solicitudes HTTP, temporizadores, etc.
// Permiten que el código continúe ejecutándose mientras espera que se complete una tarea, y luego llama al callback con el resultado.
// En este ejemplo, el callback se utiliza para validar si un país ya está agregado, haciendo la función reutilizable.

const baseDatos1 = ['Canada', 'EUA', 'Mexico', 'Ecuador', 'Brazil', 'Argentina', 'Uruguay'];
const baseDatos2 = ['Japón', 'Irán', 'Corea del Sur', 'Alemania', 'Croacia', 'España', 'Inglaterra'];
const allPaises = [...baseDatos1, ...baseDatos2];

// Función para validar el formulario
function validateCountryForm() {
    let pais = document.getElementById("pais").value;
    if (pais === "") {
        alert("Por favor, selecciona un país.");
        return false;
    }
    return true;
}

// Callback reutilizable para verificar si el país ya existe en la lista
function countryExists(pais, list) {
    return list.some(item => item.pais === pais);
}

// Mostrar países en la tabla
function showCountries() {
    let listCountries;
    if (localStorage.getItem("listCountries") == null) {
        listCountries = [];
    } else {
        listCountries = JSON.parse(localStorage.getItem("listCountries"));
    }
    let html = "";
    listCountries.forEach(function(element, index) {
        html += `<tr>
                    <td>${element.pais}</td>
                    <td>
                        <button class="btn btn-warning btn-sm me-2" onclick="editCountry(${index})"><i class="bi bi-pencil"></i> Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteCountry(${index})"><i class="bi bi-trash"></i> Eliminar</button>
                    </td>
                </tr>`;
    });
    document.getElementById("tableCountries").getElementsByTagName("tbody")[0].innerHTML = html;
}

// Agregar país
function addCountry() {
    if (validateCountryForm()) {
        let pais = document.getElementById("pais").value;
        let listCountries;
        if (localStorage.getItem("listCountries") == null) {
            listCountries = [];
        } else {
            listCountries = JSON.parse(localStorage.getItem("listCountries"));
        }
        // Usar callback para verificar si ya existe
        if (countryExists(pais, listCountries)) {
            alert("El país ya está en la lista.");
            return;
        }
        listCountries.push({ pais: pais });
        localStorage.setItem("listCountries", JSON.stringify(listCountries));
        showCountries();
        document.getElementById("pais").value = "";
        alert("País agregado exitosamente.");
    }
}

// Editar país
function editCountry(index) {
    let listCountries = JSON.parse(localStorage.getItem("listCountries"));
    let item = listCountries[index];
    document.getElementById("pais").value = item.pais;
    document.getElementById("countryId").value = index;
    document.getElementById("btnAddCountry").style.display = "none";
    document.getElementById("btnUpdateCountry").style.display = "block";
    document.getElementById("btnUpdateCountry").onclick = updateCountry;
}

// Actualizar país
function updateCountry() {
    let index = document.getElementById("countryId").value;
    let pais = document.getElementById("pais").value;
    if (!validateCountryForm()) return;
    let listCountries = JSON.parse(localStorage.getItem("listCountries"));
    listCountries[index] = { pais: pais };
    localStorage.setItem("listCountries", JSON.stringify(listCountries));
    showCountries();
    document.getElementById("pais").value = "";
    document.getElementById("countryId").value = "";
    document.getElementById("btnAddCountry").style.display = "block";
    document.getElementById("btnUpdateCountry").style.display = "none";
    alert("País actualizado exitosamente.");
}

// Eliminar país
function deleteCountry(index) {
    let listCountries = JSON.parse(localStorage.getItem("listCountries"));
    listCountries.splice(index, 1);
    localStorage.setItem("listCountries", JSON.stringify(listCountries));
    showCountries();
    alert("País eliminado exitosamente.");
}

// Poblar el select con todos los países
function populateSelect() {
    const select = document.getElementById("pais");
    allPaises.forEach(pais => {
        const option = document.createElement("option");
        option.value = pais;
        option.textContent = pais;
        select.appendChild(option);
    });
}

// Inicializar
window.onload = function() {
    populateSelect();
    showCountries();
};

document.getElementById("btnUpdateCountry").style.display = "none";