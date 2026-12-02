const exampleArray = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
];

// In this list, the three most common IDs are 76, 57, and 43. 
// Surely, these are the IDs for the gizmos, contraptions, and apparatuses! 
// (Multiplying these IDs together gives 186276.)

// Analyze your list of IDs. What do you get if you multiply together the three IDs which appear most often?

function Day1DustyShedPart1(inputArray) {
  console.log("JSDustyShedPart1");
//   console.log(`Example array length: ${exampleArray.length}`);
  console.log(`Input array length: ${inputArray.length}`);

  // step 1: map: key = id, value = count of id
  const map = new Map();
  const maplist = inputArray.forEach((id, index) => {
    const result = map.get(id);
    if (result) {
        map.set(id, result + 1);
    } else {
        map.set(id, 1);
    }
  })

//   for (const [key, value] of map) {
//     console.log(`${key}: ${value}`);
//   }

  // step 2: sort by count descending
  const descending = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);

//   console.log(descending);

  // step 3: take the first 3 indices and multiply them
  const one = descending[0][0];
//   console.log(one);
  const two = descending[1][0];
//   console.log(two);
  const three = descending[2][0];
//   console.log(three);

  // step 4: return the result
  return one * two * three;
}

function Day1DustyShedPart2(inputArray) {
  console.log("JSDustyShedPart1");
//   console.log(`Example array length: ${exampleArray.length}`);
  console.log(`Input array length: ${inputArray.length}`);

  // step 1: map: key = id, value = count of id
  const map = new Map();
  const maplist = inputArray.forEach((id, index) => {
    const result = map.get(id);
    if (result) {
        map.set(id, result + 1);
    } else {
        map.set(id, 1);
    }
  })

//   for (const [key, value] of map) {
//     console.log(`${key}: ${value}`);
//   }

  // step 2: sort by count descending
  const ascending = Array.from(map.entries()).sort((a, b) => a[1] - b[1]);

//   console.log(descending);

  // step 3: take the first 3 indices and multiply them
  const one = ascending[0][0];
//   console.log(one);
  const two = ascending[1][0];
//   console.log(two);
  const three = ascending[2][0];
//   console.log(three);

  // step 4: return the result
  return one * two * three;
}

module.exports = {
    Day1DustyShedPart1,
    Day1DustyShedPart2
};
