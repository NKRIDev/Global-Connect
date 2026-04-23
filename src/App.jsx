import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landing/LandingPage.jsx";
import DefaultLayout from "./layout/DefaultLayout.jsx";
import LegalNoticePage from "./pages/legal/LegalNoticePage.jsx";
import BrowsePage from "./pages/browse/BrowsePage.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page Route */}
        <Route
          path="/"
          element={
            <DefaultLayout>
              <LandingPage />
            </DefaultLayout>
          }
        />

        {/**Browse page route
        <Route
          path="/recherche"
          element={
            <DefaultLayout>
              <BrowsePage />
            </DefaultLayout>
          }
        />
         */}

        {/**Mention legal Route */}
        <Route
          path="/mentions-legales"
          element={
            <DefaultLayout>
              <LegalNoticePage />
            </DefaultLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
