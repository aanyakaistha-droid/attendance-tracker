
let subjects = JSON.parse(localStorage.getItem('subjects')) || [
  {
    name: "Physics",
    target: 75,

    lecture: {
      attended: 0,
      total: 0,
      weight: 1
    },

    tutorial: {
      attended: 0,
      total: 0,
      weight: 0.5
    },

    lab: {
      attended: 0,
      total: 0,
      weight: 2
    }
  }
];

let currentSubject = subjects[0];

const subjectInput = document.querySelector('#subject');
const classType = document.querySelector('#class-type');

const presentButton = document.querySelector('#present-button');
const missedButton = document.querySelector('#missed-button');
const cancelledButton = document.querySelector('#cancelled-button');
const saveButton = document.querySelector('#save-button');
const addSubjectButton = document.querySelector('#add-subject-button');
const subjectList = document.querySelector('#subject-list');
const targetInput = document.querySelector('#target');

const lectureWeightInput = document.querySelector('#lecture-weight');
const tutorialWeightInput = document.querySelector('#tutorial-weight');
const labWeightInput = document.querySelector('#lab-weight');

function update() {
  const attendedSum =
    currentSubject.lecture.attended * currentSubject.lecture.weight +
    currentSubject.tutorial.attended * currentSubject.tutorial.weight +
    currentSubject.lab.attended * currentSubject.lab.weight;

  const totalSum =
    currentSubject.lecture.total * currentSubject.lecture.weight +
    currentSubject.tutorial.total * currentSubject.tutorial.weight +
    currentSubject.lab.total * currentSubject.lab.weight;

  const percentage = totalSum === 0
    ? 0
    : (attendedSum / totalSum) * 100;

  const targetRatio = currentSubject.target / 100;

  const pointsNeeded = percentage >= currentSubject.target
    ? 0
    : targetRatio >= 1
      ? Infinity
      : (targetRatio * totalSum - attendedSum) / (1 - targetRatio);

  const prediction = document.querySelector('#prediction');

  if (totalSum === 0) {
    prediction.innerHTML = 'Attend your first class to establish attendance.';
  } else if (pointsNeeded === 0) {
    prediction.innerHTML = "You're safe!";
  } else if (pointsNeeded === Infinity) {
    prediction.innerHTML = "You cannot reach 100% after missing a class.";
  } else {
    prediction.innerHTML = `You need ${pointsNeeded.toFixed(1)} more weighted points to reach target.`;
  }

  const missablePoints = percentage >= currentSubject.target && targetRatio > 0
    ? (attendedSum / targetRatio) - totalSum
    : 0;

  const lectureSkips = currentSubject.lecture.weight > 0
    ? Math.floor(missablePoints / currentSubject.lecture.weight)
    : 0;

  const tutorialSkips = currentSubject.tutorial.weight > 0
    ? Math.floor(missablePoints / currentSubject.tutorial.weight)
    : 0;

  const labSkips = currentSubject.lab.weight > 0
    ? Math.floor(missablePoints / currentSubject.lab.weight)
    : 0;

  const skipPrediction = document.querySelector('#skip-prediction');

  if (percentage < currentSubject.target) {
    skipPrediction.innerHTML = 'Pehle target pe toh aaja bunk uske baad';
  } else if (targetRatio === 0) {
    skipPrediction.innerHTML = 'You can miss classes without going below 0%.';
  } else {
    skipPrediction.innerHTML = `
      You can skip:
      ${lectureSkips} lectures,
      ${tutorialSkips} tutorials,
      or ${labSkips} labs.
    `;
  }

  const percent = document.querySelector('#percentage');
  percent.innerHTML = `${percentage.toFixed(1)} %`;

  const status = document.querySelector('#status');

  if (percentage >= currentSubject.target) {
    status.innerHTML = 'Safe';
  } else {
    status.innerHTML = 'Low';
  }

  localStorage.setItem('subjects', JSON.stringify(subjects));
}

function refreshSubjectList() {
  subjectList.innerHTML = '';

  subjects.forEach(function(subject, index) {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = subject.name;
    subjectList.appendChild(option);
  });

  subjectList.value = subjects.indexOf(currentSubject);

  targetInput.value = currentSubject.target;
  lectureWeightInput.value = currentSubject.lecture.weight;
  tutorialWeightInput.value = currentSubject.tutorial.weight;
  labWeightInput.value = currentSubject.lab.weight;
}

presentButton.addEventListener('click', function() {
  currentSubject[classType.value].attended += 1;
  currentSubject[classType.value].total += 1;

  update();
});

missedButton.addEventListener('click', function() {
  currentSubject[classType.value].total += 1;

  update();
});

cancelledButton.addEventListener('click', function() {
  console.log('Class cancelled.');
});

saveButton.addEventListener('click', function() {
  const name = subjectInput.value.trim();
  const target = Number(targetInput.value);

  const lectureWeight = Number(lectureWeightInput.value);
  const tutorialWeight = Number(tutorialWeightInput.value);
  const labWeight = Number(labWeightInput.value);

  if (name === '') {
    alert('Subject name cannot be empty.');
    return;
  }

  if (
    targetInput.value === '' ||
    !Number.isFinite(target) ||
    target < 0 ||
    target > 100
  ) {
    alert('Target must be between 0 and 100.');
    return;
  }

  if (
    lectureWeightInput.value === '' ||
    tutorialWeightInput.value === '' ||
    labWeightInput.value === '' ||
    !Number.isFinite(lectureWeight) ||
    !Number.isFinite(tutorialWeight) ||
    !Number.isFinite(labWeight) ||
    lectureWeight <= 0 ||
    tutorialWeight <= 0 ||
    labWeight <= 0
  ) {
    alert('All class weights must be greater than 0.');
    return;
  }

  currentSubject.name = name;
  currentSubject.target = target;

  currentSubject.lecture.weight = lectureWeight;
  currentSubject.tutorial.weight = tutorialWeight;
  currentSubject.lab.weight = labWeight;

  refreshSubjectList();
  update();

  console.log('Subject saved:', currentSubject.name);
});

addSubjectButton.addEventListener('click', function() {
  const name = subjectInput.value.trim();

  if (name === '') {
    alert('Please enter a subject name.');
    return;
  }

  const newSubject = {
    name: name,
    target: 75,

    lecture: {
      attended: 0,
      total: 0,
      weight: 1
    },

    tutorial: {
      attended: 0,
      total: 0,
      weight: 0.5
    },

    lab: {
      attended: 0,
      total: 0,
      weight: 2
    }
  };

  subjects.push(newSubject);
  currentSubject = newSubject;

  refreshSubjectList();
  subjectInput.value = currentSubject.name;

  update();

  console.log(subjects);
});

subjectList.addEventListener('change', function() {
  currentSubject = subjects[Number(subjectList.value)];

  subjectInput.value = currentSubject.name;

  refreshSubjectList();
  update();
});

refreshSubjectList();
subjectInput.value = currentSubject.name;
update();
