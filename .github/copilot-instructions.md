# React Native Expo Offline News Reader

This project is a React Native application built with Expo that provides an offline news reading experience.

## Project Features
- Fetch news from API when online
- Cache news data for offline reading  
- Display offline mode indicator
- Article detail view
- Category filtering
- Pull-to-refresh functionality

## Technology Stack
- React Native with Expo
- AsyncStorage for offline caching
- NetInfo for network status detection
- Fetch API for data retrieval

## Development Status
- [x] Project setup initiated
- [x] Basic scaffolding completed
- [x] Core features implemented
- [x] Dependencies installed
- [x] Testing completed
- [x] Documentation finalized

## Project Structure
- App.js - Main app component with network detection
- src/context/NewsContext.js - State management and caching logic
- src/services/newsAPI.js - Mock API service
- src/screens/NewsScreen.js - Main news screen
- src/components/ - Reusable UI components

## Usage
Run `npm start` or `npx expo start` to launch the development server.