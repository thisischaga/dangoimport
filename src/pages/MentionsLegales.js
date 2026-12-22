import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaArrowUp } from "react-icons/fa";

const SECTIONS = [
  {
    id: "editeur",
    title: "1. Éditeur des plateformes",
    content: `Les présentes mentions légales concernent les services numériques exploités sous l'enseigne DANGO HUB, dont le nom commercial est Dango Import.

• Dénomination de l'entreprise : DANGO HUB
• Nom commercial : Dango Import
• Forme juridique : Établissement individuel
• Responsable de publication : Ayatoulaye DANGO NADEY
• RCCM : RB/ABC/26 A 140935
• IFU : 0202350716611
• Adresse : Îlot CSB, Parcelle CSB, Maison Sahidou DANGO NADEY, Atlantique, Abomey-Calavi, Godomey, Agonkanmey, Bénin.
• E-mail général : dangohub02@gmail.com

DANGO HUB exerce ses activités dans le domaine du commerce numérique et du développement de solutions digitales visant à faciliter les échanges commerciaux.`
  },
  {
    id: "services",
    title: "2. Présentation des services et plateformes",
    content: `DANGO HUB développe et exploite des services numériques destinés à faciliter le commerce et l'accès aux opportunités commerciales, notamment au Bénin et dans la sous-région ouest-africaine. Cet environnement numérique comprend notamment les plateformes suivantes :

a) Site institutionnel
Adresse : https://site.dangoimport.com
Le site institutionnel présente DANGO HUB, ses activités, ses services, ses actualités et ses informations générales.

b) Dango Import – Plateforme de commerce électronique
Adresse : https://www.dangoimport.com
Dango Import est une plateforme de commerce électronique permettant aux clients de consulter et de commander des produits proposés à la vente par DANGO HUB. La plateforme facilite notamment l'accès à des produits provenant de fournisseurs internationaux, en particulier de Chine.

Dans le cadre des ventes réalisées sur Dango Import :
• DANGO HUB intervient en qualité de vendeur contractuel auprès du client ;
• Les fournisseurs internationaux interviennent en qualité de fournisseurs de DANGO HUB ;
• Le client passe commande et effectue son paiement sur la plateforme ;
• DANGO HUB organise l'approvisionnement des produits et coordonne leur acheminement jusqu'à la destination convenue, avec l'appui de partenaires logistiques.

Les conditions applicables aux commandes, aux paiements, aux livraisons et aux réclamations sont précisées dans les Conditions Générales de Vente et les politiques accessibles sur la plateforme.

c) Espace Business
Adresse : https://business.dangoimport.com
L'adresse business.dangoimport.com peut être associée à des fonctionnalités professionnelles ou à des services numériques développés dans le cadre de l'évolution de l'écosystème DANGO HUB.
Cet espace ne constitue pas, dans le cadre du modèle commercial actuel de Dango Import, une place de marché multivendeur. Les ventes réalisées sur dangoimport.com sont effectuées par DANGO HUB en son propre nom.
Les éventuelles fonctionnalités professionnelles accessibles depuis cet espace sont soumises à leurs conditions particulières d'utilisation, lorsqu'elles sont proposées.`
  },
  {
    id: "hebergement",
    title: "3. Hébergement et infrastructure technique",
    content: `Les services numériques de DANGO HUB s'appuient notamment sur les prestataires techniques suivants :

• Vercel Inc. — 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.
• Hostinger International Ltd. — 61 Lordou Vironos Street, 6023 Larnaca, Chypre.
• MongoDB, Inc. — 1633 Broadway, 38th Floor, New York, NY 10019, États-Unis.

Ces prestataires interviennent dans l'hébergement, l'infrastructure technique, la sauvegarde ou la gestion des données, selon les services et environnements concernés.`
  },
  {
    id: "propriete",
    title: "4. Propriété intellectuelle",
    content: `L'ensemble des éléments composant les plateformes de DANGO HUB, notamment les marques, dénominations commerciales, logos, textes, éléments graphiques, interfaces, structures, fonctionnalités, contenus éditoriaux et éléments visuels, est protégé par les dispositions applicables en matière de propriété intellectuelle.
Ces éléments demeurent la propriété de DANGO HUB ou de leurs titulaires respectifs lorsqu'ils sont utilisés sous licence ou avec autorisation.
Toute reproduction, représentation, adaptation, modification, distribution ou exploitation, totale ou partielle, sans autorisation préalable du titulaire des droits, est interdite, sauf exceptions prévues par la législation applicable.
Les contenus, marques, photographies, descriptions et autres éléments appartenant à des fournisseurs, partenaires ou autres titulaires de droits restent leur propriété respective.`
  },
  {
    id: "donnees",
    title: "5. Protection des données personnelles",
    content: `DANGO HUB accorde une importance particulière à la protection des données personnelles des utilisateurs de ses plateformes.
Les données collectées dans le cadre de l'utilisation des services peuvent notamment être utilisées pour :
• La création et la gestion des comptes utilisateurs ;
• Le traitement et le suivi des commandes ;
• La gestion des paiements et des opérations commerciales ;
• L'organisation des livraisons ;
• La communication avec les utilisateurs ;
• L'amélioration des services et de l'expérience utilisateur ;
• La prévention des fraudes et la sécurisation des plateformes ;
• Le respect des obligations légales et réglementaires applicables.

Les modalités détaillées de collecte, de traitement, de conservation et de protection des données personnelles, ainsi que les droits des utilisateurs, sont précisées dans la Politique de confidentialité et de protection des données personnelles accessible depuis les plateformes concernées.
Pour toute question relative à la protection des données personnelles ou pour exercer leurs droits, les utilisateurs peuvent contacter DANGO HUB à l'adresse suivante :
• E-mail : dangohub02@gmail.com`
  },
  {
    id: "responsabilite",
    title: "6. Responsabilité et disponibilité des plateformes",
    content: `DANGO HUB met en œuvre les moyens raisonnables nécessaires au fonctionnement et à l'accessibilité de ses plateformes.
Toutefois, l'accès aux services peut être temporairement interrompu ou limité, notamment en raison :
• D'opérations de maintenance ;
• De mises à jour techniques ;
• De difficultés liées aux infrastructures ou aux prestataires techniques ;
• De problèmes de connexion ou de réseau ;
• De circonstances indépendantes de la volonté de DANGO HUB.

DANGO HUB ne garantit pas une disponibilité permanente et ininterrompue de ses services.
Les utilisateurs sont tenus d'utiliser les plateformes conformément à leur destination, aux conditions applicables et à la législation en vigueur.
Les dispositions du présent article ne limitent pas les obligations légales de DANGO HUB à l'égard des utilisateurs et des consommateurs.`
  },
  {
    id: "liens",
    title: "7. Liens vers des sites tiers",
    content: `Les plateformes de DANGO HUB peuvent contenir des liens vers des sites, services ou plateformes exploités par des tiers.
DANGO HUB n'exerce pas de contrôle permanent sur ces ressources externes et ne saurait être tenu responsable de leur contenu, de leurs pratiques ou de leur disponibilité, sous réserve des obligations légales qui lui incombent.
L'accès à ces ressources relève de la responsabilité de l'utilisateur, qui est invité à consulter les conditions d'utilisation et les politiques de confidentialité propres aux services concernés.`
  },
  {
    id: "droit",
    title: "8. Droit applicable et juridiction compétente",
    content: `Les présentes mentions légales sont régies par le droit béninois, sous réserve des dispositions impératives applicables dans les pays où les services de DANGO HUB sont proposés.
Tout différend relatif à leur interprétation ou à leur application sera traité conformément aux règles de compétence juridictionnelle prévues par la législation applicable.`
  },
  {
    id: "contact",
    title: "9. Contact",
    content: `Pour toute question relative à l'entreprise, à ses plateformes ou à ses services, les utilisateurs peuvent contacter DANGO HUB :
• E-mail : dangohub02@gmail.com
• Site institutionnel : https://site.dangoimport.com
• Plateforme de commerce électronique : https://www.dangoimport.com

DANGO HUB — Dango Import
La Chine à portée de clic.`
  }
];

