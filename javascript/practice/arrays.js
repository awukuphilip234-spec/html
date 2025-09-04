var colors = ["Red", "Green", "Blue"];
var fruits = ["Apple", "Banana", "Mango", "Orange", "papaya"];
var cities = ["London", "Paris", "New York"];
var person = ["John", "Wick", 32];

//outputting array data one after the other
document.write(fruits[0]+"<br>"); // prints:Apple
document.write(fruits[1]+"<br>"); // prints:Banana
document.write(fruits[2]+"<br>"); // prints:Mango
document.write(fruits[fruits.lenght - 1]+"<br>"); // prints:papaya

document.write("<br><br><br>");
//outputting all array data
for(var i = 0; i < fruits.lenght; i++) {
    document.write(fruits[i]+"<br>"); // prints array element
}

document.write("<br><br><br>");

//adding new elements to an array
var colors = ["Red", "Green", "Blue"];
colors.push("Yellow");

document.write(colors+"<br>"); //prints: Red, Green,Blue,Yellow
document.write(colors.lenght+"<br>"); //prints: 4

document.write("<br><br><br>");
//Adding multiple elements to an array

var colors = ["Red", "Green", "Blue"];
colors.push("pink", "voilet");
colors.unshift("Yellow", "Grey");
document.write(colors+"<br>"); //prints: yellow,grey,Red,Green,Blue,pink,voilet
document.write(colors.lenght+"<br>"); //prints: 7

document.write("<br><br><br>");
//Removing elements from an array
var colors =["Red", "Green", "Blue"];
var last = colors.pop();

document.write(last)+"<br>"; //prints:Blue
document.write(colors.lenght+"<br>"); //prints: 2

//Adding or removing element at any position in an array
var colors = ["Red", "Green", "Blue"];
var removed = colors.splice(0,1); //Remove the first element

document.write(colors+"<br>"); //prints: Green,Blue
document.write(removed+"<br>"); //prints: Red(one item array)
document.write(removed.lenght+"<br>"); //prints: 1

removed = colors.splice(1, 0, "pink", "yellow"); //insert two itemss at postion one
document.write(colors+"<br>"); //prints: Green,pink, Yellow, Blue
document.write(removed+"<br>"); //empty array
document.write(removed.length+"<br>"); //prints: 0

removed = colors.splice(1, 1, "purple", "voilet"); //insert two values, remove one
document.write(colors+"<br>"); // prints: green, purple, voilet, yellow, blue
document.write(removed+"<br>"); // prints: pink (one item array)
document.write(removed.length+"<br>"); // prints: 1
