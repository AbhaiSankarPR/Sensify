const titleEl = document.getElementById("title");
const phoneticEl = document.getElementById("phonetic");
const contentEl = document.getElementById("content");

async function fetchAndRenderDefinition(word) {
  if (!word) return;

  titleEl.textContent = word;
  phoneticEl.textContent = "";
  contentEl.innerHTML = `<p class="hint">Searching definition...</p>`;

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`);

    if (!res.ok) {
      contentEl.innerHTML = `<p class="hint">No definitions found for "${word}".</p>`;
      return;
    }

    const data = await res.json();
    const entry = data[0];

    if (entry.phonetic) {
      phoneticEl.textContent = entry.phonetic;
    }

    let html = "";
    entry.meanings.forEach((m) => {
      const definitionsList = m.definitions
        .slice(0, 3)
        .map((d) => `<li>${d.definition}</li>`)
        .join("");

      html += `
        <div>
          <span class="pos">${m.partOfSpeech}</span>
          <ol>${definitionsList}</ol>
        </div>
      `;
    });

    contentEl.innerHTML = html;
  } catch (err) {
    contentEl.innerHTML = `<p class="hint">Unable to connect to dictionary API.</p>`;
  }
}

// Fetch current word on panel initial load
chrome.runtime.sendMessage({ action: "GET_CURRENT_WORD" }, (response) => {
  if (response && response.word) {
    fetchAndRenderDefinition(response.word);
  }
});

// Listen for updates (from context menu clicks or double-clicks)
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "DISPLAY_WORD") {
    fetchAndRenderDefinition(message.word);
  }
});