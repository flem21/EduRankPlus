// background.js

// This service worker is required for Manifest V3 extensions.
// For EduRank+, its role is minimal. It could be used for more complex
// tasks like managing state across tabs or handling alarms if needed in the future.

chrome.runtime.onInstalled.addListener(() => {
  console.log('EduRank+ extension installed.');
});
