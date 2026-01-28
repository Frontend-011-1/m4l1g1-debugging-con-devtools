let resultado = document.getElementById('resultado');
let form = document.getElementById('formSuma');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // comportamiento default es recargar pagina
  actualizarResultado();
});

function actualizarResultado() {
  let label1 = obtenerNum1();
  let label2 = obtenerNum2();

  // let suma = label1 + label2;
  let suma = parseInt(label1) + parseInt(label2);
  resultado.textContent = label1 + ' + ' + label2 + ' = ' + suma; // 2 + 2 = 4
  // resultado.textContent = `${label1} + ${label2} = ${suma}`
}

function obtenerNum1() {
  // hoisting
  return document.getElementById('num1').value;
}

function obtenerNum2() {
  return document.getElementById('num2').value;
}

// Mensajes de consola
console.log('Mensaje informativo');

console.warn('Mensaje de Advertencia');

console.error('Mensaje de error');

const persona = {
  nombre: 'Juan',
  apellido: 'Pérez',
  edad: 25,
};

console.log(persona);
console.table(persona);

const personas = [
  {
    nombre: 'Juan',
    apellido: 'Pérez',
    edad: 25,
  },
  {
    nombre: 'Ana',
    apellido: 'López',
    edad: 44,
  },
  {
    nombre: 'Carlitos',
    apellido: 'Buendía',
    edad: 78,
  },
];
console.log(personas);
console.table(personas);

// Tipo de motor que usa mi navegador
console.log(navigator.userAgent);
