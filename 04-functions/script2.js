console.log("This is Function Code.")

function func2(id) {
    console.log("Employee Id is " + id + ".")
}
function func3(work) {
    console.log("Employee Work is " + work + ".");
}
function func1(name) {
    console.log("Employee Name is " + name + ".");
    func2(77)
    func3("Designer")
}


func1("Wasif");
func1("Moiz");

function plus1(x , y) {
    console.log( x + y)
}

plus1(7 , 10);

function plus(a, b) {
    //  console.log(a + b);
    return a + b
}

sum = plus(3, 8)
console.log("The Sum of These Two Numbers is : ", sum)

console.log("ARROW FUNCTIONS")
const func4 = (w) =>{
    console.log("These are Numbers",w)
}

func4(77);
func4(43);
func4(68);
func4(0);