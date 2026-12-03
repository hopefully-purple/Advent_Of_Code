
// A robot with program roygbv would travel a total distance of 11.
// 6 + 5 = 11
// A robot with program vbgyor would travel a total distance of 30.
// 5 + 5 + 5 + 5 + 5 + 5 = 30
// A robot with program vvvvvv would travel a total distance of 35.
// 5 + 6 + 6 + 6 + 6 + 6 = 35

//roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv

//roygbv = 6 chars

// r = 6
// o = 1
// y = 2
// g = 3
// b = 4
// v = 5

// Starting at a red waypoint, what distance would the program cause the robot to travel?

function Day2FarmlandPart1(inputArray) {
  console.log("Day2FarmlandPart1");
//   console.log(`Example array length: ${exampleArray.length}`);
  console.log(`Input array length: ${inputArray.length}`);

  const pattern = ['r', 'o', 'y', 'g', 'b', 'v'];

  // step 1: split each string into an array of characters
  const program = inputArray[0].split("");
  // console.log(program.length);
  
  let totalDist = 0;
  let currentDist = 0;
  let arrowPosition = 1;
  for (let i = 0; i <= program.length - 1; i++) {
    const instr = program[i];
    console.log("Instruction: ", instr);

    // for (let j = keptArrowPosition; j < pattern.length; j++) {
    while (arrowPosition < pattern.length) {
      const arrow = pattern[arrowPosition];
      currentDist++;
      console.log("Arrow: ", arrow);
      console.log("Current Dist: ", currentDist);

      if (arrow == instr) {
        console.log("chars are equal!");
        totalDist = totalDist + currentDist;
        console.log("---------- currentDist: " + currentDist + " ------------");
        console.log("---------- totalDist: " + totalDist + " ------------");
        currentDist = 0;
        arrowPosition++;
        console.log("arrow position val: ", arrowPosition);
        if (arrow == 'v') {
          console.log("reset arrow position");
          arrowPosition = 0;
        }
        break;
      }
      arrowPosition++;
      if (arrow == 'v') {
        console.log("reset arrow position");
        arrowPosition = 0;
      }
    }
    console.log("continuing on with outer for loop after break???");
  }

  return totalDist;
}

// So, the program rybryb could be rearranged into rrbbyy, giving a total distance of 32.

// Here are a few more examples:

// The program vrvbvg could be rearranged into rvvvbg, a total distance of 33.
// The program groovyyoyo could be rearranged for a total distance of 55.
// The program roygbvroygbvroygbv could be rearranged for a total distance of 103.

// Use the Elves' trick to rearrange the instructions in the program. 
// Starting at a red waypoint, what distance would the rearranged program cause the robot to travel?

function Day2FarmlandPart2(inputArray) {
  console.log("Day2FarmlandPart1");
//   console.log(`Example array length: ${exampleArray.length}`);
  console.log(`Input array length: ${inputArray.length}`);

  const pattern = ['r', 'o', 'y', 'g', 'b', 'v'];

  // step 1: split each string into an array of characters
  const program = inputArray[0].split("");
  // console.log(program.length);
  
  let totalDist = 0;
  let currentDist = 0;
  let arrowPosition = 1;
  for (let i = 0; i <= program.length - 1; i++) {
    const instr = program[i];
    console.log("Instruction: ", instr);

    // for (let j = keptArrowPosition; j < pattern.length; j++) {
    while (arrowPosition < pattern.length) {
      const arrow = pattern[arrowPosition];
      currentDist++;
      console.log("Arrow: ", arrow);
      console.log("Current Dist: ", currentDist);

      if (arrow == instr) {
        console.log("chars are equal!");
        totalDist = totalDist + currentDist;
        console.log("---------- currentDist: " + currentDist + " ------------");
        console.log("---------- totalDist: " + totalDist + " ------------");
        currentDist = 0;
        arrowPosition++;
        console.log("arrow position val: ", arrowPosition);
        if (arrow == 'v') {
          console.log("reset arrow position");
          arrowPosition = 0;
        }
        break;
      }
      arrowPosition++;
      if (arrow == 'v') {
        console.log("reset arrow position");
        arrowPosition = 0;
      }
    }
    console.log("continuing on with outer for loop after break???");
  }

  return totalDist;
}



module.exports = {
    Day2FarmlandPart1,
    Day2FarmlandPart2
};
