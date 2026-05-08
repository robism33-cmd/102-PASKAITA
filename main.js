import { CsvWriter } from "./csvWriter";
// MOKĖJIMAI
const writer = new CsvWriter(["id", "Suma", "gavejas", "paskirtis"]);
writer.pridetiEilute([
    { id: 1, Suma: 250, gavejas: "Jonas", paskirtis: "Alga" },
    { id: 2, Suma: 1250, gavejas: "Arvydas", paskirtis: "Dovana" },
    { id: 3, Suma: 550, gavejas: "Petras", paskirtis: "Skola" },
]);
console.log(writer.gautiCsv());
// DARBUOTOJAI
const writerWorker = new CsvWriter(["id", "vardas", "pareigos"]);
writerWorker.pridetiEilute([
    { id: 1, vardas: "Jonas", pareigos: "Programuotojas" },
    { id: 2, vardas: "Petras", pareigos: "Dizaineris" },
]);
console.log(writerWorker.gautiCsv());
// FILMAI IŠ OMDb API
const movieWriter = new CsvWriter([
    "Title",
    "Year",
    "imdbID",
    "Type",
    "Poster",
]);
async function gautiFilmus() {
    const response = await fetch("https://www.omdbapi.com/?apikey=994672fe&s=batman");
    const data = await response.json();
    if (data.Response === "False") {
        console.log("Filmų nerasta");
        return;
    }
    const filmai = data.Search.slice(0, 10);
    movieWriter.pridetiEilute(filmai);
    console.log(movieWriter.gautiCsv());
    atvaizduotiFilmus(filmai);
}
function atvaizduotiFilmus(filmai) {
    const app = document.querySelector("#app");
    if (!app)
        return;
    app.innerHTML = "<h1>Filmai</h1>";
    filmai.forEach((filmas) => {
        app.innerHTML += `
      <div style="border: 1px solid black; padding: 10px; margin: 10px;">
        <h2>${filmas.Title}</h2>
        <p><strong>Metai:</strong> ${filmas.Year}</p>
        <p><strong>IMDB ID:</strong> ${filmas.imdbID}</p>
        <p><strong>Tipas:</strong> ${filmas.Type}</p>
        <img src="${filmas.Poster}" width="120" />
      </div>
    `;
    });
}
gautiFilmus();
//# sourceMappingURL=main.js.map