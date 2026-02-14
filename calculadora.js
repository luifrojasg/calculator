console.log("Hi, this is a new basic calculator")


let option = prompt("1 for addition /2 for subtraction /3 for multiplication  /4 for division ")
let n1 = parseFloat(prompt("add the number"))
let n2 = parseFloat(prompt("then add the other one"))
let result;

if (option == "1"){
    result = n1 + n2
    prompt("this is the result")
} 

if (option == "2"){
    result = n1 - n2
    prompt("this is the result")
}

if (option == "3"){
    result = n1 * n2
    prompt("this is the result")
}

if(option == "4"){
    result = n1 / n2
    prompt("this is the result")
} 

else{
    prompt("no valid")
}