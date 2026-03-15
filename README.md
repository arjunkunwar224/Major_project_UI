# Multimodal Neurological Disorder Detection System

Welcome to our Major Project! We built this comprehensive, full-stack application to assist in the detection of neurological disorders. By integrating MRI scans, EEG signals, and clinical notes, we implemented late and mid fusion deep learning models to provide a robust assessment supporting the detection of Alzheimer's Disease, Brain Tumors, Epilepsy, and Strokes.

## Project Architecture

We structured this project as a monorepo featuring two main components:

- **Frontend**: We built a React application using TypeScript and Vite. It provides a seamless, dynamic user interface for uploading medical modalities and displaying the prediction outcomes.
- **Backend**: We created a Node.js and Express server to process incoming medical data, handle multi-modal file uploads, and act as the bridge to our trained fusion deep learning models.

## Prerequisites

If you want to run our project locally on your machine, please make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) 

## How to Run Our Project Locally

1. **Install Dependencies**
   Navigate to the project directory and install all required packages for both the frontend and backend:
   ```bash
   npm install
   ```

2. **Model Integration**
   Place the trained model files in the designated directory:
   ```bash
   server/models/late_fusion_model.json
   ```
   *(Note: If you run the project without the trained model, we designed the application to fall back to a demo mode using mock predictions so you can still test the user interface.)*

3. **Environment Setup**
   If you need custom configurations, you can create a `.env` file at the root of the project to set up your API routing:
   ```env
   VITE_API_URL=http://localhost:3001
   PORT=3001
   ```

4. **Start the Application**
   We added a handy script to run both the frontend and backend concurrently. Just run:
   ```bash
   npm run dev:all
   ```
   - Frontend access: `http://localhost:5173`
   - Backend API: `http://localhost:3001`

## How We Deployed It

If you want to host your own copy of our system, here is how we recommend deploying it for free using the current stack:

- **Frontend Hosting (Vercel / Netlify)**: Simply connect your Git repository to Vercel or Netlify. We set the build command to `npm run build` and the output directory is `dist`.
- **Backend Hosting (Render)**: Set up a new Web Service on Render, connect your Git repo, and set the start command to `npm run server`.

When you deploy, don't forget to update your production environment variables (e.g., set `VITE_API_URL` on your frontend provider to point to your live backend URL).

## Disclaimer

We developed this system strictly for research, educational, and portfolio purposes. The predictions and recommendations provided by the AI models do not replace professional medical diagnosis or treatment decisions. Always consult with qualified healthcare professionals for proper medical evaluation and care.
