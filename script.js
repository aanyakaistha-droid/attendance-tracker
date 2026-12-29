let subject = {
  name: "Physics",
  target: 75,

  lecture: {
    attended: 4,
    total: 5,
    weight: 1
  },
  tutorial: {
    attended: 4,
    total: 5,
    weight: 0.5
  },
  lab: {
    attended: 4,
    total: 5,
    weight: 2
  }
};

console.log(subject.name);
console.log(subject.lecture.attended);
console.log(subject.tutorial.weight);
console.log(subject.lab.total);