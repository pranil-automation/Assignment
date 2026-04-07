// Arthmetic operators:
let a : number = 40;
let b : number = 20;

console.log("Addition:"+ (a+b))
console.log("Substraction:"+ (a-b))
console.log("Multiplication:"+ (a*b))
console.log("Divison:"+ (a/b))
console.log("Modulus:"+ (a%b))
console.log("Post Increment:"+ (a++))
console.log("After Post Increment:"+ (a))
console.log("Pre Decrement:"+ (--b))


//Assigment Operators:
let c : number = 20;
console.log(c)
c += 10;
console.log("Additional Assigmnet:"+ c)
c -= 10;
console.log("Substraction: Assigmnet:"+ c)
c *= 10;
console.log("Multiplication Assigmnet:"+ c)
c /= 10;
console.log("Divison Assigmnet:"+ c)

//Comaparison Operators
let d : number = 50
let e : any = "50"

console.log("Equal to (loose): " + (d==e))
console.log("Strict Equal: " + (d===e))

console.log("Not Equal to (loose): " + (d!=e))
console.log("Strict Not Equal: " + (d!==e))
console.log("Equal to (loose): " + (d==e))
console.log("Greater than: " + (d > 50))
console.log("Smaller than: " + (d < 5))
console.log("Greater than equl to: " + (d >= 5))
console.log("Smaller than equl to: " + (d <= 5))

//Logical operators:
let i :number = 10;
let j : number = 20;

console.log("Logical AND: "+ (i < 20 && j > 10))
console.log("Logical OR: "+ (i > 20 && j >15))
console.log("Logical NOT: "+ !(i > 20))

//Ternary Operator
let age :  number = 24;
let canVote : string = (age > 18) ? "Yes you can Vote": "No You Can't Vote"
console.log("Can Vote: "+ canVote)