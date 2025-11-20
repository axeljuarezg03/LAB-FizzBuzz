// Definimos el límite superior de la iteración
const LIMITE = 1000;

// Bucle para iterar desde 1 hasta el límite 1000
for (let i = 1; i <= LIMITE; i++) {

  // La variable de salida se inicia como una cadena vacía en cada ciclo.
  let salida = "";

  // Primera verificación: ¿Es divisible por 3?
  // Si lo es, se pone "Fizz" a la cadena de salida.
  if (i % 3 === 0) {
    salida = salida + "Fizz";
  }

  // Segunda verificación: ¿Es divisible por 5?
  // Si lo es,se pone "Buzz" a la cadena de salida.
  if (i % 5 === 0) {
    salida = salida + "Buzz";
  }

  // Comprobación final:
  // Si la cadena de salida está vacía, significa que no fue divisible ni por 3 ni por 5.
  if (salida === "") {
    // Si está vacía, imprimimos el número.
    console.log(i);
  } else {
    // Si NO está vacía, imprimimos la cadena que ahora contiene "Fizz", "Buzz" o "FizzBuzz".
    console.log(salida);
  }
}
