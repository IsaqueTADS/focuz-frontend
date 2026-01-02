import { BrowserRouter, Route, Routes } from "react-router-dom";

import { ThemeProvider } from "./components/theme-provider";
import { UsuariosProvider } from "./contexts/usuario-context";
import PaginaDashboard from "./pages/dashboard/pagina-dashboard";
import { PaginaPrincipal } from "./pages/home/pagina-principal";
import PaginaLogin from "./pages/login/pagina-login";
import PaginaSignup from "./pages/signup/pagina-signup";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <UsuariosProvider>
          <Routes>
            <Route path="/auth">
              <Route path="login" element={<PaginaLogin />} />
              <Route path="signup" element={<PaginaSignup />} />
            </Route>
            <Route path="/" element={<PaginaDashboard />}>
              <Route path="" element={<PaginaPrincipal />} />
            </Route>
          </Routes>
        </UsuariosProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
