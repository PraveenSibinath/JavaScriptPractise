console.log("Hello World");

console.log("**************Hey Its about CONST******************");
const firstName = "Praveen";
{
  const firstName = "Gomathi";
  console.log(firstName);
}
console.log(firstName);

console.log("**************Hey Its about LET******************");

let name = "Praveen";

name = "Gomathi";
{
  let name = "Praveen";
  console.log(name);
}
console.log(name);

console.log("**************Hey Its about VAR******************");

var name1 = "Praveen";
var name1 = "Gomathi";

console.log(name1);
