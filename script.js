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

const subjectInput = document.querySelector('#subject');
console.log(subjectInput);

const classType = document.querySelector('#class-type');

const presentButton = document.querySelector('#present-button');

function update() {
  const attendedSum = subject.lecture.attended * subject.lecture.weight + subject.tutorial.attended * subject.tutorial.weight + subject.lab.attended * subject.lab.weight;
  const totalSum = subject.lecture.total * subject.lecture.weight + subject.tutorial.total * subject.tutorial.weight + subject.lab.total * subject.lab.weight;
  const percentage = (attendedSum / totalSum) * 100

  const percent = document.querySelector('#percentage');
  percent.innerHTML = `${percentage.toFixed(1)} %`;
  
  const status = document.querySelector('#status');

  if (percentage >= subject.target) {
    status.innerHTML = 'Safe';
  } else {
    status.innerHTML = 'Low';
  }
}

presentButton.addEventListener('click', function() {
    console.log('Present button clicked!');
    subject[classType.value].attended += 1;
    subject[classType.value].total += 1;
    update();
});

const missedButton = document.querySelector('#missed-button');

missedButton.addEventListener('click', function() {
    console.log('Missed button clicked!');
    subject[classType.value].total += 1;
    update();
});

const cancelledButton = document.querySelector('#cancelled-button');

cancelledButton.addEventListener('click', function() {
  console.log('Class cancelled.');
});

const saveButton = document.querySelector('#save-button');

saveButton.addEventListener('click', function() {
  subject.name = subjectInput.value;
  console.log('Subject saved:', subject.name);
});




