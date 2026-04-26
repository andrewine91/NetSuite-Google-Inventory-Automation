/**
 * Google Apps Script Endpoint
 * Project: NetSuite Integration Receiver
 * Description: Receives JSON data from NetSuite and appends it to the active sheet.
 */

function doPost(e) {
  try {
    // 1. Parse the incoming JSON data from NetSuite
    const requestData = JSON.parse(e.postData.contents);
    const items = requestData.payload;
    const timestamp = requestData.timestamp;

    // 2. Open the Spreadsheet and the specific sheet
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // 3. Loop through items and append to the next available row
    items.forEach(function(item) {
      sheet.appendRow([
        timestamp,
        item.itemName,
        item.stockLevel,
        item.reorderPoint,
        item.vendor
      ]);
    });

    // 4. Return a Success response back to NetSuite
    return ContentService.createTextOutput("Success")
      .setMimeType(ContentService.MimeType.TEXT);

  } catch (error) {
    // Log errors and return failure
    Logger.log("Error: " + error.toString());
    return ContentService.createTextOutput("Error: " + error.toString())
      .setMimeType(ContentService.MimeType.TEXT);
  }
}