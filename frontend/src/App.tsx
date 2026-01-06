import "./services/interceptors";

import { BrowserRouter } from "react-router-dom";

import { ThemeProvider } from "./components/theme-provider";
import { UsuarioProvider } from "./contexts/usuario-context";
import { AppRoutes } from "./routes";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <UsuarioProvider>
          <AppRoutes />
        </UsuarioProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
