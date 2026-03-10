import Cl_Familia from "./Cl_Familia.js";
export default class Cl_Teatro {
    acTeatro = 0;
    constructor() {
        this.acTeatro = 0;
    }
    procesarFamilia(f) {
        this.acTeatro += f.totalfamilia();
    }
    totalTeatro() {
        return this.acTeatro;
    }
}
