// Screens
const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const addMedScreen = document.getElementById('add-medication-screen');
const historyScreen = document.getElementById('history-screen');
const settingsScreen = document.getElementById('settings-screen');

// Buttons
const logoutBtn = document.getElementById('logout-btn');
const btnAddMed = document.getElementById('btn-add-medication');
const btnHistory = document.getElementById('btn-history');
const btnSettings = document.getElementById('btn-settings');
const cancelAdd = document.getElementById('cancel-add');
const backHistory = document.getElementById('back-dashboard-history');
const backSettings = document.getElementById('back-dashboard-settings');

// Forms
const loginForm = document.getElementById('login-form');
const addMedForm = document.getElementById('add-medication-form');
const settingsForm = document.getElementById('settings-form');

// Containers
const medicationsContainer = document.getElementById('medications-container');
const historyContainer = document.getElementById('history-container');
const welcomeMsg = document.getElementById('welcome-msg');

// State
let currentUser = null;
let medications = [];

// Funciones
function showScreen(screen) {
  [loginScreen, dashboardScreen, addMedScreen, historyScreen, settingsScreen].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

function renderDashboard() {
  welcomeMsg.textContent = `Bienvenido, ${currentUser.username} (${currentUser.role})`;
  medicationsContainer.innerHTML = '';
  medications.forEach((med, index) => {
    const li = document.createElement('li');
    li.textContent = `${med.name} - ${med.dosage} - ${med.time}`;

    // Solo paciente puede eliminar
    if (currentUser.role === 'paciente') {
      const delBtn = document.createElement('button');
      delBtn.classList.add('btn','btn-sm','btn-danger');
      delBtn.textContent = 'Eliminar';
      delBtn.onclick = () => {
        medications.splice(index,1);
        renderDashboard();
      };
      li.appendChild(delBtn);
    }
    medicationsContainer.appendChild(li);
  });
}

function renderHistory() {
  historyContainer.innerHTML = '';
  medications.forEach(med => {
    const li = document.createElement('li');
    li.textContent = `${med.name} - ${med.dosage} - ${med.time}`;
    historyContainer.appendChild(li);
  });
}

// Event Listeners
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const role = document.getElementById('role').value;
  currentUser = { username, role };
  showScreen(dashboardScreen);
  renderDashboard();
});

logoutBtn.addEventListener('click', () => {
  currentUser = null;
  medications = [];
  loginForm.reset();
  showScreen(loginScreen);
});

btnAddMed.addEventListener('click', () => showScreen(addMedScreen));
cancelAdd.addEventListener('click', () => showScreen(dashboardScreen));

btnHistory.addEventListener('click', () => { renderHistory(); showScreen(historyScreen); });
backHistory.addEventListener('click', () => showScreen(dashboardScreen));

btnSettings.addEventListener('click', () => showScreen(settingsScreen));
backSettings.addEventListener('click', () => showScreen(dashboardScreen));

addMedForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('med-name').value;
  const dosage = document.getElementById('med-dosage').value;
  const time = document.getElementById('med-time').value;
  medications.push({ name, dosage, time });
  addMedForm.reset();
  showScreen(dashboardScreen);
  renderDashboard();
});

settingsForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Configuración guardada!');
});

// Inicialización
showScreen(loginScreen);
