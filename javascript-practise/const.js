const name = "Jhon";

function exampleConst() {
  const name = "Jane";
  if (true) {
    const name = "Jose";
    name = "Josy";
    console.log(name);
    // const name = "Jim";
  }
  console.log(name);
}
console.log(name);

exampleConst();
