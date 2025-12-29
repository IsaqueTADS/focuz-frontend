import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ThemeProvider } from "./components/theme-provider";
import PaginaPrincipal from "./pages/dashboard/pagina-principal";

function App() {
  return (
    <ThemeProvider >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PaginaPrincipal />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
