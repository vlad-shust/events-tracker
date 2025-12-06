# Events Analytics Tracking Service

This project implements a simple website visitor activity tracking service, somewhat akin to Google Analytics. It captures user interactions on a website and logs them on a backend server.

## Tech Stack

- **Backend**: Node.js, TypeScript, Fastify, MongoDB, Ajv
- **Frontend (Tracker Client)**: TypeScript, Esbuild (for bundling)

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Ensure you have Node.js (v20.19.0 or later recommended) and npm installed. You'll also need a running MongoDB instance.

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/events-analytics.git
    cd events-analytics
    ```
2.  Install dependencies for both server and client:
    ```bash
    npm install
    ```

### Running the Application

#### 1. Build the Client-side Tracker

This compiles the TypeScript client-side tracker code into plain JavaScript (`tracker.js`) using `esbuild`.

```bash
npm run build:client
```

#### 2. Start the Server (Development Mode)

This will run the server using `ts-node` for on-the-fly TypeScript execution. It will listen on ports `8888` (for the tracker API) and `50000` (for serving public HTML pages).

```bash
npm run dev
```

#### 3. Access Client Pages

Once the server is running, open your browser and navigate to:

- `http://localhost:50000/1.html`
- `http://localhost:50000/2.html`
- `http://localhost:50000/3.html`

These pages will load the tracker script from `http://localhost:8888/tracker` and start sending events.

## API Endpoints

### `POST /track`

- **URL**: `http://localhost:8888/track`
- **Method**: `POST`
- **Content-Type**: `text/plain` (contains JSON string)
- **Body**: An array of event objects.

**Example Event Object:**

```json
{
  "event": "pageview",
  "tags": [],
  "url": "http://localhost:50000/1.html",
  "title": "My website",
  "ts": 1675209600
}
```

**Response**:

- `200 OK` on successful receipt (events are inserted into MongoDB asynchronously).
- `422 Unprocessable Entity` on validation failure (invalid JSON or incorrect schema).

## Difficulties Encountered

Developing this project presented a few interesting challenges:

- **Custom Tracker Script Snippet**: Implementing a custom JavaScript snippet for the tracker allows for asynchronous loading and initialization, preventing render-blocking scripts and ensuring events can be queued even before the full tracker script is loaded. This improves page load performance and event capture reliability from the very first interaction.
- **AJV Manual Validation**: Avoiding CORS preflight `OPTIONS` requests necessitated switching to `Content-Type: text/plain` for the `/track` endpoint. This meant losing Fastify's automatic JSON parsing and schema validation, requiring manual implementation using `Ajv` directly and careful error handling.
- **Client-side Event Buffering & Link Interception**: Ensuring events were reliably sent on various triggers (buffer size, time, browser close, link clicks) and handling asynchronous operations before page navigation required careful state management and event listener implementation.

## Frontend Build and Serving

The client-side tracker (`tracker-client/src/index.ts`) is built into a single JavaScript file (`dist/tracker-client/tracker.js`) using `esbuild`. This bundled file is then served by the backend server at `http://localhost:8888/tracker`, making it easily embeddable in any web page.

## Environment Variables

Create a `.env` file in the project root with the following parameters. These values will be used by the server.

```env
TRACKER_PORT=8888
PAGES_PORT=50000
MONGO_URI=mongodb://localhost:27017/event-analytics
MONGO_DB_NAME=events-analytics
MONGO_TRACKS_COLLECTION=tracks
```

## Time Spent

This project took approximately 8 hours to complete, including debugging and refining the TypeScript and module resolution configurations.
