# Context Meaning

A Chrome extension that lets you **double-click a word on any webpage and view its definition in Chrome's native Side Panel**.

It also provides a right-click context-menu option for looking up selected words.

## Features

* Double-click any single word to look up its definition.
* View definitions in Chrome's native Side Panel.
* Right-click selected text and choose **Define "word"**.
* Displays:

  * Word
  * Phonetic pronunciation
  * Part of speech
  * Multiple definitions
* Automatically updates the Side Panel when a new word is selected.
* Uses the Free Dictionary API for definitions.

## Project Structure

```text
context-meaning/
│
├── manifest.json
├── background.js
├── content.js
├── sidepanel.html
└── sidepanel.js
```

### `manifest.json`

The Chrome extension configuration file.

It defines:

* Extension name and version
* Required permissions
* Background service worker
* Content scripts
* Chrome Side Panel configuration

### `content.js`

Runs on webpages and detects double-click events.

When a user double-clicks a word, it:

1. Gets the selected text.
2. Checks whether it is a single valid word.
3. Sends the word to `background.js`.

### `background.js`

Acts as the central communication layer.

It:

* Stores the currently active word.
* Opens Chrome's Side Panel.
* Handles double-click lookup requests.
* Handles context-menu lookup requests.
* Communicates with the Side Panel.
* Provides the current word when the Side Panel initializes.

### `sidepanel.html`

Contains the UI for the Chrome Side Panel.

It provides the layout for:

* Extension header
* Selected word
* Phonetic pronunciation
* Definition content
* Empty/loading states

### `sidepanel.js`

Handles the Side Panel logic.

It:

1. Receives the selected word.
2. Requests its definition from the Dictionary API.
3. Parses the API response.
4. Displays the definitions in the Side Panel.

## How It Works

```text
User double-clicks a word
          │
          ▼
      content.js
          │
          │ selected word
          ▼
     background.js
          │
          ├── Stores current word
          │
          └── Opens Side Panel
                    │
                    ▼
              sidepanel.js
                    │
                    │ API request
                    ▼
             Dictionary API
                    │
                    ▼
             Definition
                    │
                    ▼
              Side Panel UI
```

## Installation

### 1. Clone or download the project

```bash
git clone <repository-url>
```

Or download the project as a ZIP file and extract it.

### 2. Open Chrome Extensions

Open:

```text
chrome://extensions/
```

### 3. Enable Developer Mode

Turn on **Developer mode** in the top-right corner.

### 4. Load the extension

Click:

**Load unpacked**

Then select the project folder containing:

```text
manifest.json
```

The extension should now appear in your installed extensions.

## Usage

### Double-click lookup

Open any webpage and double-click a word.

For example:

```text
The effects were ephemeral.
             ↑
        double-click
```

The Side Panel opens and displays the definition of:

```text
ephemeral
```

### Context menu lookup

Select a word, then:

```text
Right click
    ↓
Define "word"
```

The definition will appear in the Side Panel.

## API

Definitions are retrieved using the Free Dictionary API:

```text
https://api.dictionaryapi.dev/
```

Example endpoint:

```text
https://api.dictionaryapi.dev/api/v2/entries/en/ephemeral
```

No API key is required for the current implementation.

## Chrome APIs Used

The extension uses Chrome Manifest V3 APIs including:

* `chrome.sidePanel`
* `chrome.contextMenus`
* `chrome.runtime`
* Content Scripts
* Extension Service Workers

## Current Limitations

The current version performs a **dictionary lookup based only on the selected word**.

It does not yet analyze the surrounding sentence.

For example, the word:

```text
model
```

can have different meanings depending on context.

A future version could send:

```text
Word:
model

Sentence:
"The model was trained using millions of images."
```

to an AI model and return the meaning specifically intended in that sentence.

## Future Improvements

* Context-aware AI explanations
* Simple explanations for difficult words
* Malayalam translations
* Pronunciation audio
* Example sentences
* Synonyms and antonyms
* Word history
* Recently searched words
* Saved vocabulary
* Vocabulary learning mode
* Spaced-repetition flashcards
* Highlight the selected word
* Support phrases and multiple-word selections
* Customizable Side Panel appearance

## Tech Stack

* **Chrome Extension Manifest V3**
* **JavaScript**
* **HTML**
* **CSS**
* **Chrome Side Panel API**
* **Free Dictionary API**

## License

This project is intended for educational and experimental use.
