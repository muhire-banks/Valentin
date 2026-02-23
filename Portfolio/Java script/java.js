// ===== DARK MODE TOGGLE (additional interaction) =====
const toggleBtn = document.getElementById('dark-mode-toggle');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  // change icon (optional)
  const icon = toggleBtn.querySelector('i');
  icon.classList.toggle('fa-moon');
  icon.classList.toggle('fa-sun');
});

// ===== MOBILE MENU TOGGLE (additional interaction) =====
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
mobileMenuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// ===== GPA CALCULATOR =====
document.getElementById('calculate-gpa').addEventListener('click', function() {
  const marks = [
    parseFloat(document.getElementById('mark1').value),
    parseFloat(document.getElementById('mark2').value),
    parseFloat(document.getElementById('mark3').value),
    parseFloat(document.getElementById('mark4').value)
  ];
  const errorDiv = document.getElementById('gpa-error');
  const resultDiv = document.getElementById('gpa-result');
  errorDiv.textContent = '';
  resultDiv.textContent = '';

  // Validation
  for (let i = 0; i < marks.length; i++) {
    if (isNaN(marks[i]) || marks[i] < 0 || marks[i] > 100) {
      errorDiv.textContent = 'All marks must be numbers between 0 and 100.';
      return;
    }
  }

  // Convert marks to grade points (4.0 scale)
  const gradePoints = marks.map(mark => {
    if (mark >= 70) return 4.0;
    if (mark >= 60) return 3.0;
    if (mark >= 50) return 2.0;
    if (mark >= 40) return 1.0;
    return 0.0;
  });

  const gpa = gradePoints.reduce((a, b) => a + b, 0) / gradePoints.length;

  // Classification
  let classification = '';
  if (gpa >= 3.5) classification = 'First Class';
  else if (gpa >= 3.0) classification = 'Second Class Upper';
  else if (gpa >= 2.0) classification = 'Second Class Lower';
  else if (gpa >= 1.0) classification = 'Pass';
  else classification = 'Fail';

  resultDiv.innerHTML = `GPA: <strong>${gpa.toFixed(2)}</strong> (${classification})`;
});

// ===== DOWNLOAD CV (dummy text file) =====
document.getElementById('download-cv').addEventListener('click', function() {
  const cvContent = `Muhire Valentin cv
Email:ug2528162@ines.ac.rw | Phone: +250 785235920

EDUCATION
INES Ruhengeri – Bachelor's in Computer Science (2025-2027), Year II

TECHNICAL SKILLS
HTML5, CSS3, JavaScript, Git, Bootstrap, Responsive Design

PROJECTS
- Weather Dashboard (HTML, CSS, JS, API)
- Task Manager (HTML, CSS, JS, LocalStorage)
- Personal Portfolio (HTML, CSS, JS)

LANGUAGES
English (fluent), Kinyarwanda (native)`;
  const blob = new Blob([cvContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Muhire_valentin_CV.txt';
  a.click();
  URL.revokeObjectURL(url);
});

// ===== CONTACT FORM VALIDATION =====
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  let isValid = true;

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Reset errors
  document.getElementById('name-error').textContent = '';
  document.getElementById('email-error').textContent = '';
  document.getElementById('message-error').textContent = '';

  if (name === '') {
    document.getElementById('name-error').textContent = 'Name is required.';
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    document.getElementById('email-error').textContent = 'Email is required.';
    isValid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById('email-error').textContent = 'Enter a valid email.';
    isValid = false;
  }

  if (message === '') {
    document.getElementById('message-error').textContent = 'Message cannot be empty.';
    isValid = false;
  }

  if (isValid) {
    alert('Form submitted (demo). Thank you!');
    // You could reset the form here
    // this.reset();
  }
});

// ===== DYNAMIC YEAR IN FOOTER =====
document.getElementById('year').textContent = new Date().getFullYear();