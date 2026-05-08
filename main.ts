import { CsvWriter } from "./csvWriter.js";

interface Mokejimas {
  id: number;
  Suma: number;
  gavejas: string;
  paskirtis: string;
}

interface Darbuotojas {
  id: number;
  vardas: string;
  pareigos: string;
}

interface Filmas {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("Nerastas #app elementas");
}

const writer = new CsvWriter<Mokejimas>(["id", "Suma", "gavejas", "paskirtis"]);

writer.pridetiEilute([
  { id: 1, Suma: 250, gavejas: "Jonas", paskirtis: "Alga" },
  { id: 2, Suma: 1250, gavejas: "Arvydas", paskirtis: "Dovana" },
  { id: 3, Suma: 550, gavejas: "Petras", paskirtis: "Skola" },
]);

const writerWorker = new CsvWriter<Darbuotojas>(["id", "vardas", "pareigos"]);

writerWorker.pridetiEilute([
  { id: 1, vardas: "Jonas", pareigos: "Programuotojas" },
  { id: 2, vardas: "Petras", pareigos: "Dizaineris" },
]);

app.innerHTML = `
  <h1>CSV duomenys</h1>

  <h2>Mokėjimai</h2>
  <pre>${writer.gautiCsv()}</pre>

  <h2>Darbuotojai</h2>
  <pre>${writerWorker.gautiCsv()}</pre>

  <h2>Filmai</h2>
  <div id="filmai">Kraunami filmai...</div>
`;

async function gautiFilmus(): Promise<void> {
  const response = await fetch(
    "https://www.omdbapi.com/?apikey=994672fe&s=batman",
  );

  const data = await response.json();

  const filmaiDiv = document.querySelector<HTMLDivElement>("#filmai");

  if (!filmaiDiv) return;

  if (data.Response === "False") {
    filmaiDiv.innerHTML = `<p>Filmų nerasta: ${data.Error}</p>`;
    return;
  }

  const filmai: Filmas[] = data.Search.slice(0, 10);

  const movieWriter = new CsvWriter<Filmas>([
    "Title",
    "Year",
    "imdbID",
    "Type",
    "Poster",
  ]);

  movieWriter.pridetiEilute(filmai);

  filmaiDiv.innerHTML = `
    <pre>${movieWriter.gautiCsv()}</pre>
    ${filmai
      .map(
        (filmas) => `
          <div style="border: 1px solid black; padding: 10px; margin: 10px;">
            <h3>${filmas.Title}</h3>
            <p><b>Metai:</b> ${filmas.Year}</p>
            <p><b>IMDB ID:</b> ${filmas.imdbID}</p>
            <p><b>Tipas:</b> ${filmas.Type}</p>
            <img src="${filmas.Poster}" width="120" />
          </div>
        `,
      )
      .join("")}
  `;
}

gautiFilmus();
