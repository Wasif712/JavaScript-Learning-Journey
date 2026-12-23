console.log('Javascript is Initializing');

function func1(name) {
    console.log("Hi " + name + "!");
    console.log("Hi " + name + ". How Are You");
    console.log("Hi " + name + ". what about you");
    console.log("My name is " + name);
}
func1("Wasif")
func1("Moiz")

function sum(a, b, c = 0) {
    console.log(a, b, c);
    return (a + b + c);
}
add1 = sum(4, 6, 5);
add2 = sum(10, 20);
console.log("The Sum Of These Two Numbers Is :", add1);
console.log("The Sum Of These Two Numbers Is :", add2);

const m = (e) =>{
    console.log("This Is  Number", e);
}
m(75);
m(59);
m(86);
m(0);
m(14);