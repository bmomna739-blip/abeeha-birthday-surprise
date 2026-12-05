# A Little Surprise for Abeeha

A 10-stage birthday website with a friendship-date gate, a 10-question bestie quiz, score out of 10, and a birthday finale with animated balloons and candle flames.

## Run locally
1. Install Node.js 18+.
2. In this folder run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy.

## Personalization
Edit `src/main.jsx`:
- `dateOptions` contains the four friendship-date choices.
- `questions` contains the ten quiz questions. The correct answers are the zero-based `a` values.
- The nikkah date answer is set to **20 April 2026**.
- `nicknames` contains the affectionate Urdu/English forms requested.

Note: The friendship date is a playful client-side gate, not secure authentication. Anyone who inspects the source can see the answer.