export default function MentionsLegales() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="bg-white min-h-screen font-sans">
      <Header />

      <article className="max-w-3xl mx-auto px-6 py-16 space-y-10">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
            MENTIONS LÉGALES — DANGO HUB / DANGO IMPORT
          </h1>
          <div className="bg-[#fffbeb] border-l-4 border-[#ffdc2b] p-6 rounded-r-2xl space-y-2">
            <p className="text-sm text-[#2d3748] leading-relaxed font-medium">
              <strong>Mentions légales de DANGO HUB (Dango Import)</strong> – Informations légales, hébergement, propriété intellectuelle, protection des données et contacts.
            </p>
            <p className="text-gray-500 text-sm">
              Dernière mise à jour : <span className="text-[#d97706] font-bold">décembre 2026</span>
            </p>
          </div>
        </div>

        <div className="prose-container space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-32">
              <h2 className="text-2xl font-black text-gray-900 mb-5">{s.title}</h2>
              <div className="space-y-3">
                {s.content.split("\n").map((line, i) => {
                  const trimmed = line.trim();
                  if (!trimmed) return null;
                  if (trimmed.startsWith("•")) {
                    return (
                      <p key={i} className="flex items-start gap-3 text-gray-700 text-base leading-relaxed pl-4">
                        <span className="text-[#e6c600] mt-0.5 shrink-0 text-lg">•</span>
                        <span>{trimmed.slice(1).trim()}</span>
                      </p>
                    );
                  }
                  if (/^[a-z]\)\s/i.test(trimmed)) {
                    return (
                      <h3 key={i} className="text-lg font-bold text-gray-900 pt-2">
                        {trimmed}
                      </h3>
                    );
                  }
                  return (
                    <p key={i} className="text-gray-700 text-base leading-relaxed">
                      {trimmed}
                    </p>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </article>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Haut de page"
          className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gray-900 text-white rounded-full shadow-xl flex items-center justify-center hover:bg-[#ffdc2b] hover:text-gray-900 transition-colors"
        >
          <FaArrowUp size={14} />
        </button>
      )}

      <Footer />
    </div>
  );
}
