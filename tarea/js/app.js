async function mostrarPosts() {
    const lista = document.querySelector("#posts");

    try {
        // 1. Pedir las publicaciones del usuario 1
        
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?userId=1");

        // 2. Convertir la respuesta a JSON
        const publicaciones = await res.json();

        // 3. Mostrar los títulos en la lista
        lista.innerHTML = publicaciones
            .map(publicacion => `<li>${publicacion.title}</li>`)
            .join("");

    } catch (error) {
        // 4. Mostrar el mensaje si ocurre un error
        lista.innerHTML = "<li>No se pudo cargar la información</li>";
    }
}

mostrarPosts();