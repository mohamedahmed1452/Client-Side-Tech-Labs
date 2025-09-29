// 1. Convert the string "258.90" to: (a) integer, (b) floating number. Store in two variables.
var num = "258.90";
var a = parseInt(num);
var b = parseFloat(num);
//2. Format the number 7.45678 to exactly 2 decimal places (string) then convert it back to a number.
var num = 7.45678;
var num = num.toFixed(2);
var convertToNum = parseFloat(num);
//3. Check if the value 'abc' is NaN. Also show a case where isNaN returns false for a non-number.
var val = "abc";
console.log(isNaN(val)); //return true
console.log(Number.isNaN(val)); //return false

//4. Floating point: Show that (0.1 + 0.2) != 0.3. Produce a corrected decimal string with exactly 1 decimal place using toFixed.

var res = 0.1 + 0.2;
console.log(res); // 0.30000000000000004
console.log(res === 0.3); // false
//fixed
var resFixed = res.toFixed(1);
console.log(resFixed); //0.3
console.log(resFixed == 0.3); // true

//5. Write a function to safely parse a string that may contain trailing text (e.g. "120px") returning the integer part or null if it starts with non-digit.

function safeParse(str) {
  var first = str[0];
  if (first < "0" || first > "9") {
    return null;
  }
  return parseInt(str);
}
console.log(safeParse("120px"));

//6. Implement isFiniteNumber(value) that returns true only for finite numeric values (reject numeric strings, Infinity, NaN, null, etc.) WITHOUT using Number.isFinite. Provide 4 passing and 4 failing test examples (comments).

function isFiniteNumber(val) {
  return typeof val === "number" && isFinite(val);
}
console.log(isFiniteNumber(42)); // true
console.log(isFiniteNumber(0)); // true
console.log(isFiniteNumber(-100)); // true
console.log(isFiniteNumber(3.14)); // true

console.log(isFiniteNumber("123")); // false
console.log(isFiniteNumber(Infinity)); // false
console.log(isFiniteNumber(NaN)); // false
console.log(isFiniteNumber(null)); // false

//7. Remove leading and trailing spaces from the string "   hello world  ".
var str = "   hello world  ";
var trimStr = str.trim();
console.log(trimStr);

//8. Get the substring "script" from "javascript" using two different methods (slice + substring).
var str = "javascript";
var res1 = str.slice(4);
console.log(res1); // "script"
var res2 = str.substring(4);
console.log(res2); // "script"

//9. Count how many times the letter 'a' appears in "Banana Mania" (case-insensitive).
var str = "Banana Mania";
var strLow = str.toLowerCase();
var count = 0;
for (var i = 0; i < strLow.length; i++) {
  if (strLow[i] == "a") {
    count++;
  }
}
console.log(count);

//10. Write a function reverseString(s) without using array reverse (iterate backwards).

function reverseString(s) {
  var reversed = "";
  for (var i = s.length - 1; i >= 0; i--) {
    reversed += s[i];
  }
  return reversed;
}
console.log(reverseString("123"));

//11. Write a function capitalizeWords(sentence) that turns "hello there friend" into "Hello There Friend".

function capitalizeWords(sentence) {
  var words = sentence.split(" ");
  for (var i = 0; i < words.length; i++) {
    var w = words[i];
    words[i] = w[0].toUpperCase() + w.slice(1);
  }
  return words.join(" ");
}
console.log(capitalizeWords("hello there friend"));

//12. Extract the domain (without protocol and path) from a URL string like "https://example.com/path/to/page" (result: example.com) using indexOf + slice.

function extractDomain(url) {
  var start = url.indexOf(":");
  if (start === -1) {
    start = 0;
  } else {
    start += 3;
  }

  var end = url.indexOf("/", start);
  if (end === -1) {
    end = url.length;
  }

  return url.slice(start, end);
}
console.log(extractDomain("https://example.com/path"));

//13. Implement a simple substring search function naiveIndexOf(haystack, needle) that returns first index or -1 (do not call built-in indexOf inside the loop).

