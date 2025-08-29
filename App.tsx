
import React from 'react';
import { WordCounter } from './components/WordCounter';
import { ThemeToggle } from './components/ThemeToggle';
import { useTheme } from './hooks/useTheme';

const App: React.FC = () => {
  const [theme, toggleTheme] = useTheme();

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Лічильник Слів
          </h1>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </header>
        <WordCounter />
      </div>
       <footer className="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
        <p>Створено з ❤️ для ефективної роботи з текстом.</p>
      </footer>
    </main>
  );
};

export default App;
