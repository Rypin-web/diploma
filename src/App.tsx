import Layout from "@/components/Layout/Layout.tsx";
import {Route, Routes} from "react-router-dom";
import LandingPage from "@/pages/LandingPage.tsx";
import CaseDetailPage from "@/pages/CaseDetailPage.tsx";
import {NotFoundPage} from "@/pages/NotFound.tsx";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path='/' element={<LandingPage />} />
        <Route path='/case' element={<CaseDetailPage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}