import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path="*" element={<Home />} />
    </Route>
  </Routes>
);
