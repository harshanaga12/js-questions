/* 



      1. Declare variables using var, let, and const  

var name = "harsha";
let age = 19;
const x = 5.5
console.log( name );
console.log(age);
console.log(x);

output:

harsha
19
5.5


2. Write a program to swap two numbers using a temporary variable.
   
let x = 1;
let y = 5;

console.log("Before swapping:");
console.log("x =", x);
console.log("y =", y);

let temp;
temp = x;
x = y;
y = temp;

console.log("After swapping:");
console.log("x =", x);
console.log("y =", y);

output: 
Before swapping:
x = 1
y = 5
After swapping:
x = 5
y = 1

3. Write a program to calculate the area and perimeter of a rectangle using given length and breadth.

let L =10;
let B= 5;
area = L*B;
console.log(area);
perimeter= 2* area;
console.log(perimeter);

output:

50
100


4.Take two variabled and check == & === 

let a = 5;
let b = "5";
console.log(a == b); 
console.log(a === b);

output:

true
false

5.Write a program that prints whether a given number is even or odd using the modulus operator %.

let number = 5;
if (number % 2 === 0) {
    console.log(number + " is even.");
} else {
    console.log(number + " is odd.");
}

output: 

5 is odd.

        6. Write a program that checks whether a person is eligible to vote or not. (Age >= 18).

let age = 19;
if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}

output:

You are eligible to vote.

7. Write a program to find the largest of three numbers.

let a = 9;
let b = 99;
let c = 999;
let largest;
if (a >= b && a >= c) {
    largest = num1;
} else if (b >= a && b >= c) {
    largest = b;
} else {
    largest = c;
}
console.log("largest number is " + largest);

output : 

largest number is 999

     8. Create a program to check whether a given character is a vowel or consonant.


let char = 'a';
if ('aeiou'.includes(char)) {
    console.log(char + " is a vowel.");
} else {
    console.log(char + " is a consonant.");
}

output : 
a is a vowel.

9. Write a program to implement a simple calculator using switch (addition, subtraction, multiplication, division).


let num1 = 12;
let num2 = 6;
let operator = '+';
switch(operator) {
    case '+': console.log(num1 + num2); break;
    case '-': console.log(num1 - num2); break;
    case '*': console.log(num1 * num2); break;
    case '/': 
        if (num2 !== 0) console.log(num1 / num2); 
        else console.log("Cannot divide by zero");
        break;
    default: console.log("Invalid operator");
}


output: 18


10. Print the first 10 natural numbers using a for loop.


for (let i = 1; i <= 10; i++) {
    console.log(i);
}


output : 

1
2
3
4
5
6
7
8
9
10


11. Write a program to print the multiplication table of a number 

let number = 10;

for (let i = 1; i <= 10; i++) {
    let result = number * i;
    console.log(number + " x " + i + " = " + result);
}


output: 

10 x 1 = 10
10 x 2 = 20
10 x 3 = 30
10 x 4 = 40
10 x 5 = 50
10 x 6 = 60
10 x 7 = 70
10 x 8 = 80
10 x 9 = 90
10 x 10 = 100




12. Find the sum of digits of a number.

let number = 69;
let sum = 0;
while (number > 0) {
    let lastDigit = number % 10;
    sum = sum + lastDigit;
    number = Math.floor(number / 10);t
}
console.log("Sum of digits is: " + sum);


output :

Sum of digits is: 15


13. Reverse a number using a loop.


let number = 1234;
let reversed = 0;
while (number > 0) {
    let digit = number % 10;
    reversed = reversed * 10 + digit;
    number = Math.floor(number / 10);
}
console.log("Reversed number is: " + reversed);


output :

Reversed number is: 4321

15. Write a program to count the number of vowels in a string.


let str = "harsha";
let count = 0;
let vowels = "aeiou";
for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) {
        count++;
    }
}
console.log("Number of vowels in the string: " + count);


output: 

Number of vowels in the string: 1 


16. Check if a given string is a palindrome.

let str = "bob";
let normalizedStr = str.toLowerCase();
let reversedStr = "";
for (let i = normalizedStr.length - 1; i >= 0; i--) {
    reversedStr += normalizedStr[i];
}
if (normalizedStr === reversedStr) {
    console.log(str + " is a palindrome.");
} else {
    console.log(str + " is not a palindrome.");
}


output :

bob is a palindrome.


17. Reverse a string without using built-in reverse().

let str = "harsha";
let reversed = "";
for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
}
console.log("Reversed string: " + reversed);


output:

Reversed string: ahsrah

18. Write a program to replace all spaces in a string with -.

let str = "batman is a superhero";
let replacedStr = str.split(' ').join('-');
console.log(replacedStr);


output: 

batman-is-a-superhero

     19. Count the number of words in a sentence.


let sentence = "aeiou are vowels";
let words = sentence.trim().split(/\s+/);
let wordCount = words.length;
console.log("Number of words:", wordCount);


output: 

Number of words: 5

20. Write a program to find the largest element in an array.


let arr = [10, 25, 5, 3];
let largest = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) {
        largest = arr[i];
    }
}
console.log("Largest element in the array is: " + largest);


output:

Largest element in the array is: 25


21. Reverse an array without using built-in functions.


let arr = [1, 2, 3, 4, 5];
let reversed = [];
for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
}
console.log("Reversed array:", reversed);


output:

Reversed array: [ 5, 4, 3, 2, 1 ]

22. Write a program to check if a given element exists in an array.


let arr = [1,3,5,7,9,];
let element = 5;
let exists = false;
for (let num of arr) {
    if (num === element) {
        exists = true;
        break;
    }
}
if (exists) {
    console.log(element + " exists in the array.");
} else {
    console.log(element + " does not exist in the array.");
}

output:

5 exists in the array.

23. Concatenate two arrays and print the new array.


let arr1 = [1,3,5];
let arr2 = [2,4,6];
let newArr = arr1.concat(arr2);
console.log("Concatenated array:", newArr);

output:

Concatenated array: [ 1, 3, 5, 2, 4, 6 ]

24. Remove duplicates from an array. (you can create a new array also if you need in this case)

let arr = [1, 2, 5 , 2, 3, 4, 4, 5];
let uniqueArr = [];
for (let num of arr) {
    if (!uniqueArr.includes(num)) {
        uniqueArr.push(num);
    }
}
console.log("Array without duplicates:", uniqueArr);

ouutput:

Array without duplicates: [ 1, 2, 5 , 3, 4]

25. Find the sum of all elements in an array.


let arr = [1, 2, 3, 4, 5];
let sum = 0;
for (let num of arr) {
    sum += num;
}
console.log("Sum of all elements:", sum);


output : 

Sum of all elements: 15

26. Write a function to calculate the factorial of a number.


function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let fact = 1;
    for (let i = 2; i <= n; i++) {
        fact *= i;
    }
    return fact;
}
console.log(factorial(5));



output:

120


27. Write a function that takes an array of numbers and returns the maximum number.

function getMax(arr) {
    let max = arr[0];
    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}
console.log(getMax([10, 25, 5, 30]));


Output: 30

28. Write a function to check if a number is prime.


function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log(isPrime(17)); 
console.log(isPrime(18)); 

output:

true
false

29. Write a function that takes a string and returns it in title case.


function toTitleCase(str) {
    let words = str.toLowerCase().split(' ');
    for (let i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(' ');
}
console.log(toTitleCase("naga harsha"));  


output:

Naga Harsha


30. Create a student object with properties: name, age, marks. Print all properties.


let student = {
    name: "harsha",
    age: 19,
    marks: 100
};
console.log("Name:", student.name);
console.log("Age:", student.age);
console.log("Marks:", student.marks);

output:

Name: harsha
Age: 19
Marks: 100

31. Add a method getDetails() inside the student object which prints:
    "Name: ___, Age: ___, Marks: ___".

let student = {
    name: "harsha",
    age: 20,
    marks: 85,
    getDetails: function() {
        console.log(`Name: ${this.name}, Age: ${this.age}, Marks: ${this.marks}`);
    }
};
student.getDetails();


output:

Name: harsha, Age: 19, Marks: 100


32. Create a nested object for a company:

* Company Name
* CEO Name
* Departments (IT, HR, Finance)
  Print CEO Name and one department name.

let company = {
    companyName: "harsha design Pvt Ltd",
    CEO: {
        name: "harsha",
        age: 19
    },
    departments: {
        IT: "Information Technology",
        HR: "Human Resources",
        Finance: "Finance Department"
    }
};
console.log("CEO Name:", company.CEO.name);
console.log("Department:", company.departments.HR);

OUTPUPT:

CEO Name: harsha
Department: Human Resources


33. Write a function that takes an object and returns all keys using Object.keys().


function getKeys(obj) {
    return Object.keys(obj);
}
let student = {
    name: "harsha",
    age: 19,
    course: "B.Tech"
};
console.log(getKeys(student));

output:

[ 'name', 'age', 'course' ]

34. Write a program that counts the number of properties in an object.

function countProperties(obj) {
    return Object.keys(obj).length;
}
let car = {
    brand: "iphone",
    model: "15",
    storage: 128,
    color: "Black"
};
console.log("Number of properties:", countProperties(car));

output:

Number of properties: 4

*/