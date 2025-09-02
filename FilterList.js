let input = ["hello","sunshine","world","javascript"];

let output = input.filter(item => item.length > 5);

console.log("Original List: "+input);
console.log("Filtered List: "+output);

/*
Original List: hello,sunshine,world,javascript
Filtered List: sunshine,javascript
*/