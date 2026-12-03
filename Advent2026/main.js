const fs = require("fs");
const path = require("path");
// const Day1DustyShed = require("./days/Day1DustyShed");
const Day2Farmland = require("./days/Day2Farmland");


function readInputFile(filePath) {
  const absolutePath = path.resolve(filePath);
  const contents = fs.readFileSync(absolutePath, "utf8");
  
  return contents
  .split(/\r?\n/)
  .filter((line) => line.length > 0);
}

function main() {
  const filePath = process.argv[2] || "inputfiles/Day2Input.txt";
  const inputArray = readInputFile(filePath);
  console.log(`Reading input from ${filePath}`);
  
  // const part1Result = Day2Farmland.Day2FarmlandPart1(inputArray);
  const part1Result = Day2Farmland.Day2FarmlandPart1(["vvvvvv"]);
  console.log("Part 1 answer:", part1Result);
  
  // const part2Result = Day2Farmland.Day2FarmlandPart2(inputArray);
  // console.log("Part 2 answer:", part2Result);
}

main();
