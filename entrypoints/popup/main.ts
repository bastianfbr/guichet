import { createCache } from '@/src/services/cache'
import '@/src/ui/tokens.css'
import './popup.css'

const cache = createCache()
const enabled = document.getElementById('enabled') as HTMLInputElement
const clear = document.getElementById('clear') as HTMLButtonElement
const status = document.getElementById('status') as HTMLElement

void cache.isEnabled().then((value) => (enabled.checked = value))
enabled.addEventListener('change', () => void cache.setEnabled(enabled.checked))
clear.addEventListener('click', () => {
  void cache.clear().then(() => (status.textContent = 'Cache vidé.'))
})
