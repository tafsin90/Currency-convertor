# Currency Converter

## What it does
This is a **Currency Converter** built with **React**. It allows users to convert an amount from one currency to another using real-time exchange rates. The app fetches the latest exchange rates from an external API and performs the conversion.

**Features:**
- Select a **base currency** (e.g., USD)
- Select a **target currency** (e.g., BDT)
- Input the amount to convert
- Displays the converted amount instantly

## How to run it

### Requirements

Before running this project, make sure you have **Node.js** installed. You can download it from [here](https://nodejs.org/).

## How to Run It

### 1. Install dependencies
```bash
npm install
```
### 2. Set up the `.env` file:
- Create a `.env` file in the root directory of the project. 
- You need an API key from Go to [currencyapi.com](https://currencyapi.com/).
- Add the API key to the `.env` file like this:
```bash
VITE_API_KEY=<your-api-key>
```
### 3. Start the development server
```bash
npm run dev
```
### Open in your browser and go to the URL shown in the terminal
- Usually:
```bash
http://localhost:5173/
```