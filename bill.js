// This program splits a restaurant bill between friends.

// Bill comes as text, like from a form
const billText = "87";
const bill = Number(billText);
const friends = 4;
const wallet = 25;
const eachFriendPays = Math.floor(bill / friends);
const remainder = bill % friends;

// Check if the number of friends is even or odd
const isEven = friends % 2 === 0;
const isOdd = friends % 2 !== 0;

const hasEnoughMoney = wallet >= eachFriendPays && bill > 0;

// Compare values using strict equality
const isBillCorrect = bill === 87;

console.log("Restaurant Bill");
console.log("----------------------");
console.log("Bill:", bill);
console.log("Number of friends:", friends);
console.log("Each friend pays:", eachFriendPays);
console.log("Remaining money:", remainder);
console.log("Is friends count even?", isEven);
console.log("Is friends count odd?", isOdd);
console.log("Does wallet have enough money?", hasEnoughMoney);
console.log("Is bill correct?", isBillCorrect);
