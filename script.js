const form = document.getElementById('chat-form')
const input = document.getElementById('user-input')
const chatbox = document.getElementById('chatbox')

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  const message = input.value.trim()
  if (!message) return

  addMessage('🧑 Kamu', message)
  input.value = ''
  addMessage('🤖 ElvastaAI', 'Mengetik...')

  try {
    const res = await fetch('https://rapz.dotco.biz.id/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: message })
    })
    const data = await res.json()
    chatbox.lastChild.querySelector('p').textContent = data.result || 'Gagal ambil balasan.'
  } catch (err) {
    chatbox.lastChild.querySelector('p').textContent = '❌ Error koneksi!'
  }
})

function addMessage(sender, text) {
  const div = document.createElement('div')
  div.innerHTML = `<strong>${sender}:</strong><p>${text}</p>`
  div.className = 'bg-gray-700 p-2 rounded'
  chatbox.appendChild(div)
  chatbox.scrollTop = chatbox.scrollHeight
}