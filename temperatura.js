import promptSync from 'prompt-sync';
const prompt = promptSync();


let celcius = Number(prompt('Ingresa la temperatura que quieres transformar: '));
let fahrenheit = 0;
let kelvin = 0;

function celciusFahrenheit (){
    fahrenheit = (celcius * (9/5)) + 32; 
    console.log ('La conversion a Fahrenheit es: ', fahrenheit, '°')
}

function celciusKelvin (){
    kelvin = celcius + 273.15; 
    console.log ('La conversion a Kelvin es: ', kelvin, '°')
}

console.log (celciusFahrenheit());
console.log (celciusKelvin());
