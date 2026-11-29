import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, ArrowLeft, ShoppingCart, X } from 'lucide-react';
import toast from '../utils/toast';
import { useConfirm } from '../components/ui/ConfirmDialog';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import API_BASE_URL from '../apiConfig';
import client from '../apiClient';
import { getMoqRules, getUnitPrice, snapQuantity } from '../utils/importMoq';

const FREE_SHIPPING_THRESHOLD = 50000;

const formatMoney = (value) => `${Number(value || 0).toLocaleString('fr-FR')} F`;

const isImportCartItem = (item) => {
  if (!item) return false;
  if (
    item.sourceType === 'DROPSHIPPING'
    || item.importFeesAtCheckout
    || item.fulfillmentType === 'DANGO_IMPORT'
    || item.isAlibaba === true
    || String(item.source || '').toUpperCase() === 'ALIBABA'
    || item.importSourceType
    || item.fulfillmentPlatform
  ) {
    return true;
  }
  const vendor = String(item.vendorName || item.vendor || '').toUpperCase();
  if (vendor.includes('DANGO')) return true;
  const brand = String(item.brand || '').toLowerCase();
  if (brand.includes('cjdrop') || brand.includes('alibaba')) return true;
  const platform = String(item.supplier?.platform || item.supplierPlatform || '').toLowerCase();
  return platform === 'cj' || platform === 'alibaba';
};

const isAlibabaCartItem = (item) => item?.isAlibaba === true
  || String(item?.source || '').toUpperCase() === 'ALIBABA'
  || item?.importSourceType === 'ALIBABA_API'
  || String(item?.fulfillmentPlatform || item?.supplierPlatform || '').toLowerCase() === 'alibaba'
  || String(item?.supplier?.platform || '').toLowerCase() === 'alibaba'
  || /^alibaba:/i.test(String(item?.externalSourceKey || ''));

const stepperButton =
  'flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 transition hover:bg-white hover:text-[#FF6B00] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-slate-700 disabled:active:scale-100';

const textAction =
  'text-xs font-bold text-slate-500 underline-offset-4 transition hover:text-[#FF6B00] hover:underline';

