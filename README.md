
# Click Counter App

A simple React app to increment or decrement a counter using buttons. Built with functional components and React Hooks, it prevents negative values and displays a message when a threshold is reached.

## Features

- Increase and decrease counter buttons
- Real-time updates with React `useState`
- Prevents counter from going below zero
- Custom message when threshold is reached (e.g., “You’ve reached the limit!”)
- Clean, basic styling

## Technologies

- React (functional components, hooks)
- Vite (project setup, dev server)
- CSS

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Code editor (e.g., VS Code)
- Browser (Chrome, Firefox, etc.)

### Installation

```bash
git clone https://github.com/harystyleseze/click-counter-app.git
cd click-counter-app
npm install
```

### Running Locally

```bash
npm run dev
```

Open your browser to the address shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
click-counter-app/
├─ public/
│   └─ index.html
├─ src/
│   ├─ App.jsx
│   ├─ App.css
│   └─ main.jsx
├─ package.json
├─ vite.config.js
└─ README.md
```

- `src/App.jsx`: Main React component (counter logic & UI)
- `src/App.css`: Styles
- `src/main.jsx`: App bootstrap

## How It Works

- State: `count` initialized to `0` via `useState`
- Increase: `setCount(count + 1)`
- Decrease: `setCount(count - 1)` (only if `count > 0`)
- Message: Shown when `count` reaches threshold (e.g., `10`)
- UI: Title, current count, buttons, threshold message

## Edge Cases

- Counter never goes below zero
- Message appears only when threshold is hit exactly

## Future Improvements

- Add Reset button
- User-defined threshold
- Disable Decrease button at zero
- Counter change animation
- Persistent storage (localStorage)
- Unit tests

## Author

**harystyleseze**  
[GitHub Profile](https://github.com/harystyleseze)

## License

MIT