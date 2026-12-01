import { Navigate, Route, Routes, useParams } from "react-router-dom";
import { Shell } from "./components/Shell";
import { legacyRedirects } from "./config";
import { Home } from "./pages/Home";
import { Legal } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { Work } from "./pages/Work";
import { WorkDetail } from "./pages/WorkDetail";

function LegacyStudyRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/case-studies/${slug ?? ""}`} replace />;
}

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/case-studies" element={<Work />} />
        <Route path="/case-studies/:slug" element={<WorkDetail />} />
        <Route path="/work" element={<Navigate to="/case-studies" replace />} />
        <Route path="/work/:slug" element={<LegacyStudyRedirect />} />
        <Route path="/legal/:page" element={<Legal />} />
        {legacyRedirects.map((route) => (
          <Route key={route.from} path={route.from} element={<Navigate to={route.to} replace />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Shell>
  );
}
