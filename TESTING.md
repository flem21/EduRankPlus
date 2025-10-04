# Testing EduRank+

This document outlines the steps to run and test the EduRank+ application and its corresponding Chrome Extension.

## 1. Running the Web Server

The Next.js application serves the API for the extension and the public-facing leaderboard.

- **Start the development server:**
  Open your terminal and run the following command:
  ```bash
  npm run dev
  ```
  This will start the web server on [http://localhost:9002](http://localhost:9002).

- **Explore the web pages:**
  - **Homepage**: Visit [http://localhost:9002](http://localhost:9002) to see the project's landing page.
  - **Leaderboard**: Visit [http://localhost:9002/leaderboard](http://localhost:9002/leaderboard) to see the creator rankings.


## 2. Loading and Testing the Chrome Extension

The extension is located in the `extension/` directory. You need to load it into a Chromium-based browser (like Chrome or Brave) in developer mode.

- **Open Chrome Extensions Page:**
  Navigate to `chrome://extensions` in your browser.

- **Enable Developer Mode:**
  In the top-right corner of the extensions page, toggle on "Developer mode".

- **Load the Extension:**
  1. Click the "**Load unpacked**" button that appears.
  2. In the file selection dialog, choose the `extension` folder from your project's root directory.

- **Verify Installation:**
  You should now see the "EduRank+" card on your extensions page. Pin it to your toolbar for easy access.

## 3. Seeing it in Action

Once the web server is running and the extension is loaded, you can test its functionality.

- **Navigate to a Supported Page:**
  Go to a video page on YouTube (e.g., `https://www.youtube.com/watch?v=...`) or a course page on Udemy.

- **Observe the Badge:**
  After a few seconds, you should see an "Analyzing..." badge appear next to the content title. This will be replaced by a difficulty rating (e.g., 🟢 Beginner, 🟡 Intermediate) once the analysis is complete.

- **Check the Popup:**
  Click the EduRank+ icon in your Chrome toolbar to see a history of the recently rated content.
