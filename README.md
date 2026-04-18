# Pinterest-Clone

A full-stack Pinterest Clone application built using the MERN stack (MongoDB, Express, React, Node.js). 

## What we have done so far

### Backend (`pinterest-backend`)
- Developed a scalable Node.js and Express.js REST API.
- Configured environment variables securely (`.env`).
- Established reliable MongoDB database connection.
- Built modular routing structure (e.g., `pinRoutes.js`).
- Integrated Cloudinary for seamless image uploads.
- Developed secure user authentication built using JWT.

### Frontend (`pinterest-frontend`)
- Setup a modern, fast React application using Vite.
- Implemented responsive masonry layout mirroring Pinterest's signature UI.
- Integrated routing and API consumption logic to communicate with backend.

## How to run locally

### Backend
Navigate to the `pinterest-backend` folder, set up your `.env` variables, and start the server:
```bash
cd pinterest-backend
npm install
npm run dev
```

### Frontend
Navigate to the `pinterest-frontend` folder, and start the Vite development server:
```bash
cd pinterest-frontend
npm install
npm run dev
```
