# Singlish to Sinhala Transliteration Automation

This project provides automation scripts to transliterate Singlish text into Sinhala using the PixelsSuite Chat Translator (https://www.pixelssuite.com/chat-translator).

## 1. JavaScript Version (Playwright) - RECOMMENDED
Use this version for running individual test cases and exporting results to a CSV file.

### Prerequisites:
- Node.js installed on your system.

### How to Run:
1. Open a terminal/command prompt in the `test_automation` folder.
2. Run the following command:
   ```
   npx playwright test --headed
   ```
3. The browser will open automatically and process the words defined in `tests/translator.spec.js`.
4. After completion, results will be saved in `translation_results.csv`.

---

## 2. Python Version (Excel Support)
Use this version if you want to automatically process an Excel file and fill in the "Actual Output" column.

### Prerequisites:
- Python 3.x installed on your system.
- Dependencies installed: `pip install playwright openpyxl`
- Browser installed: `python -m playwright install chromium`

### How to Run:
1. Ensure your Excel file is named `Assignment 1 - Test cases.xlsx` and is located in the same folder.
2. Run the following command:
   ```
   python test_automation.py
   ```
3. The script will read the inputs from the Excel file, fetch translations, and save them back into the same Excel file.

---

## Troubleshooting & Notes:
- **Service Delay:** The transliteration website is currently slow. It may take 40-60 seconds for a translation to appear. The scripts are configured with long timeouts (120s) and retries to handle this.
- **Connection Errors:** If you see "Failed to fetch" or connection timeouts, the script will automatically retry the attempt.
- **Results:** 
  - JS version saves to `translation_results.csv`.
  - Python version saves directly to `Assignment 1 - Test cases.xlsx`.
