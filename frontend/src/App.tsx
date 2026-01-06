import { BrowserRouter, Route, Routes } from "react-router-dom";

import PaginaNotFound from "./components/pagina-notfound";
import { ThemeProvider } from "./components/theme-provider";
import { UsuarioProvider } from "./contexts/usuario-context";
import PaginaDashboard from "./pages/dashboard/pagina-dashboard";
import { PaginaPrincipal } from "./pages/home/pagina-principal";
import { Login } from "./pages/login/login";
import PaginaLogin from "./pages/login/pagina-login";
import PaginaSignup from "./pages/login/pagina-signup";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <UsuarioProvider>
          <Routes>
            <Route path="/auth" element={<Login />}>
              <Route path="signup" element={<PaginaSignup />} />
              <Route path="login" element={<PaginaLogin />} />
            </Route>
            <Route path="/" element={<PaginaDashboard />}>
              <Route path="" element={<PaginaPrincipal />} />
              <Route path="/*" element={<PaginaNotFound />} />
            </Route>
          </Routes>
        </UsuarioProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
