console.log("*****This is Global Scope*****");
var globalVar = "hey";
function globalScope() {
  console.log(globalVar);
}
console.log(globalVar);

globalScope();

console.log("*****This is Function/Block/Local Scope*****");

//Function Scope

function profile() {
  var firstName = "Praveen";
  console.log(firstName); //--------->> This will work as this is inside the function/block{} scope if the below line:17 is removed
}
//console.log(firstName);
//---------->> This will throw error as we are trying to access the function/block scoped variable outside
// This is same for var/let/const
profile();

//Block Scope
if (true) {
  var functionScopedVar = "I can be accessed outside the block";
  let blockScopedVar = "I am inside the block";
  const anotherBlockScopedVar = "So am I!";
}
console.log(functionScopedVar);
// console.log(blockScopedVar); //----> Error will be thrown as let and const are block scoped and it cannot be accessed outside the block
// console.log(anotherBlockScopedVar);
