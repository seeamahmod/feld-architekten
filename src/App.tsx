import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { ArticlePage } from "./pages/Article";
import { CareersPage } from "./pages/Careers";
import { ContactPage } from "./pages/Contact";
import { FaqPage } from "./pages/Faq";
import { Home } from "./pages/Home";
import { JournalPage } from "./pages/Journal";
import { LegalPage } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { PermitGuidePage } from "./pages/PermitGuide";
import { PressPage } from "./pages/Press";
import { ProcessPage } from "./pages/Process";
import { ProjectPage } from "./pages/Project";
import { ProjectsPage } from "./pages/Projects";
import { ServicePage } from "./pages/Service";
import { ServicesPage } from "./pages/Services";
import { SiteVisitPage } from "./pages/SiteVisit";
import { StartPage } from "./pages/Start";
import { StudioPage } from "./pages/Studio";
import { TeamPage } from "./pages/Team";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="projects" element={<ProjectsPage />} />
      <Route path="projects/:slug" element={<ProjectPage />} />
      <Route path="studio" element={<StudioPage />} />
      <Route path="team" element={<TeamPage />} />
      <Route path="services" element={<ServicesPage />} />
      <Route path="services/:slug" element={<ServicePage />} />
      <Route path="process" element={<ProcessPage />} />
      <Route path="journal" element={<JournalPage />} />
      <Route path="journal/:slug" element={<ArticlePage />} />
      <Route path="permit-guide" element={<PermitGuidePage />} />
      <Route path="press" element={<PressPage />} />
      <Route path="careers" element={<CareersPage />} />
      <Route path="faq" element={<FaqPage />} />
      <Route path="start" element={<StartPage />} />
      <Route path="site-visit" element={<SiteVisitPage />} />
      <Route path="contact" element={<ContactPage />} />
      {legalPages.map((p) => (
        <Route key={p.path} path={p.path} element={<LegalPage page={p} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
