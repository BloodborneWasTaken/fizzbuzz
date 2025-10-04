


const userNumber = Number(prompt("add your number."))



if(userNumber % 5 == 0 && userNumber % 3 == 0){
    console.log("fizzbuzz")
}
else if(userNumber % 5 == 0){
    console.log("fizz")
}
else if(userNumber % 3 == 0){
    console.log("buzz")
}
else{
    console.log("your number isn`t divisible to 5 or 3 or both of them.")
}