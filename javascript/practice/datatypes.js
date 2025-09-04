//Datatypes and their values

//STRINGS
var word ="this is a string";
var text ="this is also another one";
var newWord = "all this are strings";

var commas = "i/'ll be going to school tomorrow";
var hiscom = "He said \"He did not take the money\",And I believed him";

document.write(word+"<br>");
document.write(text+"<br>");
document.write(newWord+"<br>");
document.write("String can be written this way tooso we are <br>");
document.write(hiscom+"<br>");

//Number data type

var x=10, y=25, a=15.9, b=11.22

document.write(x+a+"<br>");
document.write(y*b+"<br>");
document.write(a-b+"<br>");
document.write(b/x+"<br>");

 Boolean  // SEARCH ABOUT
var isReading = true;  // yes, i'm reading
var isSleeping = false; //no i'm  not sleeping
var a = 2, b = 5, c = 10;

alert("output for Booleans"+b > a) //output:true
alert("output for Booleans"+b > c) //output:false

//undefined
var a;
var b = "Hello World!"

document.write("<h1>This is an output from an undefined </h1>"+"<br>");
document.write(a+"<br>") // output: undefined
document.write(b+"<br>") // output: hello World!

//NULL Datatype
var a = null;
document.write(a+"<br>"); //output: null

var b = "Hello World!"
document.write(b+"<br>"); //output: Hello World!

b = null;
document.write("<h1>this is an output from a Null</h1>"+"<br>");
document.write(b+"<br>") // output: null

//object datatype
var emptyobject = {};
var person  = {"name": "clark", "surname": "kent", "age": "36"};

//For batter reading
var car = {
    "modal": "BMW X3",
    "color": "white",
    "doors": 5
}

document.write("<h1>this is an output from an object</h1>"+"<br>");
document.write(car+"<br>");

//Arrays
var color = ["Red","Yellow","Green","Orange"]
var cities = ["London", "Paris", "New York"]

document.write("<h1>this is an output from an array</h1>"+"<br>");
document.write(color[0]+"<br>"); // output:Red
document.write(cities[2]+"<br>"); // output:New York

//function datatype
var greeting = function(){
    return "Hello World!";
}

//Check the type of greeting variable
document.write(typeof greeting+"<br>") // output: function
document.write(greeting()+"<br>"); //output: Hello World!

function creatGreeting(name){
    return "Hello,"+ name;
}

function displayGreeting(greetingFunction, userName){
    return greetingFunction(userName);
}

document.write("<h1>this is an output from a function</h1>"+"<br>");
var result = displayGreeting(creatGreeting, "Danni El");
document.write(result+"<br>"); // output: Hello, Peter

//Typeof operator
document.write("<h1>this is an output from a typeof operator</h1>"+"<br>");

document.write(typeof 15+"<br>"); //Returns: "number"
document.write(typeof 42.7+"<br>"); //Returns: "number"
document.write(typeof 2.5e-4+"<br>"); //Returns: "number"
document.write(typeof Infinity+"<br>"); //Returns: "number"
document.write(typeof NaN+"<br>"); //Returns: "number".Despite being "Not-A-Number"

//strings
document.write(typeof ''+"<br>") //Return: "string"
document.write(typeof 'hello'+"<br>") //Return: "string"
document.write(typeof '12'+"<br>"); //Returnd: "string". Number within quotes is typeof string

//Booleans
document.write(typeof true+"<br>"); // Returns: "boolean"
document.write(typeof false+"<br>"); // Returns: "boolean"

//undefined
document.write(typeof undefined+"<br>"); // Returns: "undefined"
document.write(typeof underClearedVariable+"<br>"); // Returns: "undefined"

//Null
document.write(typeof Null+"<br>"); // Returns: "object"

//object
document.write(typeof {name: "John", age: 18}+"<br>"); // Returns: "object"

//Arrays
document.write(typeof [1, 2, 4]+"<br>"); // Returns: "object"

//Functions
document.write(typeof function(){}+"<br>"); // Returns: "object"

