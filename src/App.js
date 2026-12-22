import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Home from "./pages/HomeNew";
import AllCategories from "./pages/AllCategories";
import FeaturedSelection from "./pages/FeaturedSelection";
import HelpCenter from "./pages/HelpCenter";
import Promotions from './pages/Promotions';
import NewArrivals from './pages/NewArrivals';
import TopSellers from './pages/TopSellers';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Livraison from './pages/Livraison';

import './App.css';
import APropos from './pages/APropos';
import Cgu from './pages/Cgu';
import PolitiqueRetour from './pages/PolitiqueRetour';
import PolitiquePaiement from './pages/PolitiquePaiement';
import MentionsLegales from './pages/MentionsLegales';

import Login from './pages/Login';
import Register from './pages/Register';
import VerificationSuccess from './pages/VerificationSuccess';

import Orders from './pages/Orders';
import ProductDetail from './pages/ProductDetail';
import Shop from './pages/Shop';
import CategoryPage from './pages/CategoryPage';
import CartPage from './pages/CartPage';
import Checkout from './pages/Checkout';
import DropshippingCheckout from './pages/DropshippingCheckout';
import PaymentResult from './pages/PaymentResult';
import { CartProvider } from './context/CartContext';
import { NotificationProvider } from './context/NotificationContext';
import { ToastProvider } from './components/ui/ToastProvider';
import { ConfirmProvider } from './components/ui/ConfirmDialog';
import { useState, useEffect } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import ScrollToTop from './components/ScrollToTop';
import Politique from './pages/Politique';
import CatalogSourcePage from './pages/CatalogSourcePage';
import { pageTitle, SITE_NAME } from './utils/pageTitle';
import OAuthSuccess from './pages/OAuthSuccess';
import CookieConsent from './components/CookieConsent';


function getPageTitle(pathname) {
  const routeTitles = [
    { regex: /^\/$/, title: SITE_NAME },
    { regex: /^\/shopping$/, title: 'Boutique' },
    { regex: /^\/a-importer$/, title: 'À importer' },
    { regex: /^\/marketplace$/, title: 'Marketplace' },
    { regex: /^\/mes-commandes$/, title: 'Mes commandes' },
    { regex: /^\/toutes-les-categories$/, title: 'Toutes les catégories' },
    { regex: /^\/selection-vedette$/, title: 'Sélection vedette' },
    { regex: /^\/centre-aide$/, title: 'Centre d’aide' },
    { regex: /^\/promotions$/, title: 'Promotions' },
    { regex: /^\/nouveautes$/, title: 'Nouveautés' },
    { regex: /^\/best-sellers$/, title: 'Meilleures ventes' },
    { regex: /^\/faq$/, title: 'FAQ' },
    { regex: /^\/contact$/, title: 'Contact' },
    { regex: /^\/livraison$/, title: 'Livraison' },
    { regex: /^\/retours$/, title: 'Retours' },
    { regex: /^\/cgu$/, title: 'Conditions générales' },
    { regex: /^\/politique-confidentialite$/, title: 'Politique de confidentialité' },
    { regex: /^\/politique-retour$/, title: 'Politique de retour' },
    { regex: /^\/politique-paiement$/, title: 'Politique de paiement et d’annulation' },
    { regex: /^\/mentions-legales$/, title: 'Mentions légales' },
    { regex: /^\/cart$/, title: 'Panier' },
    { regex: /^\/checkout$/, title: 'Paiement' },
    { regex: /^\/checkout\/dropshipping$/, title: 'Checkout dropshipping' },
    { regex: /^\/checkout\/result$/, title: 'Résultat de paiement' },
    { regex: /^\/login$/, title: 'Connexion' },
    { regex: /^\/register$/, title: 'Inscription' },
    { regex: /^\/product\/[A-Za-z0-9_-]+$/, title: 'Produit' },
    { regex: /^\/category\/[A-Za-z0-9_-]+$/, title: 'Catégorie' },
    { regex: /^\/shop\/[A-Za-z0-9_-]+$/, title: 'Boutique vendeur' },
    { regex: /^\/store\/[A-Za-z0-9_-]+$/, title: 'Boutique vendeur' },
  ];

  const route = routeTitles.find((item) => item.regex.test(pathname));
  if (!route) return SITE_NAME;
  return route.title === SITE_NAME ? SITE_NAME : pageTitle(route.title);
}

