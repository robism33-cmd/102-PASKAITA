export class CsvWriter {
    stulpeliai;
    csv;
    constructor(stulpeliai) {
        this.stulpeliai = stulpeliai;
        this.csv = stulpeliai.join(",") + "\n";
    }
    pridetiEilute(values) {
        const eilutes = values
            .map((value) => this.formatuotiEilute(value))
            .join("\n");
        this.csv += eilutes + "\n";
    }
    formatuotiEilute(value) {
        return this.stulpeliai
            .map((stulpelis) => this.formatuoti(value[stulpelis]))
            .join(",");
    }
    formatuoti(value) {
        return String(value);
    }
    gautiCsv() {
        return this.csv;
    }
}
//# sourceMappingURL=csvWriter.js.map