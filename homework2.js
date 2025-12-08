//  Დაბეჭდეთ რიცხვები 2 დან 8 მდე
// for(i = 2; i < 8; i++){
//     console.log(i)
// }


//  5 დან 35 - ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი (უნდა დაიბეჭდოს 5,9,13…)
// for(i = 5; i<=35; i+=4){
//     console.log(i)
// }


// დაბეჭდეთ 3 დან 8 მდე რიცხვების ნამრავლი

// let m = 1
// for(i = 3; i < 8; i++){
//     m *= i
// }
// console.log(m)


//Გამოაცხადეთ ობიექტი person რომელსაც აქვს firstName, lastName, age და დაბეჭდეთ person-სრული სახელი ( სახელი და გვარი)

// let person = {
//     firstName: "Will",
//     lastName: "Smith",
//     age: 45
// }
// console.log(person.firstName, person.lastName)



// დაბეჭდეთ მეოთხე დავალებაში გამოცხადებული პერსონის თითოეული property value 
// let person = {
//     firstName: "Will",
//     lastName: "Smith",
//     age: 45
// }
// for (let key in person) {   
//     console.log(person[key]) 
// }



//დაწერეთ მასივი fruits ელემენტებით ["Apple", "Banana", "Orange"]; დაბეჭდეთ მასივის თითოეული წევრი.
let fruits = ["Apple", "Banana", "Orange"]

for(let i = 0; i < fruits.length; i++){
    console.log(fruits[i])
}

// დაამატეთ fruits მასივის თავში Grapes და ბოლოში  Pineapples დაბეჭდეთ fruits
fruits.unshift("Grapes")
fruits.push("Pineapples")
console.log(fruits)

// დაბეჭდეთ fruits მასივის ყოველი მეორე ელემენტი და მისი ინდექსი

for( let i = 0; i < fruits.length; i+=2){
    console.log(i, fruits[i])
}