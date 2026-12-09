
const input = document.getElementById("nuevaTarea");
const boton = document.getElementById("btnAgregar");
const lista = document.getElementById("listaTareas");

boton.addEventListener("click", () => {

    const texto = input.value.trim();

    if (texto === "") {
        alert("Escribe una tarea");
        return;
    }

    const elemento = document.createElement("li");

    const nombre = document.createElement("span");
    nombre.textContent = texto;

    nombre.addEventListener("click", () => {
        nombre.classList.toggle("completada");
    });

    const eliminar = document.createElement("button");
    eliminar.textContent = "Eliminar";
    eliminar.classList.add("eliminar");

    eliminar.addEventListener("click", () => {
        elemento.remove();
        actualizarContador();
    });

    elemento.append(nombre, eliminar);
    lista.appendChild(elemento);
    actualizarContador();

    input.value = "";
});

function actualizarContador() {
    document.getElementById("contador").textContent =
        "Tareas: " + lista.children.length;
}