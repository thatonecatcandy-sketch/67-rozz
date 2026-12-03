const form = document.getElementById('story-form');
const setupView = document.getElementById('setup-view');
const chatView = document.getElementById('chat-view');
const promptField = document.getElementById('scene-prompt');
const characterField = document.getElementById('characters');
const titleField = document.getElementById('story-title');
const messages = document.getElementById('messages');
const messageInput = document.getElementById('message-input');
let story = null;
let toastTimer;

promptField.addEventListener('input', () => {
  document.getElementById('prompt-count').textContent = `${promptField.value.length} / 1200`;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  story = {
    title: titleField.value.trim() || characterField.value.split(',')[0].trim() + ' — a story',
    prompt: promptField.value.trim(),
    characters: characterField.value.split(',').map((name) => name.trim()).filter(Boolean),
    tone: document.getElementById('tone').value,
  };
  beginStory();
});

function beginStory() {
  document.getElementById('chat-title').textContent = story.title;
  document.getElementById('breadcrumb-title').textContent = story.title;
  document.getElementById('story-meta').innerHTML = `<strong>Cast:</strong> ${escapeHTML(story.characters.join(', '))} <span> · </span><strong>Vibe:</strong> ${escapeHTML(story.tone)}<br><strong>Your setup:</strong> ${escapeHTML(story.prompt)}`;
  messages.replaceChildren();
  setupView.classList.add('hidden');
  chatView.classList.remove('hidden');
  addMessage('story', 'Scene', `The story opens. ${story.prompt}\n\n${story.characters.join(' and ')} are here with you. What do you do?`);
  messageInput.focus();
  window.scrollTo(0, 0);
}

function addMessage(kind, speaker, text) {
  const row = document.createElement('div');
  row.className = `message ${kind === 'user' ? 'user' : ''}`;
  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = kind === 'user' ? 'Y' : '✳';
  const body = document.createElement('div');
  body.className = 'message-content';
  if (kind !== 'user') {
    const label = document.createElement('div');
    label.className = 'message-speaker';
    label.textContent = speaker;
    body.append(label);
  }
  const textNode = document.createElement('div');
  textNode.textContent = text;
  body.append(textNode);
  row.append(avatar, body);
  messages.append(row);
  messages.scrollTop = messages.scrollHeight;
}

function sendMessage(text) {
  const clean = text.trim();
  if (!clean || !story) return;
  addMessage('user', 'You', clean);
  messageInput.value = '';
  messageInput.style.height = 'auto';
  showToast('Demo mode: connect an AI endpoint to generate in-character replies.');
}

document.getElementById('message-form').addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(messageInput.value);
});
messageInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage(messageInput.value);
  }
});
messageInput.addEventListener('input', () => {
  messageInput.style.height = 'auto';
  messageInput.style.height = `${Math.min(messageInput.scrollHeight, 120)}px`;
});
document.querySelectorAll('.suggestion').forEach((button) => {
  button.addEventListener('click', () => sendMessage(button.dataset.suggestion));
});

document.getElementById('edit-story').addEventListener('click', showSetup);
document.getElementById('new-story').addEventListener('click', () => {
  form.reset();
  document.getElementById('prompt-count').textContent = '0 / 1200';
  showSetup();
});
function showSetup() {
  chatView.classList.add('hidden');
  setupView.classList.remove('hidden');
  document.getElementById('breadcrumb-title').textContent = 'New story';
}

document.getElementById('help-button').addEventListener('click', () => document.getElementById('help-modal').classList.remove('hidden'));
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-done').addEventListener('click', closeModal);
document.getElementById('help-modal').addEventListener('click', (event) => {
  if (event.target.id === 'help-modal') closeModal();
});
function closeModal() { document.getElementById('help-modal').classList.add('hidden'); }

document.getElementById('mobile-menu').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));
document.querySelector('.main-area').addEventListener('click', () => document.getElementById('sidebar').classList.remove('open'));
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}
