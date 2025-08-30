chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "trion",
    title: "Trion",
    contexts: ["image"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "trion" && info.srcUrl && tab?.windowId) {
    chrome.sidePanel.open({ windowId: tab.windowId });
    chrome.runtime.sendMessage({
      name: "trion-image",
      data: { value: info.srcUrl },
    });
  }
});