function getPageDescription(pathname) {
  const defaultDesc = 'Dango Import est la marketplace locale de référence au Bénin et au Togo. Découvrez des milliers de produits de vendeurs béninois et togolais. Achetez malin et vendez facilement.';
  const routeDescriptions = [
    { regex: /^\/$/, description: 'Dango Import - Achetez des articles de qualité au Bénin et au Togo au meilleur prix.' },
    { regex: /^\/shopping$/, description: 'Parcourez la boutique en ligne Dango Import. Produits diversifiés, commandes sécurisées.' },
    { regex: /^\/mes-commandes$/, description: 'Consultez l\'historique de vos commandes sur Dango Import.' },
    { regex: /^\/toutes-les-categories$/, description: 'Découvrez toutes les catégories de produits disponibles sur Dango Import.' },
    { regex: /^\/centre-aide$/, description: 'Trouvez des réponses à vos questions et contactez notre assistance clientèle.' },
    { regex: /^\/checkout$/, description: 'Finalisez votre achat en toute sécurité sur Dango Import.' },
    { regex: /^\/cgu$/, description: 'Conditions Générales d’Utilisation de la plateforme Dango Import.' },
    { regex: /^\/politique-retour$/, description: 'Consultez nos conditions de retour et de remboursement sous 72 heures.' },
    { regex: /^\/politique-paiement$/, description: 'Consultez les modalités de paiement, de sécurité des transactions et d’annulation de commande sur Dango Import.' },
    { regex: /^\/a-propos$/, description: 'Découvrez qui nous sommes et notre vision marketplace locale.' },
  ];

  const route = routeDescriptions.find((item) => item.regex.test(pathname));
  return route ? route.description : defaultDesc;
}

