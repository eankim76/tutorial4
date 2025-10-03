// Function that summarizes an array
function arraySummary(arr) {
  return {
    firstElement: arr[0],
    lastElement: arr[arr.length - 1],
    length: arr.length
  };
}

// Example 1: numeric array
function testExample1() {
  let input = [4, 8, 12, 5, 20];
  let output = arraySummary(input);
  console.log("Input:", input);
  console.log("Output:", output);
}

// Example 2: mixed array
function testExample2() {
  let input = ["a", 2, "Hello", 6, [4, 5], "bye", { name: "Alice", score: 98 }];
  let output = arraySummary(input);
  console.log("Input:", input);
  console.log("Output:", output);
}


