import { createCache } from '@/src/services/cache'
import '@/src/ui/tokens.css'
import './popup.css'

const cache = createCache()
const enabled = document.getElementById('enabled') as HTMLInputElement
const clear = document.getElementById('clear') as HTMLButtonElement
const status = document.getElementById('status') as HTMLElement

async function showSetting() {
  try {
    enabled.checked = await cache.isEnabled()
  } catch {
    // An unchecked box would claim the extension is off.
    enabled.disabled = true
    status.textContent = 'Réglage illisible.'
  }
}

async function saveSetting() {
  try {
    await cache.setEnabled(enabled.checked)
    status.textContent = ''
  } catch {
    // The box must keep showing what is actually stored.
    enabled.checked = !enabled.checked
    status.textContent = 'Réglage non enregistré.'
  }
}

async function clearCache() {
  try {
    await cache.clear()
    status.textContent = 'Cache vidé.'
  } catch {
    status.textContent = 'Le cache n’a pas pu être vidé.'
  }
}

void showSetting()
enabled.addEventListener('change', () => void saveSetting())
clear.addEventListener('click', () => void clearCache())
