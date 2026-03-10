export default class Cl_Familia {
    _familia = "";
    _ninos = 0;
    _adultos = 0;
    constructor(familia, ninos, adultos) {
        this.familia = familia;
        this.ninos = ninos;
        this.adultos = adultos;
    }
    set familia(familia) {
        this._familia = familia;
    }
    get familia() {
        return this._familia;
    }
    set ninos(ninos) {
        this._ninos = +ninos;
    }
    get ninos() {
        return this._ninos;
    }
    set adultos(adultos) {
        this._adultos = +adultos;
    }
    get adultos() {
        return this._adultos;
    }
    totalninos() {
        return this.ninos * 5;
    }
    totaladultos() {
        return this.adultos * 10;
    }
    totalfamilia() {
        return this.totalninos() + this.totaladultos();
    }
}
