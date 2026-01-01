# Understanding Your JavaScript Code: A Step-by-Step Guide

The `script.js` file is the "brain" of your website. It doesn't just sit there like HTML or look pretty like CSS; it *does* things. It fetches data, builds the cards for you, and handles clicks.

---

## **1. The Data (The "Blueprint")**
Lines 1-85 define a big object called `fallbackData`.
*   **What is it?** This is JSON data (JavaScript Object Notation). It represents the project information, like the title ("Technical Project Management"), the tasks, and the assets inside them.
*   **Why is it here?** Normally, you fetch this from a server. But to make this project robust and offline-friendly (and to avoid "CORS" errors often found in local development), we pasted the data directly into the file. The app reads this instead of calling the internet.

---

## **2. The Start Button (DOMContentLoaded)**
Lines 87-96 telling the browser: *"Wait until the HTML is fully loaded, then start working."*

```javascript
document.addEventListener('DOMContentLoaded', async () => {
    ...
    handleProjectData(projectData);
});
```
This ensures we don't try to find elements (like the sidebar) before they exist.

---

## **3. The Main Coordinator (`handleProjectData`)**
Lines 104-123 are the main logic.
1.  **Finds Elements**: It looks for the places we marked in HTML (like `#project-title`, `#task-title`).
2.  **Fills Text**: It grabs the title from our data ("Technical Project Management") and puts it into the HTML.
3.  **Calls Helpers**: It acts like a boss, telling other functions what to do:
    *   `renderJourneyBoard(currentTask)`: "Go build the sidebar menu."
    *   `renderAssetContainers(currentTask.assets)`: "Go build the detailed cards."

---

## **4. Building the Sidebar (`renderJourneyBoard`)**
Lines 125-162 create the list on the left.
*   It creates a `<ul>` (unordered list).
*   It loops through the assets and creates an `<li>` for each one.
*   **The Toggle Logic**: Lines 153-161 listen for a click on the arrow button. When clicked, it adds the class `.collapsed` to the sidebar (which CSS uses to shrink it) and rotates the arrow.

---

## **5. Building the Cards (`renderAssetContainers`)**
Lines 164-172 are a simple loop. It takes the list of assets and, for each one, runs `createAssetContainer`.

---

## **6. The "Card Factory" (`createAssetContainer`)**
Lines 175-273 are the most complex part. Use this function to build a generic card *frame* and then fill it with specific content.
1.  **Create the Frame**: It builds the white box (`div.card`) and its black header.
2.  **Create the Description**:
    *   It creates the "Description" section with the text and the arrow.
    *   **Logic**: Lines 234-245 are the "Click Listener". If you click the description header, it toggles the visibility (via CSS classes) and flips the arrow icon.
3.  **Fill the Body**: It checks `asset.asset_content_type` (Is it a video? A threadbuilder? An article?) and calls the right function to get the HTML for that specific tool.

---

## **7. Specific Card Helpers**
These functions return the exact HTML string needed for the inside of the card.
*   `renderThreadBuilder()`: Returns the HTML for the yellow/gray accordion inputs and the icon row (where we added the leaf icon).
*   `renderArticleEditor()`: Returns the complex HTML for the text editor, including the custom toolbar with standard and strict positioning (Undo, Redo, File, Edit).
*   `render4SAMethod()`: Returns the HTML for the "Introduction" and "Thread A" accordions.

---

## **Summary of Flow**
1.  Page Opens.
2.  JS wakes up (`DOMContentLoaded`).
3.  JS reads `fallbackData`.
4.  JS updates the main Titles.
5.  JS builds the Sidebar list.
6.  JS loops through assets:
    *   Builds a Card Frame.
    *   Adds Clickable Description.
    *   Injects the specific tool (Video/Inputs/Editor).
    *   Pastes the card into the page.
7.  User sees the full, interactive site.
