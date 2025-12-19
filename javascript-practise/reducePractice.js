let testResults = ["pass", "fail", "pass", "pass", "fail", "skipped", "pass"];
let countResult = testResults.reduce((count, value) => {
  count[value] = (count[value] || 0) + 1;
  return count;
}, {});
console.log(countResult);
