//a) print login and the opentaps string from the URL?
//http://leaptaps.com/opentaps/control/login

let url = "http://leaptaps.com/opentaps/control/login"

let results = url.split("/")

console.log(results[5])
console.log(results[3])

//b) count the number of vowels in a string "cucumber"

function vowels(str){

let count = 0
let vowel = "aeiou"

for(let i=0; i<str.length;i++){
    if(vowel.includes(str[i].toLowerCase())){
        count ++
    }
}
 console.log("Number of vowels:" +  count)
}
vowels("cucumber")

//c)Write a Javascript program to find the largest three digit number

function largestThreeDigitNumber(){

let largest = 0

for(let i=100; i<=999; i++){
    if(i>largest){
        largest = i
    }
}

console.log(largest)
}
largestThreeDigitNumber()