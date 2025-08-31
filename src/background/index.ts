// Listen for when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
  // Create a context menu item for images
  chrome.contextMenus.create({
    id: "open-trion-sidepanel-image",
    title: "Trion: Try this on",
    contexts: ["image"],
  });

  // Create a context menu item for opening the side panel from anywhere
  chrome.contextMenus.create({
    id: "open-trion-sidepanel",
    title: "Trion - Open Side Panel",
    contexts: ["page"],
  });
});

// Listen for when the context menu item is clicked
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (tab?.id) {
    if (info.menuItemId === "open-trion-sidepanel-image") {
      // Store the image URL so the side panel can access it
      chrome.storage.local.set({ garmentImageUrl: info.srcUrl });
      // Open the side panel
      chrome.sidePanel.open({ tabId: tab.id });
    } else if (info.menuItemId === "open-trion-sidepanel") {
      // Open the side panel without a specific image
      chrome.sidePanel.open({ tabId: tab.id });
    }
  }
});

// Open the side panel when the action icon is clicked
chrome.action.onClicked.addListener((tab) => {
  if (tab.id) {
    chrome.sidePanel.open({ tabId: tab.id });
  }
});