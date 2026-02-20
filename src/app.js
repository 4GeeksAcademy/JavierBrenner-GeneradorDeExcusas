import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


window.onload = function() {
  //write your code here

let who = ['El Perro', 'Mi Abuela', 'El Heladero', 'La Rata'];
let action = ['comió', 'orinó', 'chocó', 'rompió'];
let what = ['mi tarea', 'mi iphone 17 pro', 'el auto'];
let when = ['antes de irse', 'cuando yo estaba durmiendo', 'cuando yo estaba robando', 'mientras comia', 'mientras yo hacia yoga'];

function getRandom(array) {
 let iRandom = Math.floor(Math.random() * array.length);
 return array[iRandom];
  
}

function excusaGenerada() {
  return getRandom(who) + " " + getRandom(action) + " " + getRandom(what) + " " + getRandom(when);

}

  document.getElementById("excuse").innerHTML = excusaGenerada();
};


