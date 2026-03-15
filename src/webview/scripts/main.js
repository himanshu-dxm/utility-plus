// @ts-nocheck
/**
 * Utilities+ — Webview client-side script
 * Runs inside the webview. Communicates with extension host via postMessage.
 */

(function () {
  const vscode = acquireVsCodeApi();

  // ---- Message handling from extension host ----
  window.addEventListener('message', (event) => {
    const message = event.data;

    switch (message.command) {
      case 'result':
        setOutput(message.payload.output);
        hideError();
        break;
      case 'error':
        showError(message.payload.message);
        break;
      case 'parsedUrl':
        renderParsedUrl(message.payload);
        hideError();
        break;
    }
  });

  // ---- DOM helpers ----
  function getEl(id) {
    return document.getElementById(id);
  }

  function setOutput(text) {
    const outputEl = getEl('output');
    if (outputEl) {
      outputEl.value = text;
    }
    // Also try output-container for URL parser
    const outputContainer = getEl('output-container');
    if (outputContainer && typeof text === 'string') {
      outputContainer.textContent = text;
    }
  }

  function showError(msg) {
    const errorEl = getEl('error-message');
    if (errorEl) {
      errorEl.textContent = msg;
      errorEl.classList.add('visible');
    }
  }

  function hideError() {
    const errorEl = getEl('error-message');
    if (errorEl) {
      errorEl.classList.remove('visible');
      errorEl.textContent = '';
    }
  }

  function showToast(msg) {
    let toast = getEl('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  }

  // ---- Copy to clipboard ----
  window.copyOutput = function () {
    const outputEl = getEl('output');
    if (outputEl && outputEl.value) {
      navigator.clipboard.writeText(outputEl.value).then(() => {
        showToast('Copied to clipboard!');
      });
    }
  };

  // ---- Clear ----
  window.clearAll = function () {
    const inputEl = getEl('input');
    const outputEl = getEl('output');
    if (inputEl) { inputEl.value = ''; }
    if (outputEl) { outputEl.value = ''; }
    hideError();

    // Dual inputs
    const input2 = getEl('input2');
    if (input2) { input2.value = ''; }
  };

  // ---- File upload handler ----
  window.handleFileUpload = function (inputElementId, targetTextareaId) {
    const fileInput = getEl(inputElementId);
    if (!fileInput) { return; }

    fileInput.addEventListener('change', function () {
      const file = this.files[0];
      if (!file) { return; }

      const reader = new FileReader();
      reader.onload = function (e) {
        const textarea = getEl(targetTextareaId);
        if (textarea) {
          textarea.value = e.target.result;
        }
      };
      reader.readAsText(file);
    });
  };

  // ---- Send message to extension host ----
  window.sendToExtension = function (command, payload) {
    hideError();
    vscode.postMessage({ command, payload });
  };

  // ---- Get mode (for encode/decode toggles) ----
  window.getSelectedMode = function (name) {
    const radios = document.getElementsByName(name);
    for (const radio of radios) {
      if (radio.checked) {
        return radio.value;
      }
    }
    return null;
  };

  // ---- Render parsed URL table ----
  function renderParsedUrl(parsed) {
    const container = getEl('parsed-result');
    if (!container) { return; }

    let html = '<table class="parsed-table">';
    html += '<tr><th>Protocol</th><td>' + escapeHtml(parsed.protocol) + '</td></tr>';
    html += '<tr><th>Hostname</th><td>' + escapeHtml(parsed.hostname) + '</td></tr>';
    html += '<tr><th>Port</th><td>' + escapeHtml(parsed.port || '(default)') + '</td></tr>';
    html += '<tr><th>Path</th><td>' + escapeHtml(parsed.pathname) + '</td></tr>';
    html += '<tr><th>Query</th><td>' + escapeHtml(parsed.search) + '</td></tr>';
    html += '<tr><th>Hash</th><td>' + escapeHtml(parsed.hash || '(none)') + '</td></tr>';
    html += '<tr><th>Origin</th><td>' + escapeHtml(parsed.origin) + '</td></tr>';

    if (parsed.searchParams && Object.keys(parsed.searchParams).length > 0) {
      html += '<tr><th colspan="2" style="text-align:center;">Query Parameters</th></tr>';
      for (const [key, value] of Object.entries(parsed.searchParams)) {
        html += '<tr><th>' + escapeHtml(key) + '</th><td>' + escapeHtml(value) + '</td></tr>';
      }
    }

    html += '</table>';
    container.innerHTML = html;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ---- Auto-attach file upload listeners ----
  document.addEventListener('DOMContentLoaded', () => {
    // Auto-setup file inputs
    const fileInputs = document.querySelectorAll('input[type="file"][data-target]');
    fileInputs.forEach((input) => {
      const targetId = input.getAttribute('data-target');
      input.addEventListener('change', function () {
        const file = this.files[0];
        if (!file) { return; }
        const reader = new FileReader();
        reader.onload = (e) => {
          const textarea = getEl(targetId);
          if (textarea) {
            textarea.value = e.target.result;
          }
        };
        reader.readAsText(file);
      });
    });
  });
})();