function naiveIndexOf(haystack, needle) {
  if (needle === "") return 0;

  for (var i = 0; i <= haystack.length - needle.length; i++) {
    var found = true;

    for (var j = 0; j < needle.length; j++) {
      if (haystack[i + j] !== needle[j]) {
        found = false;
        break;
      }
    }
    if (found) {
      return i;
    }
  }

  return -1;
}
console.log(naiveIndexOf("hello world", "l")); //2

//14. Buggy code: var s = 'hello'; if (s.toUpperCase = 'HELLO') { console.log('match'); }  // Fix and explain issue.

var s = "hello";
if (s.toUpperCase() == "HELLO") {
  console.log("match");
}

//15. Create an array of the numbers 1..5, then push 6 and unshift 0.

var arr = [1, 2, 3, 4, 5];
arr.push(6);
arr.unshift(0);
console.log(arr);

//16. Remove the last element and store it. Remove the first element and store it.

var last = arr.pop();
var first = arr.shift();

console.log(last);
console.log(first);
console.log(arr);

//17. Use slice to copy the first 3 elements of [10,20,30,40,50] into a new array.

var arr = [10, 20, 30, 40, 50];
var newArr = arr.slice(0, 3);

console.log(newArr);

//18. Use splice on [1,2,3,4,5] to remove 3 and 4 and insert 'a','b'. Result should be [1,2,'a','b',5].

var arr = [1, 2, 3, 4, 5];
arr.splice(2, 2, "a", "b");
console.log(arr);

//19. Demonstrate the difference between slice and splice on the same starting array (show original after each).

var arr = [1, 2, 3, 4, 5];

console.log(arr);

var arrSlice = arr.slice(1, 4); //end exclusive [2,3,4]

console.log("after slice, arr:", arr); //unchanged =>[1,2,3,4,5]
console.log("array slice = ", arrSlice);

var arrSplice = arr.splice(1, 4); //end inclusive =>[2,3,4,5]
console.log("after splice, arr:", arr); //changed =>[1]
console.log("splice result:", arrSplice);

//20. Create a sparse array by assigning index 7 on a fresh [] then log length.

var arr = [];
arr[7] = "hello";
console.log(arr.length);

//21. Write a function compact(array) that returns a new array without falsy values (manual loop, no filter).

function compact(arr) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    if (arr[i]) {
      result.push(arr[i]);
    }
  }
  return result;
}

//22. Implement a manual array clone deepClone1D(a) for a 1D array without using slice/concat .

function deepClone1D(a) {
  var clone = [];
  for (var i = 0; i < a.length; i++) {
    clone[i] = a[i];
  }
  return clone;
}

//23. Map [1,2,3] to their squares using map.
var arr = [1, 2, 3];
var squares = arr.map(function (x) {
  return x * x;
});

console.log(squares);

//24. Filter [5,10,15,20] to keep values >= 12.

var arr = [5, 10, 15, 20];
var filtered = arr.filter(function (x) {
  return x >= 12;
});

console.log(filtered);

//25. Reduce [2,4,6] to product.

var arr = [2, 4, 6];
var product = arr.reduce(function (a, n) {
  return a * n;
}, 1);

console.log(product);

//26. Implement arraySum(a) using reduce; then implement arraySumLoop(a) using a for loop. Confirm outputs equal.

function arraySum(a) {
  return a.reduce(function (acc, val) {
    return acc + val;
  });
}

function arraySumLoop(a) {
  var sum = 0;
  for (var i = 0; i < a.length; i++) {
    sum += a[i];
  }
  return sum;
}
var arr = [1, 2, 3, 4, 5];

console.log(arraySum(arr) === arraySumLoop(arr));

//27. Given ['Ali','Sara','Kareem'] produce ['A','S','K'] (first letters) without using map (use for loop).

var names = ["Ali", "Sara", "Kareem"];
var firstChar = [];

for (var i = 0; i < names.length; i++) {
  firstChar.push(names[i][0]);
}

console.log(firstChar);

//28. Implement unique(a) returning new array with duplicates removed (no ES6 Set). Complexity target: O(n^2) acceptable; comment how to improve.

function unique(a) {
  var result = [];
  for (var i = 0; i < a.length; i++) {
    var flag = false;
    for (var j = 0; j < result.length; j++) {
      if (i !== j && a[i] === result[j]) {
        flag = true;
        break;
      }
    }
    if (!flag) {
      result.push(a[i]);
    }
  }
  return result;
}
console.log(unique([1, 2, 3, 4, 4, 5, 5, 5, 9, 5, 3, 6, 7, 7]));

