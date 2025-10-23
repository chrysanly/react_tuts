import { Routes, Route, BrowserRouter } from "react-router-dom";
import Context from "./pages/Context";
import Nav from "./Nav";
import CustomHook from "./pages/CustomHook";
import CustomHookLocalStorage from "./pages/CustomHookLocalStorage";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Nav />
        <Routes>
          <Route path="/context" element={<Context />} />
          <Route path="/custom-hook" element={<CustomHook />} />
          <Route
            path="/custom-hook-local-storage"
            element={<CustomHookLocalStorage />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
