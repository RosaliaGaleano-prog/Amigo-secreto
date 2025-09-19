// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
document.addEventListener("DOMContentLoaded", function () {
    const SorteoForm = document.getElementById("Sorteoform");
    const nombreinput = document.getElementById("amigo");
    const listParticipantes = document.getElementById("listaAmigos");
    const sortearamigo = document.getElementById("sorteo");
    let participantes = [];

    function updatelistParticipantes() {
        listParticipantes.innerHTML = "";
        participantes.forEach(nombre => {
            const li = document.createElement("li");
            li.textContent = nombre;
            listParticipantes.appendChild(li);
        });
    }

    SorteoForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const nombre = nombreinput.value.trim();

        if (nombre) {
            participantes.push(nombre);
            updatelistParticipantes();
            nombreinput.value = "";
        } else {
            Swal.fire({
                icon: "warning",
                title: "Atención",
                text: "Debes escribir un nombre válido",
            });
        }
    });

    sortearamigo.addEventListener("click", function () {
        if (participantes.length === 0) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "¡No hay participantes en el sorteo!",
            });
            return;
        }

        const ganador = participantes[Math.floor(Math.random() * participantes.length)];
        Swal.fire({
            icon: "success",
            title: "¡Felicidades!",
            text: `El ganador es ${ganador}`,
        });
    });
    const eliminarBtn = document.getElementById("eliminar");

eliminarBtn.addEventListener("click", function () {
    if (participantes.length === 0) {
        Swal.fire({
            icon: "info",
            title: "Nada que eliminar",
            text: "La lista ya está vacía.",
        });
        return;
    }

    Swal.fire({
        icon: "warning",
        title: "¿Estás seguro?",
        text: "Esto eliminará todos los participantes.",
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    }).then((result) => {
        if (result.isConfirmed) {
            participantes = [];
            listParticipantes.innerHTML = "";
            document.getElementById("resultado").innerHTML = "";
            Swal.fire({
                icon: "success",
                title: "¡Hecho!",
                text: "La lista ha sido eliminada.",
            });
        }
    });
});
});
