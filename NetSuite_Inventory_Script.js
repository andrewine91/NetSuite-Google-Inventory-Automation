/**
 * @NApiVersion 2.1
 * @NScriptType ScheduledScript
 * * Project: Automated Inventory Replenishment (NetSuite to Google Sheets)
 * Description: Identifies items that hit the Reorder Point and pushes data to 
 * a Google Sheets dashboard via HTTPS POST.
 */

define(['N/search', 'N/https', 'N/log'], (search, https, log) => {

    const execute = (context) => {
        try {
            // 1. Load the Saved Search that detects (Quantity On Hand <= Reorder Point)
            // Replace 'customsearch_inventory_alert' with your actual Search ID
            const inventorySearch = search.load({
                id: 'customsearch_inventory_alert' 
            });

            let itemsToSync = [];

            inventorySearch.run().each((result) => {
                itemsToSync.push({
                    itemName: result.getValue('itemid'),
                    stockLevel: result.getValue('locationquantityonhand'),
                    reorderPoint: result.getValue('reorderpoint'),
                    vendor: result.getText('vendor')
                });
                return true; // Continue processing next result
            });

            // 2. If low stock items are found, transmit data to Google Sheets
            if (itemsToSync.length > 0) {
                sendToGoogleSheets(itemsToSync);
            } else {
                log.audit('No Action Needed', 'Inventory levels are above reorder points.');
            }

        } catch (e) {
            log.error('Main Execution Error', e.message);
        }
    };

    const sendToGoogleSheets = (data) => {
        // REPLACE with your actual Google Apps Script Web App URL
        const GOOGLE_ENDPOINT = 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL';

        const response = https.post({
            url: GOOGLE_ENDPOINT,
            body: JSON.stringify({
                timestamp: new Date().toISOString(),
                payload: data
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (response.code === 200) {
            log.audit('Sync Success', 'Data transmitted to Google Sheets dashboard.');
        } else {
            log.error('Sync Failure', `Server responded with code: ${response.code}`);
        }
    };

    return { execute };
});