let notas = [8, 7, 6, 9, 10];
let soma = 0;
for(let i = 0; i < notas.length; i ++){
    soma += notas [i];
};
let media = soma/notas.length;
console.log("A média é:", media);

for (let x = 1; x <= 5; x++){
    console.log("Contando:", x);
};

let numero = 7;
console.log(`Tabuada do ${numero}`);
for(let i = 1; i<= 10; i++){
    let resultado = numero * i;
    console.log(`${numero} * ${i} = ${resultado}`);
};


let frutas = [ "Maça", "Banana", "Laranja"];
console.log(frutas.length);
console.log(frutas);
frutas.push("Manga");
console.log(frutas);
console.log(frutas.length);
frutas.pop();
frutas.pop();
console.log(frutas);
frutas.pop();
frutas.pop();
console.log(frutas);
frutas.push("Uva");
frutas.push("Amora");
frutas.push("Mexerica", "Abacate","Abacaxi");
console.log(frutas);
console.log("A fruta na posição 1 é: ", frutas[1]);
console.log(frutas.length);
console.log("O total de registros ", frutas.length + 1, "frutas.");
frutas.unshift("Cereja");
console.log(frutas);
for(const fruta of frutas){
    console.log(frutas);
};