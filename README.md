# **Cookbook App**

A simple and responsive recipe application built with **React.js** and **Vite**. This app allows users to browse recipes, view detailed instructions in modals, and explore a clean, minimal UI for organizing and checking dishes.

## **Features**

* **React + Vite** development environment
* **Responsive UI** with clean styling
* **Recipe Cards** displaying images, ingredients, and steps
* **Modal View** for detailed recipe information
* **Component-Based Architecture** (App, RecipeCard, RecipeModal, etc.)
* **Fast Hot Reloading** using Vite
* **Easy-to-extend structure** for adding more recipes or features

---

## **Prerequisites**

Before running the application, ensure the following are installed:

* **Node.js** (v18 or higher recommended)
* **npm** (comes with Node.js)
* **Git** (optional, for version control)

---

## **Installation**

### 1. Clone the repository

```bash
git clone <repository-url>
cd cookbook
```

### 2. Install dependencies

```bash
npm install
```

---

## **Running the Application**

### **Start the React development server**

```bash
npm run dev
```

This starts the app at:

Frontend: `http://localhost:5173/`

---

## **Project Structure**

```
cookbook/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx              
│   ├── App.css              
│   ├── Recipecard.jsx       
│   ├── RecipeModal.jsx      
│   ├── index.css             
│   ├── main.jsx             
│   └── assets/
│       └── react.svg
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

---

## **Available Scripts**

```bash
npm run dev       # Start development server
npm run build     # Build production bundle
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

---

## **Technologies Used**

* **React.js** — UI library
* **Vite** — Fast bundler & dev server
* **JavaScript ES6+**
* **CSS Modules / Global CSS**

---

## **Usage**

* Browse recipes displayed as cards
* Click a recipe to open a **modal** with detailed ingredients and steps
* Great starting point for adding more features like categories, search, or API integration

---

## **Troubleshooting**

### **Error: “Module not found”**

Run:

```bash
npm install
```

### **App not loading**

Ensure you start the dev server using:

```bash
npm run dev
```

### **Styles not applying**

Check that `App.css` and `index.css` are imported correctly inside components.

---

## **License**

This project is open-source and available for educational or personal use.
