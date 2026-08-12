document.addEventListener("dblclick", () => {
  const selection = window.getSelection();
  const selectedText = selection ? selection.toString().trim() : "";

  const isSingleWord = selectedText && 
                       !/\s/.test(selectedText) && 
                       /^[\p{L}\p{M}'-]+$/u.test(selectedText);

  if (isSingleWord) {
    chrome.runtime.sendMessage({
      action: "DOUBLE_TAP_LOOKUP",
      word: selectedText
    });
  }
});