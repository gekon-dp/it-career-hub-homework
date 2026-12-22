import { LanguageProvider } from "./components/provider";
import { TextComponent } from "./components/textComponent";
import { LanguageSwitcher } from "./components/languageSwitcher";
import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <div className="app-container">
        <TextComponent />
        <LanguageSwitcher />
      </div>
    </LanguageProvider>
  );
}

export default App;
