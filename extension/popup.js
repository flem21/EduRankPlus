document.addEventListener('DOMContentLoaded', () => {
  const historyList = document.getElementById('history-list');
  const noHistoryMessage = document.getElementById('no-history');
  const analyzeAgainBtn = document.getElementById('analyze-again');

  // Load history from storage
  chrome.storage.local.get({ history: [] }, (data) => {
    if (data.history && data.history.length > 0) {
      noHistoryMessage.style.display = 'none';
      data.history.forEach(item => {
        const li = document.createElement('li');
        li.className = 'history-item';
        
        const badgeClass = `badge-${item.level.toLowerCase()}`;
        
        li.innerHTML = `
          <span class="history-item-title">${item.title}</span>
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
      chrome.tabs.sendMessage(tabs[0].id, { action: "analyzeAgain" }, (response) => {
        if (chrome.runtime.lastError) {
          console.error("Could not send message:", chrome.runtime.lastError.message);
          // You could show an error in the popup here.
        } else {
          window.close();
        }
      });
    });
  });
});
