import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ThemeProvider } from "./components/theme-provider";
import PaginaPrincipal from "./pages/dashboard/pagina-principal";
import PaginaLogin from "./pages/login/pagina-login";
import PaginaSignup from "./pages/signup/pagina-signup";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/auth">
            <Route path="login" element={<PaginaLogin />} />
            <Route path="signup" element={<PaginaSignup />} />
          </Route>
          <Route path="/" element={<PaginaPrincipal />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
