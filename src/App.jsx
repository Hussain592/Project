import React, { useState, useEffect } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import RouteSetup from "./Routes/RoutSetupe";

function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <GoogleOAuthProvider clientId="YOUR_GOOGLE_CLIENT_ID_HERE">
      <div className="transition-colors duration-500 bg-white dark:bg-black text-gray-900 dark:text-white min-h-screen">
        <RouteSetup darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;