function PageTitleUpdater() {
  const location = useLocation();

  useEffect(() => {
    const canonicalUrl = 'https://dangoimport.com/';
    const isRootPage = location.pathname === '/';

    document.title = getPageTitle(location.pathname);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', isRootPage ? 'index, follow' : 'noindex, nofollow');

    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', getPageDescription(location.pathname));
  }, [location.pathname]);

  return null;
}

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Intercepteur global pour les erreurs API
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        let message = error.response?.data?.message || "Une erreur est survenue lors de la communication avec le serveur.";
        
        // Nettoyer les messages d'erreurs réservés aux développeurs
        const devKeywords = [
          'cannot find module', 'referenceerror', 'typeerror', 'mongo', 'database', 
          'internal server error', 'server error', 'syntaxerror', 'stack', 'undefined',
          'null', 'http', 'render', 'localhost', 'network error', 'axio', 'undefined'
        ];
        const lowerMsg = String(message).toLowerCase();
        const isDevMsg = devKeywords.some(keyword => lowerMsg.includes(keyword)) || lowerMsg.includes('error:') || lowerMsg.includes('exception:');
        
        if (error.response?.status === 401) {
          message = "Vous devez être connecté pour effectuer cette action.";
        } else if (isDevMsg) {
          message = "Une erreur technique est survenue. Veuillez réessayer plus tard.";
        }

        // On évite d'afficher le toast pour les erreurs 401 sur le login
        if (error.response?.status !== 401 || !window.location.pathname.includes('login')) {
          if (typeof window !== 'undefined' && window.dangoToast?.error) {
            window.dangoToast.error(message);
          } else {
            console.error(message);
          }
        }
        return Promise.reject(error);
      }
    );

    const checkUser = () => {
      const userData = localStorage.getItem('dangoUser');
      if (userData) setUser(JSON.parse(userData));
      else setUser(null);
    };

    checkUser();
    window.addEventListener('authChange', checkUser);
    return () => {
      window.removeEventListener('authChange', checkUser);
      axios.interceptors.response.eject(interceptor);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <ConfirmProvider>
        <CartProvider>
            <NotificationProvider recipientType="user" userId={user?.email || user?.userEmail}>
              <Router>
                <PageTitleUpdater />
                <ScrollToTop />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<APropos />} />
                  <Route path="/a-propos" element={<APropos />} />
                  <Route path='/services' element={<Navigate to='/' replace />} />
                  <Route path='/checkout-sourcing' element={<Navigate to='/' replace />} />
                  <Route path='/cgu' element={<Cgu/>}/>
                  <Route path='/politique-confidentialite' element={<Politique />}/>
                  <Route path='/politique-retour' element={<PolitiqueRetour/>}/>
                  <Route path='/politique-paiement' element={<PolitiquePaiement/>}/>
                  <Route path='/mentions-legales' element={<MentionsLegales />} />
                  {/* Marketplace routes */}
                  <Route path='/shopping' element={<Home/>}/>
                  <Route path='/mes-commandes' element={<Orders/>}/>
                  <Route path='/messages' element={<Navigate to='/centre-aide' replace />} />
                  <Route path='/toutes-les-categories' element={<AllCategories/>}/>
                  <Route path='/selection-vedette' element={<FeaturedSelection/>}/>
                  <Route path='/centre-aide' element={<HelpCenter/>}/>
                  <Route path='/promotions' element={<Promotions/>}/>
                  <Route path='/a-importer' element={<CatalogSourcePage mode="import" />}/>
                  <Route path='/marketplace' element={<CatalogSourcePage mode="marketplace" />}/>
                  <Route path='/nouveautes' element={<NewArrivals/>}/>
                  <Route path='/best-sellers' element={<TopSellers/>}/> 
                  <Route path='/faq' element={<FAQ/>}/>
                  <Route path='/contact' element={<Contact/>}/>
                  <Route path='/livraison' element={<Livraison/>}/>
                  <Route path='/retours' element={<PolitiqueRetour/>}/>
                  <Route path='/retour' element={<PolitiqueRetour/>}/>
                  <Route path='/refund-policy' element={<PolitiqueRetour/>}/>
                  {/**<Route path='/cookies' element={<Cookies/>}/> */}
                  
                  {/* New E-commerce routes */}
                  <Route path='/product/:id' element={<ProductDetail/>}/>
                  <Route path='/category/:slug' element={<CategoryPage/>}/>
                  <Route path='/shop/:slug' element={<Shop/>}/>
                  {/* Backwards compatibility: redirect old /store/:slug links to /shop/:slug */}
                  {/**<Route path='/store/:slug' element={<StoreRedirect />} /> */}
                  <Route path='/cart' element={<CartPage/>}/>
                  <Route path='/checkout' element={<Checkout/>}/>
                  <Route path='/checkout/dropshipping' element={<DropshippingCheckout/>}/>
                  <Route path='/checkout/result' element={<PaymentResult/>}/>

                  <Route path='/login' element={<Login/>}/>
                  <Route path='/register' element={<Register/>}/>
                  <Route path='/verification-success' element={<VerificationSuccess/>}/>
                  <Route
                      path="/oauth-success"
                      element={<OAuthSuccess />}
                  />
                  {/**
                  <Route path='/blog/articles' element={<Blog/>}/>
                  <Route path='/blog/finance-personnelle' element={<PerFinance/>}/>
                  <Route path='/blog/epargne' element={<Epargne/>}/>
                  <Route path='/blog/entreprendre' element={<ArticleThree/>}/>
                  <Route path='/blog/la prise de risque en entreprenneuriat' element={<ArticleFour/>}/>
                  */}
                </Routes>
                <CookieConsent />
                {/**<MobileTabBar /> */}
              </Router>
              
            </NotificationProvider>
          </CartProvider>
        </ConfirmProvider>
        </ToastProvider>
    </QueryClientProvider>
  );
}

export default App;
