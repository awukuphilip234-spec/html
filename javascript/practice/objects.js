var person = {
    name: "peter",
    age: 28,
    gender: "male",
    displayName: function() {
        alert(this.name);
    }
};

document.write("my name is "+person.name+"<br>");
person.displayName();