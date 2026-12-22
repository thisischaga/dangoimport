import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaArrowUp } from "react-icons/fa";

const SECTIONS = [
  {
    id: "objet",
    title: "1. Objet et champ d’application",
    content: `La présente politique définit les modalités de paiement des commandes passées sur la plateforme Dango Import, ainsi que les conditions et procédures applicables aux demandes d'annulation.
Elle complète les Conditions Générales de Vente (CGV) et s'applique aux clients effectuant des achats sur Dango Import au Bénin et au Togo.
DANGO HUB agit en qualité de vendeur contractuel auprès du client. Les fournisseurs auprès desquels les produits sont approvisionnés interviennent dans le cadre de la relation commerciale entre DANGO HUB et ses fournisseurs.
En cas de contradiction, les dispositions légales impératives applicables au consommateur prévalent.`
  },
  {
    id: "moyens",
    title: "2. Moyens de paiement acceptés",
    content: `Dango Import propose plusieurs moyens de paiement électroniques, notamment :
• Le paiement par Mobile Money ;
• Le paiement par carte bancaire.

Les moyens effectivement disponibles sont ceux présentés au moment de la validation de la commande sur la plateforme.
DANGO HUB se réserve la possibilité d'ajouter, de suspendre ou de modifier certains moyens de paiement pour des raisons techniques, opérationnelles ou de sécurité.`
  },
  {
    id: "devise",
    title: "3. Devise et montant à régler",
    content: `Les transactions sont présentées en francs CFA (FCFA).
Avant de confirmer sa commande, le client peut consulter le récapitulatif des sommes à payer, comprenant notamment :
• Le prix du ou des produits ;
• Les frais de livraison et de transport affichés ;
• Le montant total à régler.

Le client doit vérifier ces informations avant de procéder au paiement.
Aucun montant supplémentaire ne peut être exigé après validation de la commande sans fondement contractuel ou légal et sans information préalable appropriée du client.`
  },
  {
    id: "validation",
    title: "4. Validation du paiement et confirmation de commande",
    content: `Le paiement est effectué à travers les moyens proposés sur la plateforme et les prestataires de paiement concernés.
Une commande est considérée comme payée lorsque la transaction a été confirmée par le prestataire de paiement et que DANGO HUB dispose d'une confirmation exploitable.
La simple validation d'une opération sur le téléphone du client, l'affichage d'un message de traitement ou la transmission d'une capture d'écran ne constitue pas, à elle seule, une preuve définitive de paiement.
Après confirmation du paiement, le client reçoit une confirmation de commande par le canal de communication prévu sur la plateforme.
DANGO HUB peut différer le traitement d'une commande lorsque le paiement est encore en attente de confirmation ou lorsqu'une vérification raisonnable est nécessaire pour prévenir une erreur ou une fraude.`
  },
  {
    id: "anomalie",
    title: "5. Échec, retard ou anomalie de paiement",
    content: `Lorsqu'un paiement échoue, reste en attente ou n'est pas confirmé, la commande peut demeurer en attente jusqu'à la résolution de l'incident.
Si le compte du client a été débité alors que la commande n'a pas été confirmée, le client est invité à contacter le service client en communiquant :
• Son numéro de commande, s'il est disponible ;
• La date et l'heure approximative de la transaction ;
• Le montant concerné ;
• La référence de transaction fournie par le prestataire ;
• Le numéro de téléphone ou l'adresse e-mail associé à la commande.

DANGO HUB procède aux vérifications nécessaires auprès du prestataire de paiement et informe le client de la suite donnée.
En cas de double débit confirmé pour une même commande, DANGO HUB engage les démarches nécessaires à la régularisation de la somme indûment perçue.
Le client ne doit jamais communiquer son code PIN, son mot de passe bancaire, son code OTP ou les informations confidentielles complètes de sa carte bancaire au personnel de DANGO HUB.`
  },
  {
    id: "securite",
    title: "6. Sécurité des paiements",
    content: `Les paiements sont traités au moyen des dispositifs et prestataires de paiement proposés sur la plateforme.
Le client doit s'assurer qu'il utilise les interfaces officielles de paiement accessibles depuis Dango Import.
Aucun paiement ne doit être effectué sur un compte personnel d'un employé, d'un agent commercial ou d'un représentant de DANGO HUB, sauf si ce moyen est expressément identifié comme un canal officiel par DANGO HUB.
DANGO HUB ne demandera jamais au client de communiquer son code PIN ou son code de validation confidentiel pour finaliser une transaction.`
  },
  {
    id: "annulation-client",
    title: "7. Demande d'annulation par le client",
    content: `Le client qui souhaite annuler une commande doit contacter le service client de DANGO HUB en indiquant son numéro de commande et, si possible, le motif de sa demande.
La demande est examinée en fonction de l'état d'exécution de la commande, notamment de l'avancement de l'approvisionnement et de l'expédition.
Les conditions ci-dessous s'appliquent sans préjudice des droits légaux du consommateur, notamment du droit de rétractation lorsqu'il est applicable.

7.1. Avant le paiement du fournisseur
Une commande est considérée comme étant en attente d'approvisionnement tant que DANGO HUB n'a pas effectué le paiement correspondant auprès du fournisseur.
Durant cette phase, lorsque le client demande l'annulation et que celle-ci est acceptée, DANGO HUB procède au remboursement intégral des sommes encaissées au titre de la commande.

7.2. Après le paiement du fournisseur
La commande entre en phase d'approvisionnement dès que DANGO HUB a effectivement payé le fournisseur.
À partir de cette étape, l'annulation peut être soumise aux possibilités d'interruption de l'achat, de récupération du produit ou de retour auprès du fournisseur.
DANGO HUB examine chaque demande individuellement et informe le client des possibilités existantes.
Lorsque des frais ont effectivement été engagés et qu'ils peuvent légalement être imputés au client, leur montant doit être justifié et communiqué au préalable. Aucune retenue automatique ou pénalité forfaitaire ne peut être appliquée du seul fait que DANGO HUB a payé le fournisseur.
Les droits légaux du consommateur, notamment ceux relatifs à la rétractation lorsqu'ils sont applicables, demeurent préservés.

7.3. Après expédition
Lorsque le produit a été expédié, la demande d'annulation est examinée au regard de l'état d'acheminement et des possibilités de retour.
Les modalités applicables sont celles prévues par les CGV et la Politique de retour et de remboursement de Dango Import.
Le client conserve les droits qui lui sont reconnus par les dispositions légales applicables.`
  },
  {
    id: "annulation-dango",
    title: "8. Annulation à l'initiative de DANGO HUB",
    content: `DANGO HUB peut être amené à annuler une commande notamment dans les situations suivantes :
• Indisponibilité définitive du produit ;
• Impossibilité raisonnable de s'approvisionner ;
• Erreur manifeste affectant le prix ou les informations essentielles du produit ;
• Suspicion sérieuse de fraude ou de paiement irrégulier ;
• Impossibilité exceptionnelle d'exécuter la commande.

Lorsque l'annulation intervient avant l'achat du produit auprès du fournisseur, le client est informé et peut, selon la situation, recevoir une proposition de remplacement ou un remboursement.
Une solution de remplacement ne peut être imposée au client : elle nécessite son accord.
Lorsque des sommes ont déjà été encaissées, DANGO HUB procède à leur remboursement selon les modalités prévues dans la présente politique et les CGV, sous réserve des éventuels ajustements légalement justifiés.`
  },
  {
    id: "remboursement",
    title: "9. Modalités de remboursement",
    content: `Lorsqu'un remboursement est dû, DANGO HUB privilégie, lorsque cela est techniquement possible, le remboursement par le moyen de paiement initial.
Si ce moyen ne permet pas le remboursement, DANGO HUB peut convenir avec le client d'une autre modalité appropriée.
Le remboursement est engagé après validation du dossier et réalisation des vérifications nécessaires, dans le respect des délais légaux applicables.
Le délai effectif de réception des fonds peut dépendre du prestataire de paiement, de l'opérateur Mobile Money ou de l'établissement bancaire concerné.
DANGO HUB informe le client lorsque le remboursement a été traité ou lorsqu'un élément complémentaire est nécessaire.
Aucun remboursement ne doit être effectué sur un compte tiers sans vérification appropriée et accord du client.`
  },
  {
    id: "impayes",
    title: "10. Commandes non payées ou paiements incomplets",
    content: `Une commande dont le paiement n'a pas été confirmé n'est pas considérée comme définitivement payée.
DANGO HUB peut suspendre son traitement ou l'annuler si le paiement n'est pas régularisé dans un délai raisonnable communiqué au client, notamment lorsque le produit ou son prix ne peut être garanti indéfiniment.
Le client peut alors être invité à reprendre sa commande et à effectuer une nouvelle transaction.
Si un paiement tardif est confirmé après l'annulation de la commande, DANGO HUB vérifie la situation avec le prestataire de paiement et informe le client des modalités de régularisation ou de remboursement applicables.`
  },
  {
    id: "reclamations",
    title: "11. Réclamations relatives aux paiements et aux annulations",
    content: `Toute demande concernant un paiement, une erreur de transaction, un double débit, une annulation ou un remboursement peut être adressée au service client :
• E-mail : dangohub02@gmail.com
• Téléphone / WhatsApp : 01 58 26 63 42
• Plateforme : https://www.dangoimport.com

Pour faciliter le traitement, le client doit fournir les informations permettant d'identifier la commande et la transaction concernées, sans transmettre ses données confidentielles de paiement.
DANGO HUB s'engage à examiner les demandes de bonne foi et à communiquer au client les informations utiles sur leur traitement.`
  },
  {
    id: "modification",
    title: "12. Modification de la politique",
    content: `DANGO HUB peut modifier la présente politique afin de tenir compte de l'évolution de ses services, de ses moyens de paiement ou de la réglementation applicable.
La version applicable est celle publiée sur Dango Import au moment de la commande, sous réserve des dispositions légales impératives.`
  },
  {
    id: "droit",
    title: "13. Droit applicable et dispositions finales",
    content: `La présente politique est interprétée conformément au droit applicable aux activités de DANGO HUB, notamment au droit béninois, sous réserve des règles impératives de protection des consommateurs applicables au client au Bénin ou au Togo.
Elle complète les Conditions Générales de Vente de Dango Import. En cas de contradiction entre la présente politique et les CGV, les dispositions des CGV prévalent, sous réserve des dispositions légales impératives applicables.
Pour toute question relative à son application, le client peut contacter DANGO HUB aux coordonnées indiquées ci-dessus.`
  }
];

export default function PolitiquePaiement() {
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
            POLITIQUE DE PAIEMENT ET D’ANNULATION — DANGO IMPORT / DANGO HUB
          </h1>
          <div className="bg-[#fffbeb] border-l-4 border-[#ffdc2b] p-6 rounded-r-2xl space-y-2">
            <p className="text-sm text-[#2d3748] leading-relaxed font-medium">
              <strong>Politique de paiement et d’annulation de Dango Import (DANGO HUB)</strong> – Modalités de paiement, sécurité des transactions, demandes d’annulation et remboursements.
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
                  if (/^\d+\.\d+\./.test(trimmed)) {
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
