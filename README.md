# NetSuite to Google Sheets Inventory Automation

## Overview
This project provides an automated solution for inventory monitoring within Oracle NetSuite. It identifies items hitting their reorder points and pushes data to an external Google Sheets dashboard for real-time visibility.

## Features
- **Automated Scanning**: Scheduled SuiteScript 2.1 runs periodically to detect low stock.
- **Secure Integration**: Utilizes HTTPS POST requests with token-based security logic.
- **Zero Redundancy**: Implements a feedback loop to mark items as "Reported" in NetSuite.

## Tech Stack
- **Oracle NetSuite** (SuiteScript 2.1)
- **Google Apps Script** (Web App Endpoint)
- **JSON & REST API**
