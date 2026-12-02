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
  const result = Day1DustyShed(inputArray);
  console.log('Answer: ' + result);
}

main();
