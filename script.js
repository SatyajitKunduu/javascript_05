//ARRAY
//CREATE ARRAY:
let arr=[1,2,3,4,5,6];
let arr01=["ironman","batman"];
//ARRAY INDICES:
console.log(arr[0]);
//LOOPINF OVER IN ARRAY:
//FOR LOOP:
for(let idx=0;idx<arr.length;idx++){
    console.log(arr[idx]);
}
//FOR-OF LOOP:
let cities=["delhi","bangalore","kolkata","mumbai"];
for(let city of cities){
    console.log(city);
}
//👉QUESTION-01:FOR GIVEN ARRAY WITH MARKS OF STUDENT=[85,97,44,37,76,60]-->>FIND THE AVARAGE MARKS OF THE ENTIRE CLASS.
let arr02=[85,97,44,37,76,60];
let sum=0;
for(let val of arr02){
    sum+=val;
}
let avg = sum/arr02.length;
console.log(`avg marks of the class ${avg}`);

//👉QUESTION-02:FOR GIVEN ARRAY WITH PRICE OF 5 ITEMS-->>[250,645,300,900,50]. ALL THE ITEMS HAVE AN OFFER OF 10% OFF ON THEM.CHANGE THE ARRAY TO STORE THE FINAL PRICE AFTER APPLYING OFFER.
let items = [250,645,300,900,50];
for(let idx01=1;idx01<items.length;idx01++){
    let offer = items / 10;
    
    items[1]=offer;
}
console.log(items);

//🔴METHODS OF ARRAY:
let food=["banana","roll","momo","chaowmin"];
let price=[21,3,232,33,];
//1. push() -> add to end.
console.log(food.push("chips"));
//2.pop() -> delete for end & return.
console.log(food.pop("chilli"));
//3.tostring() -> convert array to string.
console.log(food.toString(1));
//4.concact() -> joins multiple arrays & return result.
let food_price = food.concat(price);
console.log(food_price);
//5.unshift() -> add to start.
console.log(food.unshift("apple"));
//6.shift() -> delete from start & return.
console.log(food.shift(1));
//7.slice() -> return a piece of the array.(not change original array)
console.log(food.slice(1,3));
//8.splice() -> change the original array(add,replace.remove).
console.log(food.splice(1,2,"chilli patato"));
