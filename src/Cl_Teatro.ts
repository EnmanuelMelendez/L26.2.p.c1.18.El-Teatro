import Cl_Familia from "./Cl_Familia.js";
export default class Cl_Teatro {
    private acTeatro: number = 0;
    constructor(){
        this.acTeatro = 0;
    }
    procesarFamilia(f: Cl_Familia): void{
        this.acTeatro += f.totalfamilia();
    }
    totalTeatro(): number{
        return this.acTeatro;
    }
}