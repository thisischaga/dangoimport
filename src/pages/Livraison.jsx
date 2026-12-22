import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaArrowUp } from "react-icons/fa";

const SECTIONS = [
  {
    id: "objet",
    title: "1. Objet et champ d’application",
    content: `La présente politique définit les modalités de préparation, d'expédition, d'acheminement et de réception des commandes effectuées sur la plateforme Dango Import.
Elle s'applique aux commandes destinées aux clients situés au Bénin et au Togo, dans les zones couvertes par le dispositif logistique de DANGO HUB.
DANGO HUB assure la relation commerciale avec le client. En sa qualité de vendeur contractuel, il organise l'approvisionnement des produits auprès de ses fournisseurs et coordonne leur acheminement jusqu'à la destination convenue, avec l'appui de partenaires logistiques.`
  },
  {
    id: "zones",
    title: "2. Zones de livraison",
    content: `Dango Import propose la livraison au Bénin et au Togo, sous réserve de la couverture effective de l'adresse communiquée par le client.
La disponibilité de la livraison dépend notamment :
• De la destination indiquée ;
• De la couverture géographique du partenaire logistique ;
• Des contraintes opérationnelles liées à l'acheminement.

Le client doit fournir une adresse exacte et suffisamment détaillée pour permettre la bonne exécution de la livraison. DANGO HUB peut contacter le client lorsque des informations complémentaires sont nécessaires pour identifier le lieu de réception.`
  },
  {
    id: "frais",
    title: "3. Frais de livraison",
    content: `Les frais de livraison sont calculés et affichés séparément du prix du produit avant la validation définitive de la commande.
Leur montant peut notamment dépendre :
• Du mode de transport retenu ;
• Du poids réel ou volumétrique du colis, selon les règles applicables au transport aérien ;
• Du volume du colis, notamment pour le transport maritime ;
• Des frais de transport ;
• Des formalités douanières et autres frais logistiques éventuellement intégrés à l'offre du partenaire ;
• De tout autre paramètre nécessaire à l'acheminement.

Le montant affiché au moment de la commande constitue le montant communiqué au client pour la livraison, selon les prestations et conditions présentées avant son engagement.
Les droits, taxes ou frais éventuels qui ne seraient pas compris dans le tarif affiché doivent être portés à la connaissance du client avant la validation de la commande, dans la mesure où ils sont connus et applicables.
Aucun frais supplémentaire ne peut être exigé du client sans fondement contractuel ou légal.`
  },
  {
    id: "preparation",
    title: "4. Préparation et approvisionnement des commandes",
    content: `Après confirmation du paiement du client, DANGO HUB procède au traitement de la commande et engage les démarches nécessaires à l'approvisionnement du produit auprès de son fournisseur.
La phase d'approvisionnement est effectivement engagée lorsque DANGO HUB a procédé au paiement du fournisseur. Le fournisseur prépare alors le produit en vue de son expédition.
Le délai de préparation peut varier selon :
• La disponibilité du produit ;
• Les délais de traitement du fournisseur ;
• Les caractéristiques du produit ;
• Les contraintes opérationnelles liées à l'approvisionnement.

DANGO HUB assure le suivi de cette étape et coordonne la suite des opérations logistiques.`
  },
  {
    id: "acheminement",
    title: "5. Acheminement et transport",
    content: `Après la préparation du produit, celui-ci est pris en charge par le partenaire logistique chargé de son acheminement.
Selon les caractéristiques du produit, la destination et les options proposées lors de la commande, le transport peut notamment être effectué par voie aérienne ou maritime.
Le partenaire logistique assure les opérations relevant de sa mission, notamment le transport et, le cas échéant, les formalités douanières prévues dans son offre de service.
Les conditions d'acheminement peuvent varier en fonction du mode de transport, des opérations de transit, des formalités administratives et douanières ainsi que des contraintes logistiques.
DANGO HUB demeure l'interlocuteur commercial du client pour toute question ou réclamation relative à l'acheminement de sa commande.`
  },
  {
    id: "delais",
    title: "6. Délais de livraison",
    content: `Les délais communiqués sur Dango Import sont des estimations. Ils varient notamment selon le mode de transport choisi et les conditions d'approvisionnement et d'acheminement.
À titre indicatif, les délais habituels d'acheminement sont les suivants :
• Transport aérien : environ 21 à 30 jours ;
• Transport maritime : environ 3 mois.

Ces estimations sont calculées à partir de la prise en charge effective du colis par le partenaire logistique pour son acheminement. Elles ne comprennent donc pas nécessairement le délai préalable de traitement de la commande et de préparation du produit par le fournisseur. Le délai total entre la validation de la commande et sa réception peut ainsi être supérieur aux estimations ci-dessus.
Les délais peuvent varier en fonction :
• Du délai de préparation du fournisseur ;
• Des opérations de transit ;
• Des formalités administratives et douanières ;
• Des conditions de transport ;
• Des contraintes logistiques indépendantes de DANGO HUB.

DANGO HUB s'efforce de suivre l'évolution des commandes et d'informer le client lorsqu'un retard significatif est porté à sa connaissance.
Les estimations ou délais spécifiques affichés au moment de la commande constituent les informations communiquées pour celle-ci, sous réserve des circonstances exceptionnelles et des dispositions légales applicables.`
  },
  {
    id: "suivi",
    title: "7. Suivi des commandes",
    content: `DANGO HUB met à disposition du client les informations de suivi disponibles concernant l'évolution de sa commande.
Selon les informations transmises par les fournisseurs et les partenaires logistiques, le suivi peut notamment porter sur :
• La confirmation de la commande ;
• Le paiement du fournisseur et le lancement de l'approvisionnement ;
• La préparation du produit ;
• La prise en charge logistique ;
• L'acheminement ;
• L'arrivée dans le pays de destination ;
• La mise en livraison ;
• La livraison finale.

Le niveau de détail et la fréquence de mise à jour du suivi dépendent des informations effectivement communiquées par les intervenants logistiques.
Le client peut contacter le service client de DANGO HUB pour obtenir des précisions sur l'état de sa commande.`
  },
  {
    id: "reception",
    title: "8. Réception de la commande",
    content: `Le client doit prendre les dispositions nécessaires pour être disponible à l'adresse communiquée ou désigner une personne habilitée à réceptionner le colis.
Au moment de la réception, il est recommandé au client de vérifier :
• La correspondance entre le colis reçu et sa commande ;
• L'état extérieur de l'emballage ;
• La présence de signes visibles de détérioration ;
• Toute anomalie apparente.

En cas de colis endommagé, incomplet ou présentant une anomalie visible, le client est invité à le signaler immédiatement au livreur lorsque cela est possible et à conserver les éléments justificatifs, notamment des photographies.
La signature d'un document de réception ou la confirmation électronique de livraison constitue un élément de preuve de la remise du colis. Elle ne prive toutefois pas le client de la possibilité de signaler ultérieurement un défaut non apparent ou une non-conformité, conformément aux CGV et aux dispositions légales applicables.`
  },
  {
    id: "absence",
    title: "9. Absence du client ou difficulté de livraison",
    content: `Lorsque le client est absent ou que la livraison ne peut être effectuée en raison d'une adresse incorrecte, incomplète ou inaccessible, DANGO HUB ou son partenaire logistique peut contacter le client afin de convenir d'une nouvelle modalité de remise.
Les éventuels frais supplémentaires liés à une nouvelle tentative de livraison ou à une modification de destination ne peuvent être imputés au client que s'ils sont justifiés, portés à sa connaissance avant leur application et conformes aux CGV ainsi qu'aux dispositions légales applicables.
DANGO HUB ne peut être tenu responsable d'une impossibilité de livraison imputable à des informations erronées fournies par le client, sous réserve de ses propres obligations de diligence et d'information.`
  },
  {
    id: "incidents",
    title: "10. Retard, perte ou détérioration du colis",
    content: `En cas de retard important, de perte présumée ou de détérioration du colis pendant l'acheminement, le client peut contacter le service client de DANGO HUB.
DANGO HUB effectue les vérifications nécessaires auprès du partenaire logistique et, lorsque cela est pertinent, du fournisseur.
En sa qualité de vendeur contractuel, DANGO HUB demeure l'interlocuteur commercial du client et traite les réclamations conformément aux CGV et aux garanties légales applicables.
Le client n'a pas à supporter seul les démarches internes engagées par DANGO HUB auprès de ses fournisseurs ou partenaires logistiques.`
  },
  {
    id: "modification-adresse",
    title: "11. Modification de l'adresse de livraison",
    content: `Toute demande de modification de l'adresse doit être communiquée au service client dans les meilleurs délais.
La possibilité de modification dépend de l'état d'avancement de la commande. Une modification peut être acceptée avant l'expédition ou la remise du colis au partenaire logistique, sous réserve de sa faisabilité.
Après expédition, une modification peut entraîner des contraintes opérationnelles ou des frais supplémentaires. Le client en est informé avant toute validation de la modification.`
  },
  {
    id: "non-recue",
    title: "12. Commande non reçue",
    content: `Si le client indique ne pas avoir reçu sa commande alors que le suivi mentionne une livraison effectuée, DANGO HUB procède aux vérifications nécessaires auprès du partenaire logistique.
Le client est invité à communiquer son numéro de commande et toute information utile à l'identification de la situation.
La seule mention « livré » dans un système de suivi ne suffit pas nécessairement à écarter une réclamation lorsque la remise effective du colis est contestée.
DANGO HUB examine la situation au regard des éléments disponibles et des dispositions applicables.`
  },
  {
    id: "contact",
    title: "13. Contact et réclamations",
    content: `Pour toute question ou réclamation concernant une livraison, le client peut contacter DANGO HUB :
• E-mail : dangohub02@gmail.com
• Téléphone / WhatsApp : 01 58 26 63 42
• Plateforme : https://www.dangoimport.com

Il est recommandé de communiquer le numéro de commande, l'adresse de livraison et une description précise du problème rencontré.`
  },
  {
    id: "modification",
    title: "14. Modification de la politique",
    content: `DANGO HUB peut modifier la présente politique afin de tenir compte de l'évolution de ses services, de son organisation logistique ou de la réglementation applicable.
La version applicable est celle publiée sur Dango Import au moment de la commande, sous réserve des dispositions légales impératives.`
  },
  {
    id: "droit",
    title: "15. Droit applicable et dispositions finales",
    content: `La présente politique complète les Conditions Générales d'Utilisation et les Conditions Générales de Vente de Dango Import.
Elle est interprétée conformément au droit applicable aux activités de DANGO HUB, notamment au droit béninois, sous réserve des règles impératives de protection des consommateurs applicables au Bénin et au Togo.
En cas de contradiction entre la présente politique et les Conditions Générales de Vente, les dispositions des CGV prévalent, sous réserve des dispositions légales impératives applicables.`
  }
];

export default function Livraison() {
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
            POLITIQUE DE LIVRAISON — DANGO IMPORT / DANGO HUB
          </h1>
          <div className="bg-[#fffbeb] border-l-4 border-[#ffdc2b] p-6 rounded-r-2xl space-y-2">
            <p className="text-sm text-[#2d3748] leading-relaxed font-medium">
              <strong>Politique de livraison de Dango Import (DANGO HUB)</strong> – Zones couvertes, frais, délais d’acheminement, suivi et réception des commandes.
            </p>
            <p className="text-gray-500 text-sm">
              Dernière mise à jour : <span className="text-[#d97706] font-bold">novembre 2026</span>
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
