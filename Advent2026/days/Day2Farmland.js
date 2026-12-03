
// A robot with program roygbv would travel a total distance of 11.
// A robot with program vbgyor would travel a total distance of 30.
// A robot with program vvvvvv would travel a total distance of 35.

//roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv

function Day2FarmlandPart1(inputArray) {
  console.log("Day2FarmlandPart1");
//   console.log(`Example array length: ${exampleArray.length}`);
  console.log(`Input array length: ${inputArray.length}`);


  return 0;
}

// function Day2FarmlandPart2(inputArray) {
//   console.log("Day2FarmlandPart2");
// //   console.log(`Example array length: ${exampleArray.length}`);
//   console.log(`Input array length: ${inputArray.length}`);

//   // step 1: map: key = id, value = count of id
//   const map = new Map();
//   const maplist = inputArray.forEach((id, index) => {
//     const result = map.get(id);
//     if (result) {
//         map.set(id, result + 1);
//     } else {
//         map.set(id, 1);
//     }
//   })

// //   for (const [key, value] of map) {
// //     console.log(`${key}: ${value}`);
// //   }

//   // step 2: sort by count descending
//   const ascending = Array.from(map.entries()).sort((a, b) => a[1] - b[1]);

// //   console.log(descending);

//   // step 3: take the first 3 indices and multiply them
//   const one = ascending[0][0];
// //   console.log(one);
//   const two = ascending[1][0];
// //   console.log(two);
//   const three = ascending[2][0];
// //   console.log(three);

//   // step 4: return the result
//   return one * two * three;
// }

module.exports = {
    Day2FarmlandPart1,
    // Day2FarmlandPart2
};
