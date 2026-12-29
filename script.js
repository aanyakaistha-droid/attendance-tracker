const minimum = 85;
let attended = 17;
let total = 20;

// 1. work out the percentage
let percentage = (attended / total) * 100;

// 2. print it like: Attendance: 85%
console.log(`Attendance: ${percentage.toFixed(1)}%`);

// 3. "Present": which variables go up? print again
attended++;
total++;
percentage = (attended / total) * 100;
console.log(`Attendance: ${percentage.toFixed(1)}%`);

// 4. "Absent": which variables go up? print again
total++;
percentage = (attended / total) * 100;
console.log(`Attendance: ${percentage.toFixed(1)}%`);

// later, after if statements:
// total is 0 -> "No classes yet"
// below minimum -> "Low"
// otherwise -> "Safe"

if(total === 0) {
  console.log("No classes yet");
} else if(percentage < minimum) {
  console.log("Low");
} else {
  console.log("Safe");
}