document.addEventListener('DOMContentLoaded', () => {
  const generateBtn   = document.getElementById('generate-btn');
  const generateLabel = document.getElementById('generate-label');
  const keyBox        = document.getElementById('key-box');
  const copyBtn       = document.getElementById('copy-btn');
  const keyWarn       = document.getElementById('key-warn');
  const keyError      = document.getElementById('key-error');
  const copyCurlBtn   = document.getElementById('copy-curl-btn');
  let currentKey      = '';
  let keyCopyTimer    = null;
  let curlCopyTimer   = null;

  const CURL_SNIPPET = [
    'curl -X POST https://api.rangeerts.me/scan \\',
    '  -H "Content-Type: application/json" \\',
    '  -H "X-API-Key: aps_your_key_here" \\',
    '  -d \'{"url":"https://example.com"}\''
  ].join('\n');

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
  }

  let busy = false;
  generateBtn.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    generateBtn.setAttribute('aria-busy', 'true');
    generateBtn.classList.add('opacity-50');
    generateLabel.textContent = 'Generating…';
    keyError.classList.add('hidden');
    keyBox.classList.add('hidden');
    copyBtn.classList.add('hidden');
    keyWarn.classList.add('hidden');
    try {
      const res = await fetch('https://api.rangeerts.me/keygen', { method: 'POST' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      currentKey = data.key;
      keyBox.textContent = currentKey;
      keyBox.classList.remove('hidden');
      copyBtn.classList.remove('hidden');
      keyWarn.classList.remove('hidden');
      generateLabel.textContent = 'Generate Another';
      copyBtn.focus();
    } catch {
      keyError.textContent = 'Failed to generate key. Try again.';
      keyError.classList.remove('hidden');
      generateLabel.textContent = 'Generate Key';
      generateBtn.focus();
    } finally {
      busy = false;
      generateBtn.removeAttribute('aria-busy');
      generateBtn.classList.remove('opacity-50');
    }
  });

  copyBtn.addEventListener('click', async () => {
    if (!currentKey) return;
    await copyText(currentKey);
    const span = copyBtn.querySelector('span');
    span.textContent = 'Copied';
    clearTimeout(keyCopyTimer);
    keyCopyTimer = setTimeout(() => { span.textContent = 'Copy Key'; }, 1600);
  });

  copyCurlBtn?.addEventListener('click', async () => {
    await copyText(CURL_SNIPPET);
    copyCurlBtn.textContent = 'Copied';
    clearTimeout(curlCopyTimer);
    curlCopyTimer = setTimeout(() => { copyCurlBtn.textContent = 'Copy cURL'; }, 1600);
  });
});
