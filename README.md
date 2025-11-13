# CityQuest AR

A location-based augmented reality scavenger hunt mobile app.

## Features

- **GPS Geofenced Clues**: POIs trigger clues based on proximity.
- **AR Overlays**: View 3D objects at POIs using AR.
- **Event Creation**: Create custom scavenger hunt events.
- **Progress Tracking**: Track user progress through events.
- **Photo Submissions**: Submit photos as proof of completion.

## Tech Stack

- **Frontend**: React Native (Expo) with TypeScript
- **Backend**: Node.js with Express and SQLite
- **AR**: Expo GL with Three.js
- **Maps**: React Native Maps

## Setup

### Backend

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the database:
   ```
   sqlite3 cityquest_ar.db < schema.sql
   ```

4. Start the server:
   ```
   npm run dev
   ```

### Frontend

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the Expo development server:
   ```
   npx expo start --web
   ```

## API Endpoints

- `GET /api/events`: Fetch all events
- `POST /api/events`: Create a new event
- `GET /api/userevents/:userId`: Get user event progress
- `POST /api/userevents`: Update user event progress

## MVP Features

- Single event creator
- Map view with POI markers
- Clue modal
- Basic AR overlay (rotating cube)
- Event creation screen

## Future Enhancements

- Multiplayer events
- Rich AR models
- Offline caching
- Leaderboards
- Monetization features
