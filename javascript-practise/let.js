let name = "Jhon";

function exampleLet() {
  let name = "Jane";
  console.log(name);

  if (true) {
    let name = "Jim";
    console.log(name);
  }
  name = "Jose";
  console.log(name);
}
console.log(name);

exampleLet();
