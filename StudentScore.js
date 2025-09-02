const students = [
  { name: 'Amit', scores: [80, 75, 90] },
  { name: 'Sara', scores: [60, 70, 65] },
  { name: 'John', scores: [85, 90, 92] },
  { name: 'Chetan', scores: [95, 99, 94] },
];

// Print the average score of each student using map.
const studentsWithAvg = students.map(student => {
  const total = student.scores.reduce((sum, score) => sum + score, 0);
  const avg = total / student.scores.length;
  return { name: student.name, avg: avg.toFixed(2) };
});

console.log("Average Scores of Students:");
console.log(studentsWithAvg);

// Filter students whose average is above 85.
const topStudents = studentsWithAvg.filter(student => student.avg > 85);
console.log("Students with average above 85:");
console.log(topStudents);

// Chain map → filter → forEach to print "Topper: <name> (avg: <avg>)".
console.log("Top Performers:");
students.map(student => ({
    name: student.name,
    avg: (student.scores.reduce((a, b) => a + b, 0) / student.scores.length).toFixed(2)
  })).filter(student => student.avg > 85).forEach(student => {
    console.log(`Topper: ${student.name} , Average: ${student.avg}`);
  });
