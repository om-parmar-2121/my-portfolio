import { Footer } from "@/components/layout/Footer";
import { Navigation } from "@/components/layout/Navigation";
import { NotFoundContent } from "@/components/layout/NotFoundContent";

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="content"><NotFoundContent /></main>
      <Footer />
    </>
  );
}
