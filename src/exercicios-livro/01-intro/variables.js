// path: src/exercicios-livro/01-intro/variables.js

// Tipos de Variáveis em JavaScript
var num = 1; // Declaração de variável numérica, saída: 1
num = 3; // Modificação da variável numérica, saída: 3

var price = 1.5; // Declaração de variável com decimal ou ponto flutuante, saída: 1.5

var myName = "Packt"; // Declaração de variável string, saída: "Packt"

var trueValue = true; // Declaração de variável booleana, saída: true

var nullVal = null; // Declaração de variável nula, saída: null

var undefinedVal; // Declaração de variável indefinida, saída: undefined

console.log(`\nTipos de Variáveis em JavaScript:`);
console.log("num:", num); // Exibe o valor atual da variável num
console.log("price:", price); // Exibe o valor atual da variável price
console.log("myName:", myName); // Exibe o valor atual da variável myName
console.log("trueValue:", trueValue); // Exibe o valor atual da variável trueValue
console.log("nullVal:", nullVal); // Exibe o valor atual da variável nullVal
console.log("undefinedVal:", undefinedVal); // Exibe o valor atual da variável undefinedVal

console.log(`\nEscopo de Variáveis:`);
var myVariable = "I am global"; // Variável global
myOtherVariable = "I am also global"; // Variável global sem var, let ou const

function myFunction() {
  var myVariable = "I am local"; // Variável local ao escopo da função
  return myVariable; // Retorna o valor da variável myVariable
}

function myOtherFunction() {
  myOtherVariable = "I am also local"; // Modifica a variável global
  return myOtherVariable; // Retorna o valor da variável myOtherVariable
}

console.log(myVariable); // Exibe o valor local de myVariable
console.log(myFunction()); // Exibe o valor retornado pela função myFunction
console.log(myOtherVariable); // Exibe o valor global de myOtherVariable
console.log(myOtherFunction()); // Exibe o valor retornado pela função myOtherFunction
console.log(myOtherVariable); // Exibe o valor modificado de myOtherVariable

console.log(`\nOperadores:`);
var number = 0; // Declaração da variável number
number = number + 2; // Adição, soma 2 à variável number, saída: 2
number = number * 3; // Multiplicação, multiplica a variável number por 3, saída: 6
number = number / 2; // Divisão, divide a variável number por 2, saída: 3

number++; // Incremento, adiciona 1 à variável number, saída: 4
number--; // Decremento, subtrai 1 da variável number, saída: 3

number += 1; // Adição composta, adiciona 1 à variável number, saída: 4
number -= 2; // Subtração composta, subtrai 2 da variável number, saída: 2
number *= 3; // Multiplicação composta, multiplica a variável number por 3, saída: 6
number /= 2; // Divisão composta, divide a variável number por 2, saída: 3
number %= 3; // Módulo, resto da divisão de number por 3, saída: 0

console.log(`number == 1: ${number == 1}`);
console.log(`number === 1: ${number === 1}`);
console.log(`number !== 1: ${number !== 1}`);
console.log(`number > 1: ${number > 1}`);
console.log(`number >= 1: ${number >= 1}`);
console.log(`number <= 1: ${number <= 1}`);
console.log(`true && false: ${true && false}`);
console.log(`true || false: ${true || false}`);
console.log(`!true: ${!true}`);

console.log(`\nTipos de Operadores:`);
console.log(`typeof number: ${typeof number}`); // Exibe o tipo da variável number
console.log(`typeof myName: ${typeof myName}`); // Exibe o tipo da variável myName
console.log(`typeof true: ${typeof true}`); // Exibe o tipo da variável true
console.log(`typeof [1,2,3]: ${typeof [1, 2, 3]}`); // Exibe o tipo da variável [1,2,3]
console.log(`typeof {name: "Packt"}: ${typeof { name: "Packt" }}`); // Exibe o tipo do objeto {name: "Packt"}

console.log(`\nOperador delete:`);
var myObj = { name: "Packt", age: 5 }; // Declaração de um objeto
console.log("Before delete:", myObj);
delete myObj.age; // Uso do operador delete
console.log("After delete:", myObj);
