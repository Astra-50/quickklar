import { Footer } from "@/components/Footer";
import { Audiences, PriceContents, Questions, Services, Steps } from "@/components/InfoSections";
import { MobilePriceBar } from "@/components/MobilePriceBar";
import { Navigation } from "@/components/Navigation";
import { Calculator } from "@/components/quote/Calculator";
import { RequestForm } from "@/components/quote/RequestForm";
import { useQuote } from "@/components/quote/useQuote";

const Index = () => {
  const quote = useQuote();

  return (
    <>
      <Navigation />
      <main>
        <section id="rechner" className="bg-brand-navy pb-14 pt-8 text-white lg:pb-20 lg:pt-8">
          <div className="qk-wrap">
            <h1 className="qk-display max-w-5xl text-[2rem] sm:text-5xl">
              Sie sehen den Preis, bevor wir kommen
            </h1>
            <p className="mb-8 mt-3 max-w-4xl text-lg text-white/85">
              Umzug und Entrümpelung in Dortmund und Umgebung. Stellen Sie ein, was mit muss oder weg soll. Der Preis rechnet sofort mit.
            </p>
            <Calculator quote={quote} />
          </div>
        </section>
        <RequestForm quote={quote} />
        <Services />
        <PriceContents />
        <Steps />
        <Audiences />
        <Questions />
      </main>
      <Footer />
      <MobilePriceBar quote={quote} />
    </>
  );
};

export default Index;