//29. Flatten one level: flatten1([1,[2,3],[4],5]) => [1,2,3,4,5] without using concat inside a loop (manual pushing and detection of Array).

function flatten1(arr) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      for (var j = 0; j < arr[i].length; j++) {
        result.push(arr[i][j]);
      }
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}
console.log(flatten1([1, [2, 3], [4], 5]));

//31. Create object person with name and age; add a new property city after creation.

var person = {
  name: "Alice",
  age: 30,
};
person.city = "New York";
console.log(person);

//32. Access a property via bracket notation with a dynamic key variable.

var value = person["age"];
console.log(value);

//33. Write function countKeys(obj) returning number of own enumerable properties (use for-in).
function countKeys(obj) {
  var count = 0;
  for (var key in obj) {
    if (obj.hasOwnProperty(key)) {
      count++;
    }
  }
  return count;
}
console.log(countKeys(person));

//39. List (as comments) 5 different values that coerce to false in ES5.

// false
// 0
// ""
// null
// undefined
// NaN

//40. safeToBoolean(v): return true only if v is strictly true, 'true', 1, or '1'; else false.

function safeToBoolean(v) {
  return v === true || v === "true" || v === 1 || v === "1";
}

//41. Create a Date for Jan 1, 2025 00:00 local.
var date = new Date(2025, 0, 1, 0, 0, 0, 0);
console.log(date);

//42. Get the current year from new Date().

var now = new Date();
var year = now.getFullYear();

console.log(year);

//43. Write function daysBetween(d1, d2) returning whole day difference (ignore DST intricacies; ms/(1000*60*60*24)).

function daysBetween(d1, d2) {
  var msPerDay = 1000 * 60 * 60 * 24;
  var diffMs = Math.abs(d2.getTime() - d1.getTime());
  return Math.floor(diffMs / msPerDay);
}

var date1 = new Date("2025-01-01");
var date2 = new Date("2025-01-10");

console.log(daysBetween(date1, date2));

//44. Generate a random integer 1..100.

function randomFrom1To100() {
  return parseInt(Math.random() * 100) + 1;
}

console.log(randomFrom1To100());

//45. Round 4.567 to nearest integer, round down, and round up (three results).

var num = 4.567;
var round = Math.round(num);
var roundDown = Math.floor(num);
var roundUp = Math.ceil(num);

console.log(round);
console.log(roundDown);
console.log(roundUp);

//46. randomIntArray(n, min, max): return array of length n with random ints (loop + push).

function randomIntArray(n, min, max) {
  var result = [];
  for (var i = 0; i < n; i++) {
    var randInt = Math.floor(Math.random() * (max - min + 1)) + min;
    result.push(randInt);
  }
  return result;
}
console.log(randomIntArray(5, 10, 20));

//56. parsePriceList(str): Given "Apple:2.50;Orange:1.75;Banana:3" return object {Apple:2.5, Orange:1.75, Banana:3} (strings to numbers).

function parsePriceList(str) {
  var obj = {};
  var items = str.split(";");

  for (var i = 0; i < items.length; i++) {
    var parts = items[i].split(":");
    var key = parts[0];
    var value = parseFloat(parts[1]);
    obj[key] = value;
  }

  return obj;
}
var input = "Apple:2.50;Orange:1.75;Banana:3";
console.log(parsePriceList(input));

//57. filterAndSortNumbers(mixedArray): keep only finite numbers then sort ascending (provide sample input and output). Use a numeric compare fn.

function filterAndSortNumbers(arr) {
  var arrFilter = [];

  for (var i = 0; i < arr.length; i++) {
    if (typeof arr[i] === "number" && isFinite(arr[i])) {
      arrFilter.push(arr[i]);
    }
  }

  arrFilter.sort(function (a, b) {
    return a - b;
  });

  return arrFilter;
}

var input = [10, "20", 5, NaN, 3, Infinity, -1, "hello", 100, 200, "Mohamed"];
console.log(filterAndSortNumbers(input)); // [-1, 3, 5, 10]
