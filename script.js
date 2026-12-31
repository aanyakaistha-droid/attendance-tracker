
let subjects = [];

try {
  subjects = JSON.parse(localStorage.getItem('subjects')) || [];
} catch {
  subjects = [];
}

// Remove the untouched starter Physics subject from the old version.
if (
  subjects.length === 1 &&
  subjects[0].name === "Physics" &&
  subjects[0].target === 75 &&
  subjects[0].lecture?.attended === 0 &&
  subjects[0].lecture?.total === 0 &&
  subjects[0].tutorial?.attended === 0 &&
  subjects[0].tutorial?.total === 0 &&
  subjects[0].lab?.attended === 0 &&
  subjects[0].lab?.total === 0
) {
  subjects = [];
}

let currentSubject = null;

const subjectInput = document.querySelector('#subject');
const classType = document.querySelector('#class-type');

const presentButton = document.querySelector('#present-button');
const missedButton = document.querySelector('#missed-button');
const cancelledButton = document.querySelector('#cancelled-button');
const saveButton = document.querySelector('#save-button');
const addSubjectButton = document.querySelector('#add-subject-button');
const deleteSubjectButton = document.querySelector('#delete-subject-button');

const subjectList = document.querySelector('#subject-list');
const targetInput = document.querySelector('#target');

const lectureWeightInput = document.querySelector('#lecture-weight');
const tutorialWeightInput = document.querySelector('#tutorial-weight');
const labWeightInput = document.querySelector('#lab-weight');

const prediction = document.querySelector('#prediction');
const skipPrediction = document.querySelector('#skip-prediction');
const percent = document.querySelector('#percentage');
const status = document.querySelector('#status');

subjectInput.placeholder = 'Enter subject name (e.g. Mathematics)';

function update() {
  if (!currentSubject) {
    percent.innerHTML = '—';
    status.innerHTML = 'No subject selected';
    status.className = '';
    prediction.innerHTML = 'Add a subject to establish attendance.';
    skipPrediction.innerHTML = 'Your skip prediction will appear here.';

    localStorage.setItem('subjects', JSON.stringify(subjects));
    return;
  }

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

  // Calculate the additional weighted attendance required.
  const pointsNeeded = targetRatio >= 1
    ? Infinity
    : Math.max(
        0,
        (targetRatio * totalSum - attendedSum) / (1 - targetRatio)
      );

  // Show the number of classes needed for each class type.
  if (totalSum === 0) {
    prediction.innerHTML =
      'Attend your first class to establish attendance.';
  } else if (percentage >= currentSubject.target) {
    prediction.innerHTML = "You're at your target!";
  } else if (targetRatio >= 1) {
    prediction.innerHTML =
      'A 100% target cannot be reached after missing a class.';
  } else {
    const lecturesNeeded = Math.ceil(
      pointsNeeded / currentSubject.lecture.weight - 0.000001
    );

    const tutorialsNeeded = Math.ceil(
      pointsNeeded / currentSubject.tutorial.weight - 0.000001
    );

    const labsNeeded = Math.ceil(
      pointsNeeded / currentSubject.lab.weight - 0.000001
    );

    prediction.innerHTML = `
      To reach your target, attend the next:
      <br>${lecturesNeeded} lectures, OR
      <br>${tutorialsNeeded} tutorials, OR
      <br>${labsNeeded} labs.
    `;
  }

  // Calculate how many classes can be skipped while staying at target.
  const missablePoints = percentage >= currentSubject.target && targetRatio > 0
    ? (attendedSum / targetRatio) - totalSum
    : 0;

  const lectureSkips = Math.floor(
    (missablePoints + 0.000001) / currentSubject.lecture.weight
  );

  const tutorialSkips = Math.floor(
    (missablePoints + 0.000001) / currentSubject.tutorial.weight
  );

  const labSkips = Math.floor(
    (missablePoints + 0.000001) / currentSubject.lab.weight
  );

  if (percentage < currentSubject.target) {
    skipPrediction.innerHTML =
      'Reach your target first before skipping classes.';
  } else if (targetRatio === 0) {
    skipPrediction.innerHTML =
      'You can miss classes without going below 0%.';
  } else {
    skipPrediction.innerHTML = `
      You can skip:
      ${lectureSkips} lectures,
      ${tutorialSkips} tutorials,
      or ${labSkips} labs.
    `;
  }

  percent.innerHTML = `${percentage.toFixed(1)} %`;

  if (percentage >= currentSubject.target) {
    status.innerHTML = 'Safe';
    status.className = 'safe';
  } else {
    status.innerHTML = 'Low';
    status.className = 'low';
  }

  localStorage.setItem('subjects', JSON.stringify(subjects));
}

