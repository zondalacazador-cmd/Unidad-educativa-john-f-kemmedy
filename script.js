

function mostrarPagina(nombrePagina) {

    const paginas = document.querySelectorAll(".pagina");

    paginas.forEach(pagina => {
        pagina.classList.remove("activa");
    });

    document.getElementById(nombrePagina)
        .classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
	
}


const URL_SCRIPT = https://script.google.com/macros/s/AKfycbxP47JC5h3A5V40gIS_U8Rd68zQh833Pmw9hEN3q49Kr94bFKVX8zlyMLL32rtfXUXt/exec;

const formulario = document.getElementById("formComentarios");
const mensaje = document.getElementById("mensaje");
const boton = document.getElementById("publicar");

formulario.addEventListener("submit", async function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const comentario = document.getElementById("comentario").value.trim();

  if (!nombre || !comentario) {
    mensaje.textContent = "Completa todos los campos.";
    return;
  }

  boton.disabled = true;
  mensaje.textContent = "Enviando comentario...";

  try {
    await fetch(URL_SCRIPT, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams({
        nombre: nombre,
        comentario: comentario
      })
    });

    mensaje.textContent = "¡Comentario enviado!";
    formulario.reset();

  } catch (error) {
    mensaje.textContent = "Error al enviar el comentario.";
  }

  boton.disabled = false;
});


document.getElementById("formulario")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    const curso =
        document.getElementById("curso").value;

    const correo =
        document.getElementById("correo").value;

    const tipo =
        document.getElementById("tipo").value;

    const prioridad =
        document.getElementById("prioridad").value;

    const equipo =
        document.getElementById("equipo").value;

    const descripcion =
        document.getElementById("descripcion").value;

    const solicitud = {

        codigo: "SOL-" + Date.now(),

        nombre: nombre,
        curso: curso,
        correo: correo,
        tipo: tipo,
        prioridad: prioridad,
        equipo: equipo,
        descripcion: descripcion,

        fecha: new Date().toLocaleString("es-EC")
    };



    let solicitudes = JSON.parse(
        localStorage.getItem("solicitudes") || "[]"
    );

    solicitudes.push(solicitud);

    localStorage.setItem(
        "solicitudes",
        JSON.stringify(solicitudes)
    );


    document.getElementById("resultado").innerHTML = "";

    const mensaje = document.createElement("div");

    mensaje.className = "comentario-item";

    const titulo = document.createElement("h3");
    titulo.textContent = "¡Solicitud registrada!";

    const codigo = document.createElement("p");
    codigo.textContent = "Código: " + solicitud.codigo;

    const detalle = document.createElement("p");
    detalle.textContent =
        "Su reporte ha sido guardado correctamente en este dispositivo.";

    mensaje.append(titulo, codigo, detalle);

    document.getElementById("resultado")
        .appendChild(mensaje);


    document.getElementById("formulario").reset();

});
