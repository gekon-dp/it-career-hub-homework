import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { HomePage } from "./pages/homaPage";
import { ArticlesListPage } from "./pages/articlesListPage";
import { ArticlePage } from "./pages/articlePage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="wrapper">
        <header className="header">
          <nav className="nav">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "navLink active" : "navLink"
              }>
              Главная
            </NavLink>
            <NavLink
              to="/articles"
              className={({ isActive }) =>
                isActive ? "navLink active" : "navLink"
              }>
              Статьи
            </NavLink>
          </nav>
        </header>

        <main className="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/articles" element={<ArticlesListPage />} />
            <Route path="/articles/:id" element={<ArticlePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
