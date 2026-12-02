const fs = require("fs");
const path = require("path");
const Day1DustyShed = require("./days/Day1DustyShed");


function readInputFile(filePath) {
  const absolutePath = path.resolve(filePath);
  const contents = fs.readFileSync(absolutePath, "utf8");
  
  return contents
  .split(/\r?\n/)
  .filter((line) => line.length > 0);
}

function main() {
  const filePath = process.argv[2] || "inputfiles/Day1Part1Input.txt";
  const inputArray = readInputFile(filePath);
  console.log(`Reading input from ${filePath}`);
  
  // const part1Result = Day1DustyShed.Day1DustyShedPart1(inputArray);
  // console.log("Part 1 answer:", part1Result);
  
  const part2Result = Day1DustyShed.Day1DustyShedPart2(inputArray);
  console.log("Part 2 answer:", part2Result);
}

main();
