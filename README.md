# Prefecture API (Japan Address Data)

A lightweight REST API built with **Express.js** to serve Japanese prefecture, city, and town data from static JSON files.  
Ideal for address forms, dropdowns, and autocomplete systems.

## 📁 Project Structure
prefecture-api/<br>
├─ data/<br>
│ ├─ fukuoka.json<br>
│ ├─ tokyo.json<br>
├─ src/<br>
│ ├─ server.js # Entry point<br>
│ ├─ loader.js # Loads JSON data & builds indexes<br>
│ ├─ routes.js # Express routes<br>
│ ├─ errors.js # Custom error classes<br>
├─ package.json


---

## Installation

Clone the repository and install dependencies:

```bash
git clone <repo-url>
cd prefecture-api
npm install
```

## Running Server
```bash
npm start
```

## API Endpoints
```bash
GET /api/prefectures        # For all prefecture list
GET /api/prefecture/{prefectureName}/cities      # For all cities of a prefecture 
GET /api/prefecture/{prefectureName}/city/{cityName}/towns   # For all towns of a city in a prefecture
```