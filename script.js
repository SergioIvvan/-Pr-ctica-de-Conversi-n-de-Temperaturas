const prompt = require('prompt-sync')();

function solicitarTemperatura() {
  const entrada = prompt("Ingresa la temperatura en grados Celsius: ");
  const celsius = parseFloat(entrada);

  if (isNaN(celsius)) {
    console.log("¡Error! ingresa un número válido.");
    solicitarTemperatura(); 
  } else {
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    console.log(`La temperatura ingresada en Celsius es: ${celsius} °C`);
    console.log(`En grados Fahrenheit son: ${fahrenheit.toFixed(2)} °F`);
    console.log(`En Grados Kelvin son: ${kelvin.toFixed(2)} K`);
  }
}

solicitarTemperatura();
