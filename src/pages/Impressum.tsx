import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Impressum() {
  const navigate = useNavigate();

  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/")}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Zurück zur Startseite
          </Button>
          
          <h1 className="qk-display text-[1.75rem] sm:text-4xl [hyphens:auto] mb-2">Impressum</h1>
          <p className="text-muted-foreground">Angaben gemäß § 5 DDG</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Anbieter</h2>
              <div className="space-y-2">
                <p className="text-brand-navy">
                  <strong>QuickKlar Easy Move & Clean</strong><br />
                  [Vollständiger Name des Inhabers]<br />
                  [Straße und Hausnummer]<br />
                  [PLZ und Ort]<br />
                  Deutschland
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Kontakt</h2>
              <div className="space-y-2">
                <p className="text-brand-navy">
                  <strong>Telefon:</strong> +49 176 8077 4054<br />
                  <strong>E-Mail:</strong> kontakt@quickklar.de<br />
                  <strong>Website:</strong> quickklar.de
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
              <p className="text-brand-navy">
                Entsorgungsdienstleistungen und Umzugsservice<br />
                Zuständige Kammer: [Falls erforderlich]<br />
                Verliehen in: Deutschland
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Redaktionell verantwortlich</h2>
              <p className="text-brand-navy">
                [Name des Verantwortlichen]<br />
                [Adresse]
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-brand-navy mb-4">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
              <p className="text-brand-navy">
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>

            <div className="bg-brand-fog rounded-lg p-4">
              <h3 className="text-lg font-semibold text-brand-navy mb-2">Hinweis</h3>
              <p className="text-brand-navy text-sm">
                Dieses Impressum ist ein Muster und muss mit den tatsächlichen Geschäftsdaten vervollständigt werden. 
                Bitte konsultieren Sie einen Rechtsanwalt für die finale Version.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}