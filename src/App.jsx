import React from "react";
import RecipeCard from "./RecipeCard";
import { recipes } from "./data";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>🍳 Recipe Cards</h1>
        <p>Project 3.8 — Designing component</p>
      </header>

      <main>
        <section className="card-grid">
          {recipes.map((r, i) => (
            <RecipeCard key={i} {...r} />
          ))}
        </section>
      </main>
    </div>
  );
}
