document.getElementById("boton_publicar").addEventListener("click", function(event){
    event.preventDefault();
    // creación de constantes para capturar información del formulario
    const titulo = document.getElementById("titulo_publicacion").value.trim();
    const descripcion = document.getElementById("descripcion_publicacion").value.trim();
    const imagen = document.querySelector('input[type="file"]').files[0];
    const contenedor = document.getElementById("contenedor_cards");
    const alerta = document.querySelector('.alert[role = "alert"]');

    //Control de información en formulario
    if(!titulo || !descripcion || !imagen){
        alerta.textContent ="Asegúrese de diligenciar todos los campos del formulario";
        alerta.style.display = "block";
        return;
    }else{
        alerta.textContent = "";
        alerta.style.display = "none";
    }

    
    // Para mostrar la imagen sin almacenarla
    const imagen_url = URL.createObjectURL(imagen);
    
    //creación de elementos de la card y sus caraterísticas
   
    // creacción de  card y las caractéristicas (basado en clases de bootstrap)
    const card = document.createElement("div");
    card.className = "card";
    card.style.width = "18rem";
    card.style.boxShadow = "4px 4px 4px 4px #424040ff";
   
    // creacción del imagen y sus características (basado en clases de bootstrap)
    const img = document.createElement("img");
    img.src = imagen_url;
    img.className = "card-img-top";
    img.alt = titulo;
   
    // creacción del contenido de la card: titulo (basado en clases de bootstrap)
    const contenido_card = document.createElement("div");
    contenido_card.className = "card-body";
    const titulo_h5 = document.createElement("h5");
    titulo_h5.className = "card-title";
    titulo_h5.textContent = titulo;
   
    // creacción del contenido de la card: descripción (basado en clases de bootstrap)
    const parrafo = document.createElement("p");
    parrafo.className = "card-text";
    parrafo.textContent = descripcion;
   
    // creacción del contenido de la card: ícono (basado en clases de bootstrap)
    const like = document.createElement("a");
    like.className = "bi bi-hand-thumbs-up-fill";
    like.classList.add('text-primary');
   
    // creacción del contador(span) dentro de la etiqueta <a> 
    const contador = document.createElement("span");
    contador.textContent = "0";
    contador.className = "card-text";

    // Evento para contar likes
    like.addEventListener("click", function(event){
        event.preventDefault();
        like.classList.replace("text-primary", "cambiar_color");
        // like.classList.add('text-danger');
        contador.textContent = parseInt(contador.textContent) + 1;
    });
    
    //creacción de card y sus componentes en el contendor
    contenido_card.appendChild(titulo_h5);
    contenido_card.appendChild(parrafo);
    contenido_card.appendChild(like);
    contenido_card.appendChild(contador);
    card.appendChild(img);
    card.appendChild(contenido_card);
    contenedor.appendChild(card);

    //limpieza de input del formulario
    document.getElementById("titulo_publicacion").value = "";
    document.getElementById("descripcion_publicacion").value = "";
    document.querySelector('input[type="file"]').value = "";

});

