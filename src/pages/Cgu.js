import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaArrowUp } from "react-icons/fa";
import { pageTitle } from "../utils/pageTitle";

const SECTIONS = [
  {
    id: "article-1",
    title: "ARTICLE 1 — IDENTIFICATION DE L'ÉDITEUR ET DÉFINITIONS",
    content: `1.1. Identification de l'éditeur
La plateforme Dango Import, accessible à l'adresse https://www.dangoimport.com, est éditée et exploitée par DANGO HUB, entreprise individuelle exerçant sous le nom commercial Dango Import, immatriculée en République du Bénin sous le numéro RCCM RB/ABC/26 A 140935.
• Responsable de publication : Ayatoulaye DANGO NADEY
• Adresse : Îlot CSB, Parcelle CSB, Maison Sahidou DANGO NADEY, Atlantique, Abomey-Calavi, Godomey, Agonkanmey, Bénin.
• E-mail principal : dangohub02@gmail.com
• E-mail secondaire : dangoimport02@gmail.com
• Site institutionnel : https://site.dangoimport.com

1.2. Définitions
Pour l'application des présentes conditions, les termes suivants désignent :
• Plateforme / Site : le site internet Dango Import accessible à l'adresse https://www.dangoimport.com, ainsi que ses éventuelles déclinaisons numériques.
• DANGO HUB / Dango Import : l'entreprise éditrice et exploitante de la plateforme, intervenant directement dans la commercialisation des produits auprès des clients.
• Utilisateur : toute personne physique ou morale accédant à la plateforme, qu'elle dispose ou non d'un compte.
• Client : toute personne physique ou morale utilisant la plateforme dans le but d'acquérir un ou plusieurs produits.
• Compte utilisateur : espace personnel créé sur la plateforme permettant à son titulaire d'accéder aux fonctionnalités qui lui sont proposées.
• Produit : tout article présenté à la vente sur la plateforme.
• Fournisseur : toute entreprise ou personne auprès de laquelle DANGO HUB se procure les produits destinés à être commercialisés sur la plateforme.
• Commande : toute demande d'achat d'un ou plusieurs produits effectuée par un client à travers la plateforme.
• Approvisionnement : opération par laquelle DANGO HUB acquiert auprès de ses fournisseurs les produits commandés par les clients.
• Services : l'ensemble des fonctionnalités numériques et prestations associées proposées par DANGO HUB à travers la plateforme.`
  },
  {
    id: "article-2",
    title: "ARTICLE 2 — OBJET ET CHAMP D'APPLICATION",
    content: `Les présentes Conditions générales d'utilisation définissent les modalités d'accès et d'utilisation de la plateforme Dango Import.
Elles précisent notamment :
• Les conditions d'accès à la plateforme ;
• Les règles de création et d'utilisation des comptes ;
• Les droits et obligations des utilisateurs ;
• Les règles de comportement sur la plateforme ;
• Les modalités générales de présentation des produits ;
• Les conditions générales relatives à la disponibilité et à la sécurité des services ;
• Les droits de propriété intellectuelle ;
• Les modalités de suspension ou de restriction d'accès ;
• Les dispositions générales relatives aux données personnelles et aux litiges.

Les présentes CGU s'appliquent à toute personne accédant à la plateforme.
Les opérations d'achat et de vente réalisées sur Dango Import sont également soumises aux Conditions générales de vente (CGV) de DANGO HUB. Les CGV précisent notamment les conditions commerciales applicables aux commandes, aux prix, aux paiements, à l'approvisionnement, au transport, à la livraison, aux annulations, aux retours et aux remboursements.
En cas de contradiction entre les CGU et les CGV concernant une opération commerciale, les dispositions spécifiques des CGV prévalent pour les questions relevant de la vente, sous réserve des dispositions légales impératives applicables.`
  },
  {
    id: "article-3",
    title: "ARTICLE 3 — PRÉSENTATION ET FONCTIONNEMENT DE LA PLATEFORME",
    content: `3.1. Présentation du service
Dango Import est une plateforme numérique de commerce électronique permettant aux utilisateurs de découvrir et de commander des produits provenant de fournisseurs internationaux, notamment établis en Chine.
La plateforme permet notamment aux clients de :
• Consulter un catalogue de produits ;
• Découvrir les caractéristiques et les informations relatives aux produits ;
• Consulter les prix affichés ;
• Sélectionner les produits souhaités ;
• Effectuer des commandes en ligne ;
• Choisir parmi les options de transport proposées au cours du processus de commande, lorsqu'elles sont disponibles ;
• Effectuer le paiement selon les moyens proposés sur la plateforme ;
• Accéder aux fonctionnalités de suivi ou d'assistance disponibles.

Dango Import a pour objectif de faciliter l'accès aux produits disponibles sur les marchés internationaux et de simplifier leur approvisionnement vers les marchés desservis, notamment le Bénin et le Togo.

3.2. Rôle et responsabilités de DANGO HUB
Dans le cadre des ventes réalisées sur la plateforme, DANGO HUB intervient directement en qualité de vendeur contractuel auprès du client.
À ce titre, DANGO HUB assure notamment :
• La sélection et la présentation des produits proposés à la vente ;
• La réception et le traitement des commandes ;
• L'encaissement des paiements effectués par les clients, selon les modalités proposées ;
• L'acquisition des produits auprès de fournisseurs situés notamment en Chine ;
• L'organisation et la coordination de l'approvisionnement ;
• La coordination des opérations de transport et de livraison ;
• Le suivi des commandes selon les fonctionnalités disponibles ;
• La gestion des demandes d'assistance et des réclamations commerciales.

Les fournisseurs interviennent dans la chaîne d'approvisionnement de DANGO HUB. Ils ne deviennent pas, du seul fait de leur intervention, les vendeurs contractuels des produits auprès des clients de Dango Import.
DANGO HUB demeure l'interlocuteur commercial de ses clients pour les ventes réalisées sur la plateforme, conformément aux CGV et aux dispositions légales applicables.

3.3. Fonctionnement de l'approvisionnement
Les produits présentés sur la plateforme peuvent être acquis par DANGO HUB auprès de fournisseurs internationaux à la suite de la réception et du traitement des commandes des clients.
La disponibilité d'un produit sur la plateforme ne signifie pas nécessairement que celui-ci est physiquement stocké dans les locaux de DANGO HUB. Certains produits peuvent être approvisionnés spécifiquement à la suite d'une commande.
Les conditions relatives à la disponibilité, à la confirmation, à l'approvisionnement et aux éventuelles difficultés affectant une commande sont précisées dans les CGV.

3.4. Évolution des services
DANGO HUB se réserve la possibilité de faire évoluer les fonctionnalités de la plateforme, d'ajouter de nouveaux services ou de modifier les modalités techniques de fonctionnement, sous réserve du respect des droits des utilisateurs et des obligations légales applicables.`
  },
  {
    id: "article-4",
    title: "ARTICLE 4 — ACCÈS À LA PLATEFORME ET GESTION DES COMPTES",
    content: `4.1. Conditions générales d'accès
L'accès à la plateforme nécessite un équipement compatible ainsi qu'une connexion à Internet. L'utilisateur est responsable de son équipement, de sa connexion et des éventuels frais liés à leur utilisation.
La navigation sur certaines parties de la plateforme peut être libre. L'accès à certaines fonctionnalités, notamment la gestion des commandes ou le suivi des achats, peut nécessiter la création d'un compte.

4.2. Création d'un compte
Lorsque la création d'un compte est nécessaire, l'utilisateur s'engage à communiquer des informations exactes, complètes et à jour.
Les informations demandées peuvent notamment comprendre :
• Nom et prénom ;
• Adresse électronique ;
• Numéro de téléphone ;
• Adresse de livraison ;
• Toute autre information nécessaire au fonctionnement du service concerné.

L'utilisateur s'engage à mettre à jour ses informations lorsqu'elles deviennent inexactes ou obsolètes.
DANGO HUB se réserve le droit de demander des informations complémentaires lorsque cela est nécessaire à la sécurisation du compte, à la vérification d'une demande ou au traitement d'une commande.

4.3. Sécurité des identifiants
Les identifiants de connexion sont personnels et doivent rester confidentiels. L'utilisateur est responsable de leur conservation et de leur utilisation.
Il doit informer DANGO HUB dans les meilleurs délais en cas de perte, de vol ou de suspicion d'utilisation frauduleuse de son compte.

4.4. Suppression du compte
L'utilisateur peut demander la suppression de son compte en contactant DANGO HUB ou en utilisant les fonctionnalités prévues à cet effet lorsqu'elles sont disponibles.
La suppression du compte peut être soumise à la vérification de l'identité du demandeur et à la prise en compte des commandes, réclamations ou obligations légales encore en cours.
Certaines données peuvent être conservées pendant les durées nécessaires au respect des obligations légales, comptables ou à la défense des droits de DANGO HUB.
La suppression d'un compte ne saurait entraîner la disparition des obligations contractuelles ou légales qui subsistent après la clôture de celui-ci.`
  },
  {
    id: "article-5",
    title: "ARTICLE 5 — OBLIGATIONS DES UTILISATEURS",
    content: `Tout utilisateur s'engage à utiliser la plateforme de manière loyale, licite et conforme à sa destination.
Il lui est notamment interdit :
• D'utiliser la plateforme à des fins frauduleuses ou illicites ;
• De communiquer volontairement des informations fausses ou trompeuses ;
• D'usurper l'identité d'un tiers ;
• De tenter d'accéder sans autorisation aux comptes, systèmes ou données d'autres utilisateurs ;
• De perturber le fonctionnement normal de la plateforme ;
• D'introduire des virus, logiciels malveillants ou tout autre élément susceptible de compromettre la sécurité des services ;
• D'utiliser des procédés automatisés destinés à extraire, copier ou exploiter massivement les données de la plateforme sans autorisation ;
• De porter atteinte aux droits de propriété intellectuelle de DANGO HUB ou de tiers ;
• De détourner les fonctionnalités de la plateforme de leur finalité normale.

L'utilisateur s'engage également à ne pas utiliser la plateforme pour contourner les dispositifs de sécurité, les restrictions techniques ou les règles applicables aux services proposés.`
  },
  {
    id: "article-6",
    title: "ARTICLE 6 — PRODUITS ET INFORMATIONS PUBLIÉES",
    content: `Les produits présentés sur Dango Import sont accompagnés d'informations destinées à permettre aux utilisateurs de comprendre leurs caractéristiques et leurs conditions générales de commercialisation.
Les descriptions, photographies, illustrations et caractéristiques techniques peuvent notamment provenir des fournisseurs ou des sources documentaires associées aux produits.
DANGO HUB s'efforce de présenter des informations aussi précises que possible et de corriger les erreurs identifiées. Toutefois, certaines différences de présentation peuvent exister entre les visuels affichés et le produit physique, notamment en raison des conditions de prise de vue, des écrans utilisés ou des évolutions de présentation des fabricants. Ces différences ne sauraient justifier une modification des caractéristiques essentielles annoncées du produit.
Les caractéristiques essentielles, les prix et les conditions commerciales applicables sont précisés sur les fiches produits et dans les documents contractuels relatifs à la vente.
Les conditions de disponibilité et les éventuelles limites d'approvisionnement sont régies par les CGV.`
  },
  {
    id: "article-7",
    title: "ARTICLE 7 — COMMANDES ET RELATION COMMERCIALE",
    content: `Les commandes réalisées sur Dango Import sont traitées directement par DANGO HUB, qui intervient en qualité de vendeur contractuel auprès du client.
Le parcours de commande peut notamment comprendre :
• La sélection d'un ou plusieurs produits ;
• La consultation des informations et des prix affichés ;
• Le renseignement des informations nécessaires au traitement de la commande ;
• Le choix des options de transport proposées, lorsqu'elles sont disponibles ;
• La consultation du récapitulatif de commande et des frais applicables ;
• Le règlement du montant demandé au moyen des solutions de paiement disponibles.

Les modalités précises de formation de la vente, de confirmation de commande, de paiement, d'approvisionnement, de livraison, d'annulation, de retour et de remboursement sont définies dans les CGV et les politiques commerciales associées.
L'utilisateur reconnaît que les informations communiquées au cours du processus de commande sont nécessaires au bon traitement de son achat.
Les présentes CGU ne se substituent pas aux CGV et ne limitent pas les droits reconnus aux consommateurs par les dispositions impératives applicables.`
  },
  {
    id: "article-8",
    title: "ARTICLE 8 — DISPONIBILITÉ ET MAINTENANCE DES SERVICES",
    content: `DANGO HUB met en œuvre des moyens raisonnables pour assurer le bon fonctionnement et l'accessibilité de la plateforme.
Toutefois, l'accès aux services peut être temporairement interrompu, suspendu ou limité, notamment pour les raisons suivantes :
• Opérations de maintenance ou de mise à jour ;
• Amélioration des fonctionnalités ;
• Difficultés techniques ou informatiques ;
• Pannes des infrastructures ou services partenaires ;
• Incidents de sécurité ;
• Événements indépendants de la volonté de DANGO HUB.

Dans la mesure du possible, DANGO HUB s'efforcera de limiter les interruptions et d'informer les utilisateurs lorsque la nature de l'intervention le justifie.
DANGO HUB ne garantit pas une disponibilité permanente et ininterrompue de la plateforme.`
  },
  {
    id: "article-9",
    title: "ARTICLE 9 — PROPRIÉTÉ INTELLECTUELLE",
    content: `La plateforme et ses éléments constitutifs sont protégés par les dispositions applicables en matière de propriété intellectuelle.
Sauf indication contraire, les droits relatifs aux éléments suivants appartiennent à DANGO HUB ou sont exploités avec l'autorisation de leurs titulaires :
• La dénomination DANGO HUB et le nom commercial Dango Import ;
• Les logos, marques et signes distinctifs ;
• Les éléments graphiques et visuels ;
• Les textes et contenus éditoriaux ;
• Les interfaces et éléments de conception ;
• La structure générale de la plateforme ;
• Les développements et fonctionnalités propres à DANGO HUB.

Toute reproduction, représentation, modification, adaptation, distribution ou exploitation non autorisée de ces éléments est interdite, sous réserve des exceptions prévues par la législation applicable.
Les marques, photographies, illustrations et contenus appartenant à des fabricants, fournisseurs ou autres titulaires de droits demeurent leur propriété respective.
L'accès à la plateforme ne confère à l'utilisateur aucun droit de propriété sur les éléments qui la composent.`
  },
  {
    id: "article-10",
    title: "ARTICLE 10 — PROTECTION DES DONNÉES PERSONNELLES",
    content: `Dans le cadre de l'utilisation de Dango Import, DANGO HUB peut collecter et traiter certaines données personnelles des utilisateurs.
Ces données peuvent notamment être nécessaires :
• À la création et à la gestion des comptes ;
• Au traitement des commandes ;
• À la gestion des paiements ;
• À l'organisation et au suivi des approvisionnements et des livraisons ;
• À la communication avec les utilisateurs ;
• À la gestion des réclamations et demandes d'assistance ;
• À la sécurisation des services ;
• Au respect des obligations légales et réglementaires.

Certaines informations nécessaires à l'exécution des commandes peuvent être communiquées aux prestataires de paiement, fournisseurs, transporteurs ou autres partenaires intervenant dans le traitement des opérations, dans la mesure nécessaire à leurs missions et conformément aux règles applicables.
Les modalités détaillées relatives aux traitements de données, à leur conservation, aux éventuels destinataires et aux droits des personnes concernées sont précisées dans la Politique de confidentialité de DANGO HUB.
Pour toute question relative à la protection des données personnelles, les utilisateurs peuvent contacter DANGO HUB aux adresses électroniques indiquées à l'article 1.`
  },
  {
    id: "article-11",
    title: "ARTICLE 11 — LIENS ET SERVICES DE TIERS",
    content: `La plateforme peut intégrer des fonctionnalités ou des liens permettant d'accéder à des services exploités par des prestataires tiers.
Ces services peuvent notamment concerner :
• Les solutions de paiement ;
• L'hébergement et les infrastructures techniques ;
• Les services de communication ;
• Les outils de suivi ;
• Les prestations de transport et de logistique ;
• Certaines fonctionnalités numériques.

Le recours à ces prestataires est destiné à assurer le fonctionnement et l'amélioration des services proposés. Les conditions propres aux services de tiers peuvent également s'appliquer lorsque l'utilisateur les utilise.
DANGO HUB demeure responsable de ses propres obligations contractuelles et légales à l'égard de ses clients. Le recours à un prestataire tiers ne saurait, à lui seul, avoir pour effet de supprimer ces obligations.`
  },
  {
    id: "article-12",
    title: "ARTICLE 12 — SUSPENSION ET RESTRICTION D'ACCÈS",
    content: `DANGO HUB se réserve le droit de prendre des mesures de restriction ou de suspension de l'accès à tout ou partie des fonctionnalités de la plateforme lorsqu'un utilisateur :
• Viole les présentes CGU ;
• Utilise la plateforme à des fins frauduleuses ou illicites ;
• Porte atteinte à la sécurité ou au bon fonctionnement des services ;
• Communique volontairement des informations frauduleuses ;
• Porte atteinte aux droits de DANGO HUB ou de tiers ;
• Adopte un comportement susceptible de causer un préjudice à DANGO HUB, à ses partenaires ou aux autres utilisateurs.

Selon la nature et la gravité du manquement, les mesures peuvent comprendre un avertissement, une restriction temporaire, une suspension ou une fermeture du compte. Lorsque cela est possible et approprié, l'utilisateur pourra être informé des motifs de la mesure prise.
Les mesures de restriction d'accès ne peuvent avoir pour effet de supprimer les droits contractuels ou légaux déjà acquis par un client au titre d'une commande, notamment ses droits relatifs à l'approvisionnement, à la livraison, à une réclamation ou à un remboursement.`
  },
  {
    id: "article-13",
    title: "ARTICLE 13 — RESPONSABILITÉ",
    content: `DANGO HUB s'efforce d'assurer le bon fonctionnement de la plateforme et de fournir des informations fiables et actualisées. Toutefois, l'utilisation de la plateforme peut être affectée par des événements techniques ou extérieurs indépendants de la volonté de DANGO HUB.
La responsabilité de DANGO HUB est appréciée conformément aux obligations qui lui incombent et aux dispositions légales applicables.
Les responsabilités relatives à la vente des produits, à leur conformité, aux commandes, aux paiements, à l'approvisionnement et aux prestations commerciales sont régies par les CGV et les dispositions légales applicables.
Aucune disposition des présentes CGU ne saurait exclure ou limiter une responsabilité lorsque cette exclusion ou limitation est interdite par la législation applicable.`
  },
  {
    id: "article-14",
    title: "ARTICLE 14 — MODIFICATION DES CONDITIONS GÉNÉRALES D'UTILISATION",
    content: `DANGO HUB peut modifier les présentes CGU afin de tenir compte notamment :
• De l'évolution des services et fonctionnalités de la plateforme ;
• Des changements techniques ou organisationnels ;
• De l'évolution de son activité ;
• Des modifications législatives ou réglementaires ;
• Des exigences de sécurité et de protection des utilisateurs.

La version applicable est celle publiée sur la plateforme, sous réserve des règles applicables à l'entrée en vigueur des modifications.
Lorsque les modifications sont substantielles, DANGO HUB s'efforcera d'en informer les utilisateurs par un moyen approprié.
Les modifications ne remettent pas rétroactivement en cause les droits et obligations attachés aux opérations déjà conclues.`
  },
  {
    id: "article-15",
    title: "ARTICLE 15 — DROIT APPLICABLE ET RÈGLEMENT DES DIFFÉRENDS",
    content: `Les présentes CGU sont soumises au droit béninois, sous réserve des dispositions impératives applicables dans le pays de résidence de l'utilisateur ou du consommateur concerné.
En cas de difficulté relative à l'utilisation de la plateforme ou à l'interprétation des présentes conditions, l'utilisateur est invité à contacter DANGO HUB afin de rechercher une solution amiable. Les demandes peuvent être adressées aux coordonnées indiquées à l'article 1.
À défaut de résolution amiable, le différend pourra être soumis aux juridictions compétentes conformément aux règles de compétence juridictionnelle prévues par la législation applicable.
Aucune disposition du présent article ne prive un consommateur des protections impératives ou des voies de recours dont il bénéficie en vertu de la législation applicable.`
  },
  {
    id: "article-16",
    title: "ARTICLE 16 — CONTACT",
    content: `Pour toute question concernant les présentes Conditions générales d'utilisation ou le fonctionnement de Dango Import, les utilisateurs peuvent contacter DANGO HUB aux coordonnées suivantes :
• E-mail principal : dangohub02@gmail.com
• E-mail secondaire : dangoimport02@gmail.com
• Site institutionnel : https://site.dangoimport.com
• Plateforme : https://www.dangoimport.com

DANGO HUB – Dango Import
La Chine à portée de clic !`
  }
];

export default function Cgu() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.title = pageTitle("Conditions générales d'utilisation");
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
            CONDITIONS GÉNÉRALES D'UTILISATION (CGU)
          </h1>
          <div className="bg-[#fffbeb] border-l-4 border-[#ffdc2b] p-6 rounded-r-2xl space-y-2">
            <p className="text-sm text-[#2d3748] leading-relaxed font-medium">
              <strong>Important :</strong> En utilisant la plateforme Dango Import (https://www.dangoimport.com), exploitée par <strong>DANGO HUB</strong>, vous acceptez les présentes Conditions Générales d'Utilisation. Pour toute question, contactez-nous à{" "}
              <a href="mailto:dangohub02@gmail.com" className="underline font-bold text-[#2d3748]">
                dangohub02@gmail.com
              </a>.
            </p>
            <p className="text-gray-500 text-sm">
              Dernière mise à jour : <span className="text-[#d97706] font-bold">Décembre 2026</span>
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
