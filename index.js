import cowsay from "cowsay";
import fs from "fs";

const envFile = fs.readFileSync(".env", "utf8");

const variables = Object.fromEntries(
  envFile.split("\n").map(line => line.split("="))
);

const name = variables.NAME;
const campus = variables.CAMPUS;

console.log(
  cowsay.say({
    text: `Hello I'm ${name} from ${campus}!`,
  })
);