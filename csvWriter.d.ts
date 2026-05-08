export declare class CsvWriter<T extends object> {
    private stulpeliai;
    private csv;
    constructor(stulpeliai: (keyof T)[]);
    pridetiEilute(values: T[]): void;
    private formatuotiEilute;
    private formatuoti;
    gautiCsv(): string;
}
//# sourceMappingURL=csvWriter.d.ts.map