function refreshSubjectList() {
  subjectList.innerHTML = '';

  if (subjects.length === 0) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = 'Add subject';
    option.disabled = true;
    option.selected = true;
    subjectList.appendChild(option);

    currentSubject = null;
  } else {
    subjects.forEach(function(subject, index) {
      const option = document.createElement('option');
      option.value = index;
      option.textContent = subject.name;
      subjectList.appendChild(option);
    });

    if (!subjects.includes(currentSubject)) {
      currentSubject = subjects[0];
    }

    subjectList.value = subjects.indexOf(currentSubject);

    subjectInput.value = currentSubject.name;
    targetInput.value = currentSubject.target;
    lectureWeightInput.value = currentSubject.lecture.weight;
    tutorialWeightInput.value = currentSubject.tutorial.weight;
    labWeightInput.value = currentSubject.lab.weight;
  }

  const hasSubject = currentSubject !== null;

  saveButton.disabled = !hasSubject;
  presentButton.disabled = !hasSubject;
  missedButton.disabled = !hasSubject;
  cancelledButton.disabled = !hasSubject;
  deleteSubjectButton.disabled = !hasSubject;

  targetInput.disabled = !hasSubject;
  lectureWeightInput.disabled = !hasSubject;
  tutorialWeightInput.disabled = !hasSubject;
  labWeightInput.disabled = !hasSubject;
  classType.disabled = !hasSubject;
}

presentButton.addEventListener('click', function() {
  if (!currentSubject) return;

  currentSubject[classType.value].attended += 1;
  currentSubject[classType.value].total += 1;

  update();
});

missedButton.addEventListener('click', function() {
  if (!currentSubject) return;

  currentSubject[classType.value].total += 1;

  update();
});

cancelledButton.addEventListener('click', function() {
  console.log('Class cancelled. Attendance unchanged.');
});

saveButton.addEventListener('click', function() {
  if (!currentSubject) return;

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
    subjects.some(subject =>
      subject !== currentSubject &&
      subject.name.toLowerCase() === name.toLowerCase()
    )
  ) {
    alert('This subject already exists.');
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

  if (
    subjects.some(subject =>
      subject.name.toLowerCase() === name.toLowerCase()
    )
  ) {
    alert('This subject already exists.');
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
  update();

  console.log('Subject added:', name);
});

deleteSubjectButton.addEventListener('click', function() {
  if (!currentSubject) return;

  const confirmDelete = confirm(
    `Delete ${currentSubject.name} and all its attendance data?`
  );

  if (!confirmDelete) return;

  subjects = subjects.filter(subject => subject !== currentSubject);

  currentSubject = subjects.length > 0 ? subjects[0] : null;

  refreshSubjectList();
  update();

  console.log('Subject deleted.');
});

subjectList.addEventListener('change', function() {
  currentSubject = subjects[Number(subjectList.value)];

  refreshSubjectList();
  update();
});

refreshSubjectList();
update();


const BACKUP_KEY = 'subjects';

document.querySelector('#export-button').addEventListener('click', () => {
  const data = localStorage.getItem(BACKUP_KEY);
  if (!data) {
    alert('Nothing to export yet.');
    return;
  }
  const blob = new Blob([data], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'attendance-backup.json';
  link.click();
  URL.revokeObjectURL(link.href);
});

document.querySelector('#import-input').addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || typeof parsed !== 'object') throw new Error('bad file');
    if (confirm('This will replace your current data. Continue?')) {
      localStorage.setItem(BACKUP_KEY, JSON.stringify(parsed));
      location.reload();
    }
  } catch {
    alert('That is not a valid backup file.');
  }
  event.target.value = '';
});
