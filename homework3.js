//დაწერეთ ფუნქცია რომელსაც გადასცემ ორ რიცხვს (m,n) და დააბრუნებს რომელიც მეტია იმ რიცხვს , თუ რიცხვები ტოლია დააბრუნებს 0 -ს
// function numbers(m, n){
//     if(m>n){
//         return m
//     }
//     else if(n>m){
//         return n
//     }else{
//         return 0
//     }
// }

// console.log(numbers(7, 5))

//დაწერეთ ფუნქცია რომელსაც გადასცემთ ორ ცვლადს(რიცხვს), დააბრუნეთ რიცხვების ჯამი
// let m = 5
// let n = 7
// function numbersum(m,n){
//     return m+n
// }

// console.log(numbersum(5,7))

//დაწერეთ ფუნქცია რომელიც დააბეჭდავს თქვენ სახელს და გვარს ( ფუნქციას არ აქვს პარამეტრი)
// function person(){
//     return "Khatia Gaprindashvili"
// }
// console.log(person())

//დაწერეთ ფუნქცია ორი პარამეტრით : firstname და lastname დააბრუნეთ სრული სახელი და დაბეჭდეთ ( ფუნქცია აბრუნებს სრულ სახელს და ფუნქციის გარეთ ბეჭდავთ)
// function person(firstName, lastName){
//      return firstName + " "+ lastName
//  }

//  console.log(person("Khatia", "Gaprindashvili"))


//Დაწერეთ ფუნქცია რომელსაც გადასცემთ ერთ რიცხვს (n) და ფუნქციამ უნდა დააბრუნოს 1 დან ამ რიცხვამდე  (n-მდე) რიცხვების ნამრავლი
// function multiply(n) {
//     let result = 1;

//     for (let i = 1; i <= n; i++) {
//         result *= i;
//     }

//     return result;
// }

// console.log(multiply(3))



//Შემდეგი დავალებებისთვის გამოიყენეთ :ობიექტი student - რომელსაც აქვს შემდეგი properties: firstName, lastName, age, scores (scores არის შემდეგი რიცხვების მასივი: 4,7,5,3,2) და მეთოდი fullName რომელიც აბრუნებს სტუდენტის სრულ სახელს ( ობიექტი შეიცავს მეთოდს, ცალკე ფუნქციად არ უნდა დაწეროთ ) 

let student = {
    firstName: "Will",
    lastName: "Smith",
    age: 45,
    scores: [4, 7, 5, 3, 2],
    
    fullName: function() {
        return student.firstName + " " + student.lastName;
    }
}

function sum(scores){
    let s = 0
    for (let i = 0; i < scores.length; i++){
        s += scores[i]
    }

    return s
}


console.log(student.fullName())
console.log(sum(student.scores))
console.log(student.firstName, student.age)