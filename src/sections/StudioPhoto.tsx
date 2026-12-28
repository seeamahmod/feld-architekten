import { Photo } from "../components/Photo";

export const StudioPhoto = () => (
  <section data-section="06" aria-label="The studio at work" className="relative">
    <div data-scale className="relative aspect-[3/2] max-h-[1000px] w-full overflow-hidden bg-ash md:aspect-[1440/760]">
      <Photo name="studio-table" alt="Three architects talking around a table of white and wooden models, with Zürich behind the windows" sizes="100vw" className="min-[1700px]:object-[50%_15%]" />
    </div>
    <div className="wrap absolute inset-x-0 bottom-5 lg:bottom-20">
      <p className="t-mono w-fit rounded-feld bg-white px-3.5 py-2.5">Thursday model review · Studio Kreis 4</p>
    </div>
  </section>
);
