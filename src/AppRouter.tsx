import { BrowserRouter, Route, Routes } from "react-router";
import App from "./App";
import { Tracker } from "./components/Tracker";
import { Browse } from "./components/Browse";


export function AppRouter()
{
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/tracker" element={<Tracker />} />
                <Route path="/browse" element={<Browse />} />
            </Routes>
        </BrowserRouter>
    )
}