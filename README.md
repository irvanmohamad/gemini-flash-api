# Gemini Flash API

This project is a RESTful API built with ExpressJS and integrated with Google Gemini AI (using the `@google/genai` SDK). It allows generating text responses from various types of input: text, images, documents, and audio.

## Prerequisites

- Node.js v18+
- A Google Cloud account with Gemini API access
- A Gemini API Key

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory (or use the provided template) and add your API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   PORT=3000
   ```

## Running the Server

```bash
node index.js
```

The server will be running at `http://localhost:3000`.

## API Endpoints

### 1. Generate Text
- **URL:** `/generate-text`
- **Method:** `POST`
- **Body (JSON):**
  ```json
  { "prompt": "Explain how AI works" }
  ```

### 2. Generate from Image
- **URL:** `/generate-from-image`
- **Method:** `POST`
- **Body (form-data):**
  - `image`: [File]
  - `prompt`: [Text] (Optional)

### 3. Generate from Document
- **URL:** `/generate-from-document`
- **Method:** `POST`
- **Body (form-data):**
  - `document`: [File]
  - `prompt`: [Text] (Optional)

### 4. Generate from Audio
- **URL:** `/generate-from-audio`
- **Method:** `POST`
- **Body (form-data):**
  - `audio`: [File]
  - `prompt`: [Text] (Optional)

## Project Structure

- `index.js`: Main logic and endpoints.
- `.env`: Environment variables (API Key, Port).
- `package.json`: Project metadata and dependencies.
- `.gitignore`: Files to be excluded from Git.
- `uploads/`: Temporary folder for file uploads (managed by multer).
