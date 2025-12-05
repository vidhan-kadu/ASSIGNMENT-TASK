// 1. Difference between var, let, const (scope)
function explainScope() {
    var x = "var = function scoped or global scoped";
    let y = "let = block scoped";
    const z = "const = block scoped and cannot be reassigned";

    return { x, y, z };
}

// 2. Return the second fruit
function getSecondFruit() {
    const fruits = ["Apple", "Banana", "Grapes", "Mango", "Orange"];
    return fruits[1];
}

// 3. Push and Pop operation
function modifyArray(arr) {
    arr.push("New Element");
    arr.pop();
    return arr;
}

// 4. Square numbers using map()
function squareNumbers(numbers) {
    return numbers.map(num => num * num);
}

// 5. Filter odd numbers
function filterOddNumbers(numbers) {
    return numbers.filter(num => num % 2 !== 0);
}

// 6. Greeting message from object
function greetPerson(person) {
    return `Hello ${person.name}! You are ${person.age} years old and work as a ${person.occupation}.`;
}

// 7. Rectangle area
function getArea(rect) {
    return rect.width * rect.height;
}

// 8. Return object keys
function getObjectKeys(obj) {
    return Object.keys(obj);
}

// 9. Merge two objects
function mergeObjects(obj1, obj2) {
    return Object.assign({}, obj1, obj2);
}

// 10. Sum using reduce()
function sumArray(numbers) {
    return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(explainScope());
console.log(getSecondFruit());
console.log(modifyArray([1,2,3]));
console.log(squareNumbers([2,4,6]));
console.log(filterOddNumbers([1,2,3,4,5]));
console.log(greetPerson({name:"Vidhan", age:22, occupation:"Student"}));
console.log(getArea({width:10, height:5}));
console.log(getObjectKeys({name:"Vidhan", age:22, city:"Amravati"}));
console.log(mergeObjects({a:1}, {b:2}));
console.log(sumArray([5,10,15]));