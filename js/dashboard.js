
const user = JSON.parse(localStorage.getItem('uxlearn_user') || 'null');

if (user) {
  document.getElementById('welcomeName').textContent = user.name;
  document.getElementById('userName').textContent = user.name;
}

const completed = localStorage.getItem('uxlearn_completed') === '1' ? 1 : 0;
const quizCount = Number(localStorage.getItem('uxlearn_quiz_count') || 0);

document.getElementById('completedCount').textContent = completed;
document.getElementById('quizCount').textContent = quizCount;
document.getElementById('progressBar').style.width = completed ? '100%' : '0%';
document.getElementById('progressText').textContent = completed ? '100% selesai' : '0% selesai';
