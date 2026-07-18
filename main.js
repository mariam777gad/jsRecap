/* 
1. Convert the string "123" to a number and add 7. (0.5 Grade)
• Output Example: 130
*/
const str = '123'
const res = Number(str) + 7
console.log(res)


/* 
2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
• Input Example: 0
• Output Example: "Invalid"
*/
const variable = 0
if (!variable) {
    console.log("Invalid")
} else {
    console.log("Valid")
}


/* 
3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
• Output Example:1, 3, 5, 7, 9
*/
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue
    }
    console.log(i)
}

/* 
4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
• Input Example: [1, 2, 3, 4, 5]
• Output Example: [2,4]
*/
const arrNum = [1, 2, 3, 4, 5]
const evens = arrNum.filter((num) => {
    return num % 2 === 0
})
console.log(evens)


/* 
5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
• Input Example: [1, 2, 3], [4, 5, 6]
• Output Example: [1, 2, 3, 4, 5, 6]
*/
const firstArray = [1, 2, 3]
const secondArray = [4, 5, 6]
const merged = [...firstArray, ...secondArray]
console.log(merged)

/* 
6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
• Input Example: 2
• Output Example: “Monday”
*/
const dayNum = 2;
switch (dayNum) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day number");
}

/* 
7. Create an array of strings and return their lengths using map method (0.5 Grade)
• Input: ["a", "ab", "abc"]
• Output Example: [1, 2, 3]
*/
const arrstr = ["a", "ab", "abc"]
const lengths = arrstr.map((str) => {
    return str.length
})
console.log(lengths)


/* 
8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
• Input Example: 15
• Output Example: “Divisible by both”
*/
function checkDivisibleNum(num) {
    if (num % 3 === 0 && num % 5 == 0) {
        console.log('Divisible by both')
    } else {
        console.log("Not divisible by 3 & 5")
    }
}
checkDivisibleNum(15)

/* 
9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
• Input Example: 5
• Output Example: 25
*/
const square = (num) => num ** 2
console.log(square(5))


/* 
10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
• Input Example: const person = {name: 'John', age: 25}
• Output Example: 'John is 25 years old'
 */
function getPersonData(person) {
    const { name, age } = person
    return `${name} is ${age} years old`
}
console.log(getPersonData({ name: 'John', age: 25 }))


/* 
11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
• Input Example: 1, 2, 3, 4, 5
• Output Example: 15
*/
const sum = (num1, num2, num3, num4, num5) => num1 + num2 + num3 + num4 + num5;

console.log(sum(1, 2, 3, 4, 5));

/* 
12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
• Output Example: “Success”
*/

function getMessage() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}
getMessage().then((result) => console.log(result));

/* 
13. Write a function to find the largest number in an array. (0.5 Grade)
• Input Example: [1, 3, 7, 2, 4]
• Output Example: 7
*/
function findLargest(arr) {
    return Math.max(...arr);
}
console.log(findLargest([1, 3, 7, 2, 4]));



/* 
14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
• Input Example: name: "John", age: 30}
• Output Example: ["name", "age"]
*/
function getKeys(arr) {
    let arrKeys = []
    for (let key in arr) {
        arrKeys.push(key)
    }
    console.log(arrKeys)
}
getKeys({ name: "John", age: 30 })



/* 
15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
• Input: "The quick brown fox"
• Output: ["The", "quick", "brown", "fox"]
*/
function splitString(str) {
    return str.split(" ")
}
console.log(splitString("The quick brown fox"))