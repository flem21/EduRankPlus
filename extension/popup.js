document.addEventListener('DOMContentLoaded', () => {
  const historyList = document.getElementById('history-list');
  const noHistoryMessage = document.getElementById('no-history');
  const analyzeAgainBtn = document.getElementById('analyze-again');

  // Load history from storage
  chrome.storage.local.get({ history: [] }, (data) => {
    if (data.history && data.history.length > 0) {
      noHistoryMessage.style.display = 'none';
      historyList.innerHTML = ''; // Clear the list first
      data.history.forEach(item => {
        const li = document.createElement('li');
        li.className = 'history-item';
        
        const badgeClass = `badge-${item.level.toLowerCase()}`;
        
        li.innerHTML = `
          <a href="${item.url}" target="_blank" class="history-item-title" title="${item.title}">${item.title}</a>
          <div class="history-item-details">
            <span class="badge ${badgeClass}">${item.level}</span>
            <span>(${item.confidence}%) by ${item.creator}</span>
          </div>
        `;
        historyList.appendChild(li);
      });
    }
  });

  // "Analyze Again" button
  analyzeAgainBtn.addEventListener('click', () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length === 0) {
            console.error("No active tab found.");
            return;
        }
      chrome.tabs.sendMessage(tabs[0].id, { action: "analyzeAgain" }, (response) => {
        if (chrome.runtime.lastError) {
          console.error("Could not send message:", chrome.runtime.lastError.message);
          // You could show an error in the popup here.
          // For example, letting the user know the page might need to be reloaded.
        } else {
          // Optional: handle response from content script
          console.log('Analysis re-triggered:', response?.status);
        }
        window.close();
      });
    });
  });
});
