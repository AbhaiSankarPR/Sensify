let activeWord = "";

// Create context menu item on extension install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "lookup-definition",
    title: "Define '%s'",
    contexts: ["selection"],
  });
});

/**
 * Shared helper to update active word, open side panel, and broadcast
 */
async function triggerLookup(word, tabId) {
  if (!word) return;
  activeWord = word;

  if (tabId) {
    try {
      // Must be called synchronously within the context of the user gesture/message event
      await chrome.sidePanel.open({ tabId });
    } catch (err) {
      console.error("SidePanel opening error:", err);
    }
  }

  // Broadcast word to active side panel listeners
  chrome.runtime.sendMessage({
    action: "DISPLAY_WORD",
    word: activeWord,
  }).catch(() => {
    // Side panel opening asynchronously; GET_CURRENT_WORD handshake will handle payload transfer
  });
}

// Context Menu click handler
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "lookup-definition" && info.selectionText) {
    const cleanWord = info.selectionText.trim();
    if (tab?.id) {
      triggerLookup(cleanWord, tab.id);
    }
  }
});

// Runtime messaging setup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // Handle double-click/double-tap event from content script
  if (message.action === "DOUBLE_TAP_LOOKUP" && message.word) {
    const tabId = sender.tab?.id;
    triggerLookup(message.word, tabId);
    return;
  }

  // Handle explicit programatic requests (e.g., from UI buttons)
  if (message.action === "LOOKUP_WORD" && message.word) {
    const tabId = sender.tab?.id;
    triggerLookup(message.word, tabId);
    return;
  }

  // Handshake for side panel initialization
  if (message.action === "GET_CURRENT_WORD") {
    sendResponse({ word: activeWord });
    return true; // Keep channel open
  }
});