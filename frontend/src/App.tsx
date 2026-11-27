import { Route, Routes } from "react-router-dom";
import AssetsPage from "./pages/AssetsPage";
import HomePage from "./pages/HomePage";

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/type/:id" element={<AssetsPage />} />
        </Routes>
    );
}
