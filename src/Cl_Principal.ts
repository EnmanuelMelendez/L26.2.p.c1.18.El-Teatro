//**18.	EL TEATRO
//En un teatro hay cierta cantidad de entradas para niños y para adultos. Las de adulto cuestan $10, 
//las de niños $5. Cuando llega una familia se indica la cantidad de adultos y niños que asisten. 
//Determinar cuánto paga cada familia, y cuánto recibe el teatro en total.
//Cuando se analizaron preliminarmente los requerimientos, se observó que habiendo 20 entradas para 
//niños y 10 para adultos, y procesando las familias Gil (con 3 niños y 2 adultos), Ramos (con 5 niños y 1 adulto),
//Pérez (con 4 adultos) y Carmona (con 1 adulto y 2 niños), la salida debería ser como la siguiente:
//La familia Gil debe pagar $35
//La familia Ramos debe pagar $35
//La familia Pérez debe pagar $40
//La familia Carmona debe pagar $20

//El teatro recibe $130 en total*/

import Cl_Familia from "./Cl_Familia.js";
import Cl_Teatro from "./Cl_Teatro.js";

let teatro = new Cl_Teatro();

const familia1 = new Cl_Familia("Gil", 3, 2);
const familia2 = new Cl_Familia("Ramos", 5, 1);
const familia3 = new Cl_Familia("Perez", 0, 4);
const familia4 = new Cl_Familia("Carmona", 2, 1);

teatro.procesarFamilia(familia1);
alert(`Total a pagar por la familia ${familia1.familia}: $${familia1.totalfamilia()}`);
teatro.procesarFamilia(familia2);
alert(`Total a pagar por la familia ${familia2.familia}: $${familia2.totalfamilia()}`);
teatro.procesarFamilia(familia3);
alert(`Total a pagar por la familia ${familia3.familia}: $${familia3.totalfamilia()}`);
teatro.procesarFamilia(familia4);
alert(`Total a pagar por la familia ${familia4.familia}: $${familia4.totalfamilia()}`);

alert(`Total reacaudado por el teatro: $${teatro.totalTeatro()}`);