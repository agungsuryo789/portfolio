import { Outlet } from "react-router-dom";

import Navbar from "./Components/Navbar";
import { ThemeProvider } from "./Components/utils/ThemeContext";
import Footer from "./Pages/Footer";

const App = () => (
  <ThemeProvider>
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-800 dark:bg-stone-950 dark:text-stone-300">
      <Navbar />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  </ThemeProvider>
);

export default App;
