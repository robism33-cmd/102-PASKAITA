export class CsvWriter<T extends object> {
  private csv: string;

  constructor(private stulpeliai: (keyof T)[]) {
    this.csv = stulpeliai.join(",") + "\n";
  }

  pridetiEilute(values: T[]): void {
    const eilutes = values
      .map((value) => this.formatuotiEilute(value))
      .join("\n");

    this.csv += eilutes + "\n";
  }

  private formatuotiEilute(value: T): string {
    return this.stulpeliai
      .map((stulpelis) => this.formatuoti(value[stulpelis]))
      .join(",");
  }

  private formatuoti(value: unknown): string {
    return String(value);
  }

  gautiCsv(): string {
    return this.csv;
  }
}
