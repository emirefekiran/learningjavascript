// Butun veri tipleri JavaScript'te bir veri tipine sahiptir. Örneğin, sayılar, dizeler, booleanlar, null ve undefined gibi veri tipleri vardır. 

let numOne = 3
let numTwo = 3

console.log( numOne == numTwo )

let js = "Javascript"
let py = "Python"

console.log( js == py ) 

let lightOn = true
let lightOff = false

console.log( lightOn == lightOff )

let nums = [ 1, 2, 3,]

console.log(nums)

nums[1] = 2 

console.log(nums)

let nums1 = [1, 2, 3]
// let nums2 = [1, 2, 3]
let nums2 = nums1 

console.log( nums1 == nums2 )

let user1 = {
   name: "Emir",
    surname: "Kiran"
}

let user2 = {
    name: "Emir",
    surname: "Kiran"
}   

console.log( user1 == user2 )

let userFirstName = "Emir"
let userSecondName = "Efe"
let surname = "Kiran"

let fullName = userFirstName + "  " + userSecondName + "  " + surname
console.log(fullName)

let dizi = ["e", "m", "i", "r"]


// Degerler
let firstName = "Emir"
let lastName = "Kıran"
let country = "Türkiye"
let city = "Adana"
let age = "14"
let isMarried = false
let year = 2026

// typeof operator kullanımı
console.log(typeof firstName)
console.log(typeof lastName)
console.log(typeof country)
console.log(typeof city)
console.log(typeof age)
console.log(typeof isMarried)
console.log(typeof year)
