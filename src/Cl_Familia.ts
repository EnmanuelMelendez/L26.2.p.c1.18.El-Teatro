export default class Cl_Familia {
    private _familia: string = "";
    private _ninos: number = 0;
    private _adultos: number = 0;
    constructor(
        familia: string,
        ninos: number,
        adultos: number
    ){
        this.familia = familia;
        this.ninos = ninos;
        this.adultos = adultos;
    }
    set familia(familia: string){
        this._familia = familia;
    }
    get familia(): string{
        return this._familia;
    }
    set ninos(ninos: number){
        this._ninos = +ninos;
    }
    get ninos(): number{
        return this._ninos;
    }
    set adultos(adultos: number){
        this._adultos = +adultos;
    }
    get adultos(): number{
        return this._adultos;
    }
    totalninos(): number{
        return this.ninos * 5;
    }
    totaladultos(): number{
        return this.adultos * 10;
    }
    totalfamilia(): number{
        return this.totalninos() + this.totaladultos();
    }
}