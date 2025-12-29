import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import PaginaPrincipal from "./pages/dashboard/pagina-principal";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PaginaPrincipal />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