const getStockBadge = (item) => {
  if (isAlibabaCartItem(item)) return null;
  const n = Number(item.stock);
  if (!Number.isFinite(n) || n <= 0) return { label: 'Rupture de stock', dot: 'bg-rose-500', cls: 'text-rose-700' };
  if (n <= 5) return { label: `Stock faible · ${n} restant(s)`, dot: 'bg-amber-500', cls: 'text-amber-700' };
  return { label: 'En stock', dot: 'bg-emerald-500', cls: 'text-emerald-700' };
};

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, subtotal, shipping, total, getCartCount } = useCart();
  const [promoCode, setPromoCode] = useState(() => localStorage.getItem('dangoPromoCode') || '');
  const [promoState, setPromoState] = useState({ loading: false, success: false, message: '' });
  const [promoPreview, setPromoPreview] = useState(null);
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('dangoWishlist') || '[]');
    } catch {
      return [];
    }
  });

  const getItemPrice = (item) => getUnitPrice(item);

  const groupedByVendor = useMemo(() => {
    const groups = {};
    for (const item of cart) {
      const vendorName = item.vendorName || item.vendor || 'Dango Import';
      if (!groups[vendorName]) {
        groups[vendorName] = { vendorName, items: [] };
      }
      groups[vendorName].items.push(item);
    }
    return Object.values(groups);
  }, [cart]);

  const isImportCart = useMemo(
    () => cart.length > 0 && cart.some(isImportCartItem),
    [cart],
  );

  const estimatedDelivery = useMemo(() => {
    if (isImportCart) return '20–30 jours';
    if (subtotal >= FREE_SHIPPING_THRESHOLD) return 'Livraison gratuite · 1 à 4 jours';
    return '1 à 4 jours';
  }, [isImportCart, subtotal]);

  const displayShipping = isImportCart ? 0 : shipping;
  const displayTotal = isImportCart
    ? subtotal - Number(promoPreview?.discount || 0)
    : Number(promoPreview?.total || subtotal + displayShipping);

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const cartCount = getCartCount();

  useEffect(() => {
    if (!cart.length) return;
    const hasDrop = cart.some(isImportCartItem);
    if (hasDrop) return;

    const token = localStorage.getItem('dangoToken');
    if (!token) return;

    const runPreview = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/orders/preview`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            items: cart.map((item) => ({
              productId: item._id || item.id,
              quantity: item.quantity || 1,
            })),
            shippingMethod: 'standard',
            promoCode,
          }),
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Calcul impossible');
        setPromoPreview(data.data || null);
        if (promoCode?.trim()) {
          localStorage.setItem('dangoPromoCode', promoCode.trim().toUpperCase());
        } else {
          localStorage.removeItem('dangoPromoCode');
        }
      } catch (error) {
        setPromoPreview(null);
        console.error('Promo preview error:', error);
      }
    };

    const timer = window.setTimeout(runPreview, 250);
    return () => window.clearTimeout(timer);
  }, [cart, promoCode]);

  useEffect(() => {
    localStorage.setItem('dangoWishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const handleCheckout = () => {
    const user = localStorage.getItem('dangoUser');
    if (!user) {
      toast.warning('Veuillez vous connecter pour passer votre commande.');
      navigate('/login', { state: { from: '/cart' } });
      return;
    }
    // Redirection directe vers le checkout sans blocage de panier mixte
    const hasDrop = cart.some(isImportCartItem);
    if (hasDrop) {
      navigate('/checkout/dropshipping');
      return;
    }
    navigate('/checkout');
  };

  const confirm = useConfirm();

  const handleDelete = async (item) => {
    const confirmed = await confirm({
      title: 'Retirer du panier',
      message: `Voulez-vous retirer « ${item.name} » de votre panier ?`,
      confirmText: 'Retirer',
      cancelText: 'Annuler',
      danger: true,
    });
    if (!confirmed) return;
    removeFromCart(item._id || item.id);
    toast.info('Produit retiré du panier');
  };

  const toggleWishlist = (product) => {
    const id = product._id || product.id;
    setWishlist((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        toast.info('Produit retiré des favoris');
        return prev.filter((value) => value !== id);
      }
      toast.success('Produit ajouté aux favoris');
      return [...prev, id];
    });
  };

  const applyPromoCode = async () => {
    if (!promoCode.trim()) {
      setPromoState({ loading: false, success: false, message: 'Saisissez un code promo.' });
      return;
    }

    setPromoState({ loading: true, success: false, message: '' });
    const token = localStorage.getItem('dangoToken');

    try {
      const response = await fetch(`${API_BASE_URL}/api/orders/preview`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item._id || item.id,
            quantity: item.quantity || 1,
          })),
          shippingMethod: 'standard',
          promoCode,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Code promo invalide');
      }

      setPromoPreview(data.data || null);
      localStorage.setItem('dangoPromoCode', promoCode.trim().toUpperCase());
      setPromoState({
        loading: false,
        success: true,
        message: `Code appliqué avec succès · économie ${formatMoney(data.data?.discount || 0)}`,
      });
    } catch (error) {
      setPromoPreview(null);
      localStorage.removeItem('dangoPromoCode');
      setPromoState({ loading: false, success: false, message: error.message || 'Le code promo est invalide.' });
    }
  };

  const clearPromoCode = () => {
    setPromoCode('');
    localStorage.removeItem('dangoPromoCode');
    setPromoState({ loading: false, success: false, message: '' });
  };

  const shareItem = async (item) => {
    const productUrl = `${window.location.origin}/product/${item._id || item.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: item.name, url: productUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(productUrl);
        toast.info('Lien copié dans le presse-papiers');
      }
    } catch {
      toast.error('Impossible de partager ce produit');
    }
  };

  if (!cart.length) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-white text-[#FF6B00] shadow-sm ring-1 ring-slate-200"
          >
            <ShoppingCart className="h-10 w-10" strokeWidth={1.5} />
          </motion.div>
          <h1 className="mt-8 text-3xl font-black tracking-tight text-slate-900">Votre panier est vide</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">
            Ajoutez des produits pour créer votre commande et poursuivre votre achat.
          </p>
          <button
            onClick={() => navigate('/shopping')}
            className="mt-8 rounded-full bg-[#FF6B00] px-8 py-3.5 text-sm font-black text-white shadow-lg shadow-orange-200 transition hover:bg-[#E85F00] hover:shadow-orange-300 active:scale-95"
          >
            Continuer mes achats
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <button
          onClick={() => navigate('/shopping')}
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#FF6B00]"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à la boutique
        </button>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Mon panier</h1>
            <p className="mt-1.5 text-sm text-slate-500">
              {cartCount} article{cartCount > 1 ? 's' : ''} · {groupedByVendor.length} vendeur{groupedByVendor.length > 1 ? 's' : ''}
            </p>
          </div>

          <ol className="flex items-center gap-2 text-xs font-bold">
            <li className="flex items-center gap-2 text-slate-900">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF6B00] text-[11px] text-white">1</span>
              Panier
            </li>
            <li aria-hidden="true" className="h-px w-8 bg-slate-300" />
            <li className="flex items-center gap-2 text-slate-400">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-[11px] text-slate-500">2</span>
              Paiement
            </li>
            <li aria-hidden="true" className="h-px w-8 bg-slate-300" />
            <li className="flex items-center gap-2 text-slate-400">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-[11px] text-slate-500">3</span>
              Confirmation
            </li>
          </ol>
        </div>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            {!isImportCart && (
              <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:px-6 sm:py-5">
                <p className="text-sm font-bold text-slate-900">
                  {amountToFreeShipping > 0
                    ? `Plus que ${formatMoney(amountToFreeShipping)} pour la livraison gratuite`
                    : 'Livraison gratuite débloquée'}
                </p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${freeShippingProgress}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="h-full rounded-full bg-[#FF6B00]"
                  />
                </div>
              </div>
            )}

            <AnimatePresence initial={false}>
              {groupedByVendor.map((group) => (
                <motion.section
                  key={group.vendorName}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-6">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
                      Vendu par <span className="text-slate-900">{group.vendorName}</span>
                    </h2>
                    <span className="text-xs font-semibold text-slate-400">
                      {group.items.length} produit{group.items.length > 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {group.items.map((item) => {
                      const itemId = item._id || item.id;
                      const isFavorite = wishlist.includes(itemId);
                      const quantity = Number(item.quantity || 1);
                      const lineTotal = getItemPrice(item) * quantity;
                      const stockBadge = getStockBadge(item);
                      const itemStock = Number(item.stock);
                      const atMax = !isImportCartItem(item)
                        && Number.isFinite(itemStock)
                        && itemStock > 0
                        && quantity >= itemStock;
                      const moq = getMoqRules(item);

                      return (
                        <motion.div layout key={itemId} className="p-4 sm:p-6">
                          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-5">
                            <Link
                              to={`/product/${itemId}`}
                              className="block self-start overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition hover:border-slate-300"
                            >
                              <img
                                src={item.image || item.images?.[0]?.url}
                                alt={item.name}
                                className="aspect-square w-full object-cover"
                              />
                            </Link>

                            <div className="flex min-w-0 flex-col">
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <Link
                                    to={`/product/${itemId}`}
                                    className="line-clamp-2 text-sm font-black leading-snug text-slate-900 transition hover:text-[#FF6B00] sm:text-base"
                                  >
                                    {item.name}
                                  </Link>
                                  <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                                    {item.brand && <span className="font-semibold">{item.brand}</span>}
                                    {item.sku && <span>SKU : {item.sku}</span>}
                                    {item.color && <span>Couleur : {item.color}</span>}
                                    {item.size && <span>Taille : {item.size}</span>}
                                  </div>
                                </div>

                                <div className="shrink-0 text-right">
                                  <p className="text-base font-black text-slate-900 sm:text-lg">{formatMoney(lineTotal)}</p>
                                  {quantity > 1 && (
                                    <p className="text-xs text-slate-400">{formatMoney(getItemPrice(item))} / unité</p>
                                  )}
                                  {moq.soldAsLot && (
                                    <p className="text-xs text-slate-500">Lot de {moq.packSize}</p>
                                  )}
                                </div>
                              </div>

                              {(stockBadge || moq.moq > 1) && (
                                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                                  {stockBadge && (
                                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${stockBadge.cls}`}>
                                      <span className={`h-1.5 w-1.5 rounded-full ${stockBadge.dot}`} />
                                      {stockBadge.label}
                                    </span>
                                  )}
                                  {moq.moq > 1 && (
                                    <span className="text-xs font-semibold text-slate-600">
                                      MOQ fournisseur : {moq.moq} unités{moq.soldAsLot ? ` · lot de ${moq.packSize}` : ''}
                                    </span>
                                  )}
                                </div>
                              )}

                              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                                <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
                                  <button
                                    onClick={() => updateQuantity(itemId, quantity - moq.increment)}
                                    disabled={quantity <= moq.moq}
                                    className={stepperButton}
                                    aria-label="Diminuer la quantité"
                                  >
                                    <Minus className="h-3.5 w-3.5" />
                                  </button>
                                  <span className="w-9 text-center text-sm font-black text-slate-900">{quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(itemId, snapQuantity(item, quantity + moq.increment))}
                                    disabled={atMax}
                                    className={stepperButton}
                                    aria-label="Augmenter la quantité"
                                  >
                                    <Plus className="h-3.5 w-3.5" />
                                  </button>
                                </div>

                                <div className="flex items-center gap-4">
                                  <button
                                    onClick={() => toggleWishlist(item)}
                                    className={`${textAction} ${isFavorite ? '!text-[#FF6B00]' : ''}`}
                                  >
                                    {isFavorite ? 'Dans les favoris' : 'Ajouter aux favoris'}
                                  </button>
                                  <button onClick={() => shareItem(item)} className={textAction}>
                                    Partager
                                  </button>
                                  <button
                                    onClick={() => handleDelete(item)}
                                    className="text-xs font-bold text-rose-600 underline-offset-4 transition hover:text-rose-700 hover:underline"
                                  >
                                    Supprimer
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.section>
              ))}
            </AnimatePresence>

            <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <h2 className="text-base font-black text-slate-900">Code promo</h2>
              <p className="mt-0.5 text-xs text-slate-500">Appliquez votre code avant de passer au paiement.</p>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <div className="relative flex-1">
                  <input
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="EX : DANGO10"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold uppercase tracking-wide outline-none transition placeholder:font-medium placeholder:normal-case placeholder:tracking-normal focus:border-[#FF6B00] focus:bg-white focus:ring-2 focus:ring-orange-100"
                  />
                  {promoCode && (
                    <button
                      onClick={clearPromoCode}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 transition hover:text-slate-500"
                      aria-label="Effacer le code promo"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <button
                  onClick={applyPromoCode}
                  disabled={promoState.loading}
                  className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-black text-white transition hover:bg-[#FF6B00] disabled:opacity-60"
                >
                  {promoState.loading ? 'Application...' : 'Appliquer'}
                </button>
              </div>

              <AnimatePresence>
                {promoState.message && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`mt-3 overflow-hidden rounded-xl border px-3 py-2 text-sm font-semibold ${
                      promoState.success
                        ? 'border-emerald-100 bg-emerald-50 text-emerald-700'
                        : 'border-rose-100 bg-rose-50 text-rose-700'
                    }`}
                  >
                    {promoState.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </section>
          </div>

          <aside className="xl:sticky xl:top-24 xl:self-start">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="h-1 bg-[#FF6B00]" />
              <div className="p-5 sm:p-6">
                <h2 className="text-lg font-black text-slate-900">Résumé de commande</h2>
                <p className="mt-0.5 text-xs text-slate-500">{cartCount} article(s) · {groupedByVendor.length} vendeur(s)</p>

                <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-sm">
                  <div className="flex justify-between gap-4 text-slate-600">
                    <dt>Sous-total</dt>
                    <dd className="font-bold text-slate-900">{formatMoney(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 text-slate-600">
                    <dt>Délai de livraison</dt>
                    <dd className="text-right font-bold text-slate-900">{estimatedDelivery}</dd>
                  </div>
                  {Number(promoPreview?.tax || 0) > 0 && (
                    <div className="flex justify-between gap-4 text-slate-600">
                      <dt>Taxes</dt>
                      <dd className="font-bold text-slate-900">{formatMoney(Number(promoPreview?.tax || 0))}</dd>
                    </div>
                  )}
                  {Number(promoPreview?.discount || 0) > 0 && (
                    <div className="flex justify-between gap-4 text-slate-600">
                      <dt>Réduction</dt>
                      <dd className="font-bold text-emerald-600">-{formatMoney(Number(promoPreview?.discount || 0))}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-5 rounded-2xl bg-[#FFF7F1] p-4 ring-1 ring-orange-100">
                  <div className="flex items-end justify-between gap-4">
                    <span className="text-sm font-bold text-slate-700">Montant final</span>
                    <span className="text-2xl font-black text-[#FF6B00]">{formatMoney(displayTotal)}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <button
                    onClick={handleCheckout}
                    className="w-full rounded-2xl bg-[#FF6B00] px-4 py-4 text-sm font-black text-white shadow-lg shadow-orange-200 transition hover:bg-[#E85F00] hover:shadow-orange-300 active:scale-[0.99]"
                  >
                    Passer au paiement
                  </button>
                  <button
                    onClick={() => navigate('/shopping')}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    Continuer mes achats
                  </button>
                </div>

                <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">
                  Paiement sécurisé · Livraison calculée au paiement
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Spacer for Mobile Sticky checkout bar */}
        <div className="h-20 xl:hidden" />
      </main>

      {/* Sticky Mobile Checkout Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between gap-4 border-t border-slate-200 bg-white/95 px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.18)] backdrop-blur-[6px] xl:hidden">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total ({cartCount})</p>
          <p className="mt-0.5 text-xl font-black leading-none text-[#FF6B00]">{formatMoney(displayTotal)}</p>
        </div>
        <button
          onClick={handleCheckout}
          className="cursor-pointer rounded-xl bg-[#FF6B00] px-6 py-3 text-sm font-black text-white shadow-md shadow-orange-200 transition hover:bg-[#E85F00] active:scale-95"
        >
          Passer au paiement
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default CartPage;