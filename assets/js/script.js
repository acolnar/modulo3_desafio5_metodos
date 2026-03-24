//Arreglo inicial con 3 tareas
let tareas = [
    {id: 1, descripcion: "Compras supermercado", completado: false},
    {id: 2, descripcion: "Lavar ropa", completado: true},
    {id: 3, descripcion: "Enviar correo trabajo", completado: false}
];

//Captura de elementos del DOM
const inputTarea = document.getElementById("nuevaTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");
const totalTareas = document.getElementById("totalTareas");
const totalRealizadas = document.getElementById("totalRealizadas");

//Funcion para renderizar tareas y resumen
function renderTareas(){
    let html = "";

    tareas.forEach((tarea) => {
        html += `
        <tr>
            <td>${tarea.id}</td>
            <td class="${tarea.completado ? "completada" : ""}">${tarea.descripcion}</td>
            <td>
                <input type="checkbox" class="checkbox-tarea" ${tarea.completado ? "checked" : ""} onchange="cambiarEstado(${tarea.id})"/>
            </td>
            <td>
                <button class="btn-eliminar" onclick="eliminarTarea(${tarea.id})">❌</button>
            </td>
        </tr>
        `;
    });

    listaTareas.innerHTML = html;

    //Actualizar resumen
    totalTareas.textContent = tareas.length;
    totalRealizadas.textContent = tareas.filter(tarea => tarea.completado).length;
}

//Agregar nueva tarea
function agregarTarea(){
    const descripcion = inputTarea.value.trim();

    if(descripcion === ""){
        alert("Debes escribir una tarea");
        return;
    }

    //Generar ID automatico
    const nuevoId = tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1;

    const nuevaTarea = {
        id: nuevoId,
        descripcion: descripcion,
        completado: false
    };

    tareas.push(nuevaTarea);
    inputTarea.value = "";
    renderTareas();
}

//Eliminar tarea
function eliminarTarea(id){
    tareas = tareas.filter(tarea => tarea.id !== id);
    renderTareas();
}

//Cambiar estado de completado
function cambiarEstado(id){
    const index = tareas.findIndex(tarea => tarea.id === id);

    if(index !== -1){
        tareas[index].completado = !tareas[index].completado;
    }

    renderTareas();
}

//Evento boton agregar
btnAgregar.addEventListener("click", agregarTarea);

//Permitir agregar con Enter
inputTarea.addEventListener("keydown", function(event){
    if(event.key === "Enter"){
        agregarTarea();
    }
});

//Render inicial
renderTareas();