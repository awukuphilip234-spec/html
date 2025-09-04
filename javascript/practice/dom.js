//Document Object Model

//selecting elements with id mark
var match = document.getElementById("mark");

//highlighting element's background
match.style.background="yellow";


//selecting elements wwith class test
var matches = document.getElementsByClassName("test");

//Display the selected elements count
document.write("Number of selected elements: " + matches.length);

//Applying bold style to first element in selection
matches[0].style.fontWeight = "bold";

//Applying italic style to last element in setion
matches[matches.lenght-1].style.fontStyle = "italic";

//highlighting each element's background throgh loop
for(var elem in matches) {
    matches[elem].style.background = "yellow";
}

//selecting all paragraph elements 
var matches = document.getElementsByClassName("p");

//printing the number of selected paragraphs
document.write("Number of selected elements: " + matches.length);

//highlighting each pagagraph's background throgh loop
for(var elem in matches) {
    matches[elem].style.background ="yellow";
}

//selecting all the li elements
var matches = document.querySelectorAll("ul li");

//printing the number of selected li elemens
document.write("Number of selected elements: " + matches.length + "<hr>")

// printing the content of selected li elements
for(var elem of matches) {
    document.write(elem.innerHTML + "<br>");
}

//Applying line through style to first li element with class tick
matches=document.querySelectorAll("ul li.tick");
matches[0].style.textDecoration = "line-through";