# State Machine Server

Backend API for State Machine Designer application.

## Installation

```bash
npm install
```

## Running the Server

Development mode (with auto-restart):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET /** - Returns server status

### Machine Configuration
- **GET /api/machine** - Get current configuration
- **POST /api/machine** - Save configuration
  - Body: `{ initial, statuses, transitions }`
- **DELETE /api/machine** - Clear configuration

## Project Structure

```
server/
├── server.js           # Entry point
├── routes/
│   └── machineRoutes.js
├── controllers/
│   └── machineController.js
├── data/
│   └── config.json     # Configuration storage
└── package.json
```
