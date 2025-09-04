function setStyle() {
    //selecting element
    var elem = document.getElementById("intro");

    //Applying styles on element
    elem.style.color = "blue";
    elem.style.fontSize = "18px"
    elem.style.fontWeight = "bold"


//Selecting elements
var elem = document.getElementById("intro1");

//Applying styles on element
elem.style.color = "blue";
elem.style.fontSize = "18px";
elem.style.fontWeight = "bold";
}

//selecting elements
var elem = document.getElementById("intro1");

//getting style information from element
document.write(elem.style.color + "<br>"); //print: red
document.write(elem.style.fontSize + "<br>"); //print: 20px
document.write(elem.style.fontstyle + "<br>"); //print: nothing

//selecting element
var elem = document.getElementById("intro2");

//Getting computed style information
var style = window.getComputedStyle(elem);

document.write(style.getPropertyValue("color")+"<br>"); //print: rgb(255, 0, 0)
document.write(style.getPropertyValue("font-Size")+"<br>"); //print: 20px
document.write(style.getPropertyValue("font-Weight")+"<br>"); //print:700
document.write(style.getPropertyValue("font-style")); //print:italic

// selecting element
var elem = document.getElementById("info");

elem.className = "note"; //Add or replace all classes with note class
elem.className += "highlight"; //Add a new class heighlight

/*
//selecting element
var elem = document
var elem = document.getElementById("info");

elem.classList.add("hide"); //Add a new class
elem.classList.add("note", "highlight"); //Add multiple classes
elem.classList.remove("hide"); //Remove a class
elem.classList.remove("disabled, "note"); //Remove multiple classes
elem.classList.add("visible"); //if class exists remove it, if not add it

//Determine if class exist
if (elem.classList.contains("highlight")) {
    alert("The specified class exists on the element.");
}
*/