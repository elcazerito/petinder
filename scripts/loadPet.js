async function getPet(area) {
    const seed = Boolean(Math.round(Math.random()));

    let url =
        "https://api.the" +
        (seed ? "cat" : "dog") +
        "api.com/v1/images/search";
    document.getElementById("pet-title").textContent =
        "Image de " + (seed ? "chat" : "chien") + ": ";
    let rep;

    try {
        const response = await fetch(url);

        const data = await response.json();

        rep = document.createElement("img");
        rep.src = data[0].url;
        rep.id = data[0].id;
        rep.height = data[0].height;
        rep.width = data[0].width;
    } catch (error) {
        rep = document.createElement("p");
        rep.textContent = "Erreur fetch";
    }

    area.appendChild(rep);
}
