import { Contact } from "../sections/Contact";
import { Faq } from "../sections/Faq";
import { Hero } from "../sections/Hero";
import { Journal } from "../sections/Journal";
import { Partners } from "../sections/Partners";
import { Process } from "../sections/Process";
import { Projects } from "../sections/Projects";
import { Recognition } from "../sections/Recognition";
import { Services } from "../sections/Services";
import { Studio } from "../sections/Studio";
import { StudioPhoto } from "../sections/StudioPhoto";

export const Home = () => (
  <>
    <Hero />
    <Studio />
    <Projects />
    <Services />
    <Process />
    <StudioPhoto />
    <Partners />
    <Recognition />
    <Journal />
    <Faq />
    <Contact />
  </>
);
