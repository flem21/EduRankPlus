// This is a simplified example. A real-world implementation would need more robust logic
// for transcript extraction and DOM manipulation.

console.log("EduRank+ content script loaded.");

const API_URL = 'http://localhost:9002/api/analyze'; // Replace with your production URL

// --- 1. Helper Functions ---

function getCreatorName() {
  // YouTube: Find the channel name link
  let creatorElement = document.querySelector('#owner-name a, #channel-name .ytd-channel-name a');
  if (creatorElement) return creatorElement.textContent.trim();

  // Udemy: Find the instructor name
  creatorElement = document.querySelector('[data-purpose="instructor-name-top"] .ud-heading-lg');
  if (creatorElement) return creatorElement.textContent.trim();

  return "Unknown Creator";
}

function getTextContent() {
  // This is a placeholder. A real implementation would need to:
  // - For YouTube: Use an API or library to fetch the transcript.
  // - For Udemy: Parse the course description, syllabus, etc. from the DOM.
  const title = document.title;
  const description = document.querySelector('meta[name="description"]')?.content || '';
  return `${title}. ${description}`;
}

function createBadge(level, confidence) {
  const existingBadge = document.getElementById('edurank-badge');
  if (existingBadge) existingBadge.remove();

  const badge = document.createElement('div');
  badge.id = 'edurank-badge';
  badge.classList.add(`edurank-badge--${level.toLowerCase()}`);

  const levelText = {
    'Beginner': '🟢 Beginner',
    'Intermediate': '🟡 Intermediate',
    'Advanced': '🔴 Advanced'
  };

  badge.innerHTML = `
    <span class="edurank-badge-level">${levelText[level] || level}</span>
    <span class="edurank-badge-confidence">(${confidence}%)</span>
  `;

  // Inject badge into the page
  // YouTube: next to the video title
  let target = document.querySelector('#title h1.ytd-watch-metadata');
  if (target) {
    target.style.display = 'flex';
    target.style.alignItems = 'center';
    target.appendChild(badge);
    return;
  }
  
  // Udemy: next to the course title
  target = document.querySelector('[data-purpose="lead-title"]');
  if (target) {
    target.style.display = 'flex';
    target.style.alignItems = 'center';
    target.appendChild(badge);
    return;
  }
}

function createLoadingBadge() {
  const existingBadge = document.getElementById('edurank-badge');
  if (existingBadge) existingBadge.remove();

  const badge = document.createElement('div');
  badge.id = 'edurank-badge';
  badge.innerHTML = `
    <span class="edurank-badge-level edurank-loading">Analyzing...</span>
  `;

  // Inject badge
  let target = document.querySelector('#title h1.ytd-watch-metadata, [data-purpose="lead-title"]');
  if (target) {
    target.style.display = 'flex';
    target.style.alignItems = 'center';
    target.appendChild(badge);
  }
}

// --- 2. Main Analysis Logic ---
async function analyzeContent() {
  console.log('EduRank+ starting analysis...');
  createLoadingBadge();

  const text = getTextContent();
  const creator = getCreatorName();

  if (!text) {
    console.error("EduRank+ could not find text content to analyze.");
    createBadge('Error', 0);
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, creator }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const { level, confidence } = await response.json();
    console.log(`EduRank+ analysis complete: ${level} (${confidence}%)`);
    createBadge(level, confidence);

    // Store result for popup
    chrome.storage.local.get({ history: [] }, (data) => {
      const newHistory = [{
        title: document.title,
        url: window.location.href,
        level,
        confidence,
        creator,
        timestamp: new Date().toISOString()
      }, ...data.history].slice(0, 5);
      chrome.storage.local.set({ history: newHistory });
    });

  } catch (error) {
    console.error("EduRank+ analysis failed:", error);
    createBadge('Error', 0);
  }
}

// --- 3. Execution ---
// Use a timeout to wait for the page to fully load its dynamic content
setTimeout(analyzeContent, 3000);

// Listen for messages from the popup (e.g., "Analyze again")
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "analyzeAgain") {
    analyzeContent();
    sendResponse({ status: "Analysis started" });
  }
});
