import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DefaultLayouts from "./layouts/DefaultLayouts";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import LoadingScreen from "./components/loading/LoadingScreen";

// La pagina del progetto si scarica solo quando serve
const ProjectPage = lazy(() => import("./pages/ProjectPage"));

function PageLoading() {
  return (
    <>
      <div aria-hidden="true" className="hidden h-24 lg:block" />
      <div className="relative mx-auto flex min-h-[60vh] max-w-[1200px] items-center justify-center overflow-hidden rounded-2xl px-5 py-16 md:px-8">
        <LoadingScreen />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultLayouts />}>
          <Route path="/" element={<Home />} />
          <Route
            path="/progetti/:id"
            element={
              <Suspense fallback={<PageLoading />}>
                <ProjectPage />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
