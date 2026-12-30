let subjects = [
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

  const percentage = totalSum === 0 ? 0 : (attendedSum / totalSum) * 100;

  const percent = document.querySelector('#percentage');
  percent.innerHTML = `${percentage.toFixed(1)} %`;

  const status = document.querySelector('#status');

  if (percentage >= currentSubject.target) {
    status.innerHTML = 'Safe';
  } else {
    status.innerHTML = 'Low';
  }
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
  currentSubject.name = subjectInput.value;
  currentSubject.target = Number(targetInput.value);

  currentSubject.lecture.weight = Number(lectureWeightInput.value);
  currentSubject.tutorial.weight = Number(tutorialWeightInput.value);
  currentSubject.lab.weight = Number(labWeightInput.value);

  refreshSubjectList();
  update();

  console.log('Subject saved:', currentSubject.name);
});

addSubjectButton.addEventListener('click', function() {
  const newSubject = {
    name: subjectInput.value,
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