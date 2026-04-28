# Recipe App

A React app that lets you search for recipes and view detailed information including ingredients and step-by-step instructions, powered by the [Spoonacular API](https://spoonacular.com/food-api).

## Tech Stack

- **React 18** — UI
- **Vite** — dev server and bundler
- **Spoonacular API** — recipe data

## Getting Started

### Prerequisites

- Node.js (v18+)
- A free [Spoonacular API key](https://spoonacular.com/food-api/console#Dashboard)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```
VITE_API_KEY=your_spoonacular_api_key_here
```

### Running the Dev Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── App.jsx                  # Root component — holds foodId and foodData state
├── App.css
├── main.jsx
└── components/
    ├── Nav.jsx              # Top navigation bar
    ├── Search.jsx           # Search bar — fetches recipe list from Spoonacular
    ├── Container.jsx        # Outer layout wrapper
    ├── InnerContainer.jsx   # Inner layout wrapper (used for two-column layout)
    ├── FoodList.jsx         # Renders the list of search results
    ├── FoodItem.jsx         # Single search result card — clicking sets foodId
    ├── FoodDetails.jsx      # Fetches and displays full recipe details for selected foodId
    ├── ItemList.jsx         # Renders the list of ingredients
    └── Item.jsx             # Single ingredient card (image, name, amount)
```

## Features

- Search recipes by keyword
- Click a result to load full recipe details
- View ingredients with images and amounts
- View step-by-step cooking instructions
- Shows prep time, servings, price per serving, and dietary tags (vegetarian, vegan)