// Listen for when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
  // Create a context menu item
  chrome.contextMenus.create({
    id: "open-trion-sidepanel",
    title: "Trion: Try this on",
    contexts: ["image"],
  });
});

// Listen for when the context menu item is clicked
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "open-trion-sidepanel" && tab?.id) {
    // Store the image URL so the side panel can access it
    chrome.storage.local.set({ garmentImageUrl: info.srcUrl });

    // Open the side panel
    chrome.sidePanel.open({ tabId: tab.id });
  }
});

// Open the side panel when the action icon is clicked
chrome.action.onClicked.addListener((tab) => {
  if (tab.id) {
    chrome.sidePanel.open({ tabId: tab.id });
  }
});