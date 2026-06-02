// ===== SELEÇÃO DE ELEMENTOS =====
const taskInput  = document.getElementById('taskInput');
const addBtn     = document.getElementById('addBtn');
const taskList   = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const statsText  = document.getElementById('statsText');

// ===== ESTADO =====
let tasks = [];   // { id, text, done }

// ===== UTILITÁRIOS =====
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

// ===== ATUALIZAR CONTAGEM =====
function updateStats() {
  const total = tasks.length;
  const done  = tasks.filter(t => t.done).length;

  if (total === 0) {
    statsText.textContent = 'Nenhuma tarefa foi adicionada';
  } else if (done === total) {
    statsText.textContent = `✓ Todas as ${total} tarefas concluídas!`;
  } else {
    statsText.textContent = `${done} de ${total} concluída${total > 1 ? 's' : ''}`;
  }

  // Exibir ou ocultar estado vazio
  emptyState.classList.toggle('hidden', total > 0);
}

// ===== CRIAR ELEMENTO LI =====
function createTaskElement(task) {
  const li = document.createElement('li');
  li.classList.add('task-item');
  if (task.done) li.classList.add('done');
  li.dataset.id = task.id;

  // Checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('task-check');
  checkbox.checked = task.done;
  checkbox.setAttribute('aria-label', 'Marcar como concluída');
  checkbox.addEventListener('change', () => toggleTask(task.id, checkbox.checked, li));

  // Texto
  const span = document.createElement('span');
  span.classList.add('task-text');
  span.textContent = task.text;

  // Botão de excluir
  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.setAttribute('aria-label', 'Remover tarefa');
  deleteBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
         fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
      <path d="M10 11v6M14 11v6"/>
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
    </svg>`;
  deleteBtn.addEventListener('click', () => removeTask(task.id, li));

  li.append(checkbox, span, deleteBtn);
  return li;
}

// ===== ADICIONAR TAREFA =====
function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    taskInput.style.animation = 'none';
    // Shake rápido para indicar campo vazio
    taskInput.closest('.input-area').style.borderColor = '#ff6b6b';
    setTimeout(() => {
      taskInput.closest('.input-area').style.borderColor = '';
    }, 800);
    return;
  }

  const task = { id: generateId(), text, done: false };
  tasks.push(task);

  const li = createTaskElement(task);
  taskList.appendChild(li);

  taskInput.value = '';
  taskInput.focus();
  updateStats();
}

// ===== ALTERNAR CONCLUSÃO =====
function toggleTask(id, done, li) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.done = done;
  li.classList.toggle('done', done);
  updateStats();
}

// ===== REMOVER TAREFA =====
function removeTask(id, li) {
  li.classList.add('removing');
  li.addEventListener('animationend', () => {
    li.remove();
    tasks = tasks.filter(t => t.id !== id);
    updateStats();
  }, { once: true });
}

// ===== EVENTOS =====
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

// ===== INICIALIZAÇÃO =====
updateStats();