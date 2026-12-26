import { CellarWipe } from "@/components/CellarWipe";
import { Stage } from "@/components/flow/Stage";
import { Footer } from "@/components/Footer";
import { Audiences, PriceContents, Questions, Services } from "@/components/InfoSections";
import { Navigation } from "@/components/Navigation";
import { useQuote } from "@/components/quote/useQuote";
import { RouteSteps } from "@/components/RouteSteps";

const Index = () => {
  const quote = useQuote();

  return (
    <>
      <Navigation />
      <main>
        <Stage quote={quote} />
        <RouteSteps />
        <CellarWipe />
        <Services />
        <PriceContents />
        <Audiences />
        <Questions />
      </main>
      <Footer />
    </>
  );
};

export default Index;
