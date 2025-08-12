✉️ Email Tone Converter
A web app that rewrites emails in a refined tone using AI. Simply paste your email, choose a style, and watch it transform in real time with a smooth typing animation. Copy the result or send it directly via email — all in one click.

🚀 Features
AI-Powered Rewriting – Automatically improves or changes the tone of your email.

Typing Animation – Output appears as if being typed in real time.

Copy to Clipboard – One-click copy functionality.

Send via Email – Opens your email client pre-filled with the rewritten text.

Responsive Design – Works seamlessly on desktop and mobile.

🛠️ Tech Stack
Frontend:

React

Tailwind CSS

Framer Motion (animations)

Lucide Icons

Backend:

Node.js

Express

API Integration with Groq (or your chosen LLM API)

📦 Installation
Clone the repository

git clone https://github.com/nisha-bugalia/email-tone-convertor-clean.git
cd email-tone-convertor
Setup Backend

cd email-tone-backend
npm install
Create a .env file:

ini
PORT=5000
GROQ_API_KEY=your_api_key_here
Then start the backend:

npm run dev
Setup Frontend

cd ../email-tone-frontend
npm install
npm start
