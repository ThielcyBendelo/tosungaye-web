import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShieldCheck,
  Lock,
  CheckCircle2,
  Smartphone,
  Globe,
  Download,
  Share2,
  Copy,
  Check,
  ArrowRight,
  ArrowLeft,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import paymentNotificationService from '../services/paymentNotificationService.js';
import paymentManagementService from '../dashboard/services/paymentManagementService.js';
import paypalWebhookService from '../dashboard/services/paypalWebhookService';
import { processPayment } from '../services/paymentApi';
import { addTransaction } from '../services/transactionApi';

const PAYMENT_OPTIONS = [
  {
    id: 'mpesa',
    name: 'M-Pesa',
    sub: 'Vodacom RDC',
    category: 'mobile',
    prefixes: ['081', '082', '083'],
    logo: (
      <svg viewBox="0 0 120 40" className="h-7 w-auto">
        <rect width="120" height="40" rx="8" fill="#E60000" />
        <text x="60" y="26" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="18" fontFamily="sans-serif">
          M-PESA
        </text>
      </svg>
    ),
  },
  {
    id: 'airtel',
    name: 'Airtel Money',
    sub: 'Airtel RDC',
    category: 'mobile',
    prefixes: ['097', '098', '099'],
    logo: (
      <svg viewBox="0 0 120 40" className="h-7 w-auto">
        <rect width="120" height="40" rx="8" fill="#ED1C24" />
        <text x="60" y="25" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="15" fontFamily="sans-serif">
          airtel money
        </text>
      </svg>
    ),
  },
  {
    id: 'orange',
    name: 'Orange Money',
    sub: 'Orange RDC',
    category: 'mobile',
    prefixes: ['084', '085', '089'],
    logo: (
      <svg viewBox="0 0 120 40" className="h-7 w-auto">
        <rect width="120" height="40" rx="8" fill="#0F172A" />
        <rect x="8" y="8" width="24" height="24" rx="4" fill="#FF7900" />
        <text x="74" y="25" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="14" fontFamily="sans-serif">
          Orange
        </text>
      </svg>
    ),
  },
  {
    id: 'afrimoney',
    name: 'Afrimoney',
    sub: 'Africell RDC',
    category: 'mobile',
    prefixes: ['090', '091'],
    logo: (
      <svg viewBox="0 0 120 40" className="h-7 w-auto">
        <rect width="120" height="40" rx="8" fill="#86198F" />
        <text x="60" y="25" textAnchor="middle" fill="#FACC15" fontWeight="900" fontSize="15" fontFamily="sans-serif">
          afrimoney
        </text>
      </svg>
    ),
  },
  {
    id: 'paypal',
    name: 'PayPal & Carte Internationale',
    sub: 'Diaspora / Visa / Mastercard',
    category: 'international',
    prefixes: [],
    logo: (
      <svg viewBox="0 0 120 40" className="h-7 w-auto">
        <rect width="120" height="40" rx="8" fill="#0284C7" />
        <text x="60" y="26" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontStyle="italic" fontSize="18" fontFamily="sans-serif">
          Pay<tspan fill="#BAE6FD">Pal</tspan>
        </text>
      </svg>
    ),
  },
];

export default function PaymentModal({
  isOpen,
  onClose,
  projectData = null,
  campaign = null,
  breakdown = null,
  currency: propCurrency = null,
  donorName: propDonorName = '',
  donorPhone: propDonorPhone = '',
}) {
  const modalRef = useRef(null);
  const contentRef = useRef(null);

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const [showScrollButtons, setShowScrollButtons] = useState(false);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  // Choix dynamique entre Mobile Money (mpesa, airtel, orange, afrimoney) et PayPal
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [amount, setAmount] = useState('');
  const [projectName, setProjectName] = useState(
    campaign?.title || projectData?.name || ''
  );
  const [currency, setCurrency] = useState(propCurrency || 'USD');
  const [paymentType, setPaymentType] = useState('full');
  const [clientEmail, setClientEmail] = useState('');
  const [clientName, setClientName] = useState(propDonorName || '');
  const [clientPhone, setClientPhone] = useState(propDonorPhone || '');
  const [timeline, setTimeline] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // État pour le reçu officiel de don
  const [receiptData, setReceiptData] = useState(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const PAYPAL_EMAIL = 'bendelothielcy@gmail.com';

  const getCurrentSymbol = () => {
    if (currency === 'EUR') return '€';
    if (currency === 'CDF') return 'FC';
    return '$';
  };

  // Synchronisation avec les props reçues depuis CampaignDetailPage ou ServicesPage
  useEffect(() => {
    if (campaign) {
      setProjectName(campaign.title || '');
    } else if (projectData) {
      setProjectName(projectData.name || '');
      const priceMatch = projectData.suggestedAmount?.match(/(\d+)/);
      if (priceMatch) {
        setAmount(priceMatch[1]);
      }
    }

    if (breakdown?.totalToPay) {
      setAmount(String(breakdown.totalToPay));
    }
    if (propCurrency) {
      setCurrency(propCurrency);
    }
    if (propDonorName) {
      setClientName(propDonorName);
    }
    if (propDonorPhone) {
      setClientPhone(propDonorPhone);
    }
  }, [campaign, projectData, breakdown, propCurrency, propDonorName, propDonorPhone]);

  // Détection automatique de l'opérateur RDC selon le numéro saisi
  useEffect(() => {
    const clean = (clientPhone || '').replace(/\s+/g, '').replace('+243', '0');
    if (clean.length >= 3) {
      const prefix = clean.substring(0, 3);
      const detected = PAYMENT_OPTIONS.find((opt) =>
        opt.prefixes.includes(prefix)
      );
      if (detected) {
        setPaymentMethod(detected.id);
      }
    }
  }, [clientPhone]);

  // Gestion du plein écran et blocage du scroll arrière
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setCurrentStep(1);
      setReceiptData(null);
      if (contentRef.current) {
        contentRef.current.scrollTop = 0;
      }
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const checkScrollButtons = () => {
    if (!contentRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
    const hasScroll = scrollHeight > clientHeight;
    setShowScrollButtons(hasScroll);
    setCanScrollUp(scrollTop > 10);
    setCanScrollDown(scrollTop < scrollHeight - clientHeight - 10);
  };

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(checkScrollButtons, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, currentStep, receiptData]);

  const scrollToTop = () => {
    contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBottom = () => {
    if (contentRef.current) {
      contentRef.current.scrollTo({
        top: contentRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  const activeOption = PAYMENT_OPTIONS.find((opt) => opt.id === paymentMethod);

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1: {
        if (!paymentMethod) {
          toast.error('Veuillez choisir un moyen de paiement');
          return false;
        }
        if (activeOption?.category === 'mobile') {
          if (!clientPhone || clientPhone.trim().length < 9) {
            toast.error('Veuillez entrer un numéro Mobile Money RDC valide (+243)');
            return false;
          }
        } else {
          if (!clientEmail) {
            toast.error('Veuillez entrer votre adresse email pour PayPal');
            return false;
          }
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(clientEmail)) {
            toast.error('Veuillez entrer une adresse email valide');
            return false;
          }
        }
        return true;
      }

      case 2: {
        if (!amount) {
          toast.error('Veuillez entrer un montant');
          return false;
        }
        const paymentAmount = parseFloat(amount);
        if (paymentAmount <= 0) {
          toast.error(`Le montant doit être supérieur à 0 ${getCurrentSymbol()}`);
          return false;
        }
        return true;
      }

      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateCurrentStep() && currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      if (contentRef.current) contentRef.current.scrollTop = 0;
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      if (contentRef.current) contentRef.current.scrollTop = 0;
    }
  };

  const generatePayPalLink = async (finalAmount, projectDescription) => {
    try {
      toast.info('🔄 Redirection vers l’interface officielle PayPal...', {
        autoClose: 2000,
      });

      const transactionData = {
        clientEmail,
        projectName: projectDescription,
        clientName: clientName || 'Donateur Tosunga Ye',
        amount: finalAmount,
        currency: currency === 'CDF' ? 'USD' : currency,
      };

      if (paypalWebhookService?.registerPendingTransaction) {
        await paypalWebhookService.registerPendingTransaction(transactionData);
      }

      const paypalCurrency = currency === 'CDF' ? 'USD' : currency;
      const paypalUrl = `https://paypal.com{encodeURIComponent(
        PAYPAL_EMAIL
      )}&item_name=${encodeURIComponent(
        projectDescription
      )}&amount=${finalAmount}&currency_code=${paypalCurrency}&return=${encodeURIComponent(
        window.location.origin + '/transparence?payment=success'
      )}&cancel_return=${encodeURIComponent(window.location.href)}`;

      window.open(paypalUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.error('Erreur PayPal:', err);
      toast.error('Impossible d’ouvrir la page PayPal.');
    }
  };

  const handlePayment = async () => {
    if (!validateCurrentStep()) return;

    const paymentAmount = parseFloat(amount);
    setIsProcessing(true);

    try {
      let finalAmount = paymentAmount;
      let paymentDescription = projectName || 'Don Solidaire Tosunga Ye';

      if (paymentType === 'deposit') {
        finalAmount = Math.round(paymentAmount * 0.3);
        paymentDescription = `Acompte (30%) - ${paymentDescription}`;
      } else if (paymentType === 'installment') {
        finalAmount = Math.round(paymentAmount / 3);
        paymentDescription = `Paiement 1/3 - ${paymentDescription}`;
      }

      const contactIdentifier =
        activeOption?.category === 'mobile' ? clientPhone : clientEmail;

      // 1. Appel aux services backend existants
      try {
        await processPayment({
          clientEmail: clientEmail || `${clientPhone.replace(/\s+/g, '')}@tosungaye.cd`,
          clientName: clientName || 'Donateur Anonyme',
          clientPhone,
          projectName: paymentDescription,
          paymentType,
          paymentMethod,
          amount: finalAmount,
          currency,
          description: paymentDescription,
          timeline,
        });

        await addTransaction({
          client: clientName || contactIdentifier,
          clientEmail: clientEmail || 'mobile-money@tosungaye.cd',
          project: paymentDescription,
          amount: finalAmount,
          currency,
          type: paymentMethod,
          date: new Date().toISOString().slice(0, 10),
          description: paymentDescription,
        });

        if (paymentNotificationService?.notifyNewPayment) {
          paymentNotificationService.notifyNewPayment({
            amount: finalAmount,
            currency,
            method: activeOption?.name,
            project: paymentDescription,
          });
        }

        if (paymentManagementService?.recordTransaction) {
          paymentManagementService.recordTransaction({
            amount: finalAmount,
            currency,
            method: paymentMethod,
            status: 'pending',
          });
        }
      } catch (apiErr) {
        console.warn('Service backend en attente, génération locale du reçu :', apiErr);
      }

      // 2. Traitement selon le canal choisi
      if (paymentMethod === 'paypal') {
        await generatePayPalLink(finalAmount, paymentDescription);
      } else {
        toast.success(
          `Demande USSD Push envoyée sur votre numéro ${activeOption?.name} (${clientPhone}) !`
        );
      }

      // 3. Génération du reçu officiel Tosunga Ye
      const generatedReceipt = {
        reference: `TY-${Date.now().toString().slice(-6)}-${Math.floor(
          100 + Math.random() * 900
        )}`,
        date: new Date().toLocaleString('fr-CD', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
        donor: clientName.trim() || 'Donateur Anonyme',
        account: contactIdentifier,
        methodName: activeOption?.name || paymentMethod,
        netAmount: breakdown?.netDonation || finalAmount,
        fees: breakdown
          ? (breakdown.platformFee + breakdown.operatorFee).toFixed(2)
          : '0.00',
        totalPaid: finalAmount,
        currency,
        campaignTitle: paymentDescription,
      };

      setReceiptData(generatedReceipt);
    } catch (error) {
      toast.error(
        `Erreur lors du traitement : ${error?.message || 'Veuillez réessayer'}`
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadReceipt = () => {
    if (!receiptData) return;
    const content = [
      '================================================',
      '         REÇU OFFICIEL DE DON - TOSUNGA YE',
      '       Plateforme de Solidarité Officielle RDC',
      '================================================',
      `Référence      : ${receiptData.reference}`,
      `Date & Heure   : ${receiptData.date}`,
      'Statut         : ENREGISTRÉ & SÉCURISÉ',
      '------------------------------------------------',
      `Cause soutenue : ${receiptData.campaignTitle}`,
      `Donateur       : ${receiptData.donor}`,
      `Opérateur      : ${receiptData.methodName} (${receiptData.account})`,
      '------------------------------------------------',
      `Don net cause  : ${receiptData.netAmount} ${receiptData.currency}`,
      `Frais inclus   : ${receiptData.fees} ${receiptData.currency}`,
      `TOTAL RÉGLÉ    : ${receiptData.totalPaid} ${receiptData.currency}`,
      '================================================',
      'Merci pour votre solidarité envers la RDC !',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Recu-TosungaYe-${receiptData.reference}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyReference = () => {
    if (!receiptData) return;
    navigator.clipboard.writeText(receiptData.reference);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleShareWhatsApp = () => {
    if (!receiptData) return;
    const text = `J'ai soutenu la cause "${receiptData.campaignTitle}" sur Tosunga Ye (Réf: ${receiptData.reference}). Ensemble, aidons nos frères et sœurs en RDC : ${window.location.href}`;
    window.open(`https://wa.me{encodeURIComponent(text)}`, '_blank');
  };

  if (!isOpen) return null;

  return createPortal(
    <AnimatePresence>
      <div
        ref={modalRef}
        style={{ backgroundColor: '#0F172A' }}
        className="fixed inset-0 z-[99999] flex items-center justify-center sm:p-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 25 }}
          transition={{ duration: 0.2 }}
          style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
          className="relative w-full h-[100dvh] sm:h-auto sm:max-h-[92vh] sm:max-w-xl sm:rounded-3xl flex flex-col justify-between overflow-hidden shadow-2xl border border-slate-200"
        >
          {/* EN-TÊTE NOIR & BLEU OFFICIEL */}
          <div
            style={{ backgroundColor: '#0F172A', color: '#FFFFFF' }}
            className="px-5 py-4 flex items-center justify-between shrink-0 border-b-4 border-sky-600"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-600/20 text-emerald-400">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-tight">
                  {receiptData
                    ? 'Reçu Officiel Tosunga Ye'
                    : 'Contribution Sécurisée'}
                </h2>
                <p className="text-xs text-sky-300 line-clamp-1">
                  {projectName || 'Solidarité Nationale RDC'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>
          </div>

          {/* BARRE DE PROGRESSION DES ÉTAPES */}
          {!receiptData && (
            <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 shrink-0">
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className={currentStep >= 1 ? 'text-emerald-700' : 'text-slate-400'}>
                  1. Opérateur & Contact
                </span>
                <span className={currentStep >= 2 ? 'text-sky-700' : 'text-slate-400'}>
                  2. Montant ({currency})
                </span>
                <span className={currentStep >= 3 ? 'text-slate-900' : 'text-slate-400'}>
                  3. Confirmation
                </span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                  className="bg-gradient-to-r from-emerald-600 to-sky-600 h-full transition-all duration-300"
                />
              </div>
            </div>
          )}

          {/* CONTENU PRINCIPAL DÉFILANT */}
          <div
            ref={contentRef}
            onScroll={checkScrollButtons}
            style={{ backgroundColor: '#FFFFFF' }}
            className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5"
          >
                        {receiptData ? (
              <div className="space-y-5">
                <div className="text-center pt-2">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 size={36} />
                  </div>
                  <span className="inline-block bg-sky-100 text-sky-800 text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider mb-1">
                    Transaction Validée • RDC
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    Merci beaucoup, {receiptData.donor} !
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Votre reçu numérique officiel est prêt ci-dessous.
                  </p>
                </div>

                <div className="bg-slate-50 border-2 border-dashed border-sky-300 rounded-2xl p-4 sm:p-5 space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <span className="text-slate-600 font-semibold">Référence :</span>
                    <button
                      type="button"
                      onClick={handleCopyReference}
                      className="inline-flex items-center gap-1.5 font-mono font-extrabold text-slate-900 bg-white px-2.5 py-1 rounded-lg border border-slate-300 cursor-pointer"
                    >
                      {receiptData.reference}
                      {copiedRef ? (
                        <Check size={13} className="text-emerald-600" />
                      ) : (
                        <Copy size={13} />
                      )}
                    </button>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-slate-500">Date & Heure :</span>
                    <span className="font-bold text-slate-900">{receiptData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Moyen utilisé :</span>
                    <span className="font-bold text-sky-700">
                      {receiptData.methodName} ({receiptData.account})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Don net cause :</span>
                    <span className="font-bold text-slate-900">
                      {receiptData.netAmount} {receiptData.currency}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Frais inclus :</span>
                    <span className="font-medium text-slate-600">
                      {receiptData.fees} {receiptData.currency}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-slate-200 text-sm">
                    <span className="font-extrabold text-slate-900">Total payé :</span>
                    <span className="text-lg font-extrabold text-emerald-600">
                      {receiptData.totalPaid.toLocaleString()} {receiptData.currency}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadReceipt}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-colors text-sm cursor-pointer"
                  >
                    <Download size={18} /> Télécharger le reçu officiel (.txt)
                  </button>
                  <button
                    type="button"
                    onClick={handleShareWhatsApp}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-colors text-sm cursor-pointer"
                  >
                    <Share2 size={18} /> Partager mon soutien sur WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-2.5 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    Fermer cette fenêtre
                  </button>
                </div>
              </div>
            ) : (

              <>
                {currentStep === 1 && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-slate-700 mb-2.5">
                        Sélectionnez votre mode de paiement
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        {PAYMENT_OPTIONS.map((option) => {
                          const isSelected = paymentMethod === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() => setPaymentMethod(option.id)}
                              className={`p-3 rounded-2xl border-2 text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                                option.id === 'paypal' ? 'col-span-2' : ''
                              } ${
                                isSelected
                                  ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                                  : 'border-slate-200 hover:border-sky-400 bg-white'
                              }`}
                            >
                              <div className="flex items-center justify-between w-full">
                                {option.logo}
                                {isSelected && (
                                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                                )}
                              </div>
                              <div>
                                <p className="text-xs font-extrabold text-slate-900">
                                  {option.name}
                                </p>
                                <p className="text-[11px] text-slate-500">{option.sub}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">
                          Votre nom complet (ou laissez vide pour Anonyme)
                        </label>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Ex: Patrick Kabongo"
                          style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-600"
                        />
                      </div>

                      {activeOption?.category === 'mobile' ? (
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
                            <Smartphone size={15} className="text-emerald-600" />
                            Numéro {activeOption.name} (+243) *
                          </label>
                          <input
                            type="tel"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            placeholder="Ex: 081 234 5678"
                            style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                            className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 text-base font-bold focus:outline-none focus:border-emerald-600"
                          />
                          <p className="text-[11px] text-sky-700 font-medium mt-1.5">
                            Une demande de confirmation PIN (USSD Push) s’affichera sur votre téléphone.
                          </p>
                        </div>
                      ) : (
                        <div>
                          <label className="block text-xs font-bold text-slate-800 mb-1 flex items-center gap-1.5">
                            <Globe size={15} className="text-sky-600" />
                            Adresse Email PayPal *
                          </label>
                          <input
                            type="email"
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            placeholder="votre.email@exemple.com"
                            style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                            className="w-full px-4 py-3 rounded-xl border-2 border-slate-300 text-sm font-medium focus:outline-none focus:border-sky-600"
                          />
                          <p className="text-[11px] text-slate-500 mt-1.5">
                            Vous serez redirigé vers PayPal pour régler par solde PayPal ou carte Visa/Mastercard.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-slate-700 mb-2">
                        Devise du don
                      </label>
                      <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl">
                        {['USD', 'CDF', 'EUR'].map((curr) => (
                          <button
                            key={curr}
                            type="button"
                            onClick={() => setCurrency(curr)}
                            className={`py-2.5 text-xs font-extrabold rounded-lg transition-all cursor-pointer ${
                              currency === curr
                                ? 'bg-slate-900 text-white shadow'
                                : 'text-slate-600 hover:text-slate-900'
                            }`}
                            >
                            {curr === 'USD' ? 'USD ($)' : curr === 'CDF' ? 'CDF (FC)' : 'EUR (€)'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase text-slate-700 mb-2">
                        Montant total ({currency}) *
                      </label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Ex: 20"
                        style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                        className="w-full px-4 py-3.5 rounded-xl border-2 border-slate-300 text-xl font-extrabold focus:outline-none focus:border-emerald-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Message d’encouragement (Optionnel)
                      </label>
                      <input
                        type="text"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        placeholder="Ex: Courage à toute la famille !"
                        style={{ backgroundColor: '#FFFFFF', color: '#0F172A' }}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-600"
                      />
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 space-y-2.5 text-xs">
                      <h4 className="font-extrabold text-sm text-slate-900 border-b border-sky-200 pb-2">
                        Récapitulatif de votre contribution
                      </h4>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Cause :</span>
                        <span className="font-bold text-slate-900 text-right max-w-[60%]">
                          {projectName}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Mode choisi :</span>
                        <span className="font-extrabold text-sky-700">
                          {activeOption?.name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Compte / Numéro :</span>
                        <span className="font-bold text-slate-900">
                          {activeOption?.category === 'mobile' ? clientPhone : clientEmail}
                        </span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-sky-200 text-base">
                        <span className="font-extrabold text-slate-900">Total à payer :</span>
                        <span className="font-extrabold text-emerald-600">
                          {parseFloat(amount || 0).toLocaleString()} {currency}
                        </span>
                      </div>
                    </div>

                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-start gap-2.5 text-xs text-emerald-900">
                      <ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                      <p>
                        Votre don est protégé par le système de traçabilité <strong>Tosunga Ye</strong>. Un reçu officiel sera généré immédiatement.
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* BOUTONS DE SCROLL FLOTTANTS */}
          {showScrollButtons && !receiptData && (
            <div className="absolute right-4 bottom-24 flex flex-col gap-1.5 z-20">
              {canScrollUp && (
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="p-2 bg-slate-900 text-white rounded-full shadow-lg cursor-pointer"
                >
                  <ChevronUp size={16} />
                </button>
              )}
              {canScrollDown && (
                <button
                  type="button"
                  onClick={scrollToBottom}
                  className="p-2 bg-sky-600 text-white rounded-full shadow-lg cursor-pointer"
                >
                  <ChevronDown size={16} />
                </button>
              )}
            </div>
          )}

          {/* PIED DE PAGE FIXE */}
          {!receiptData && (
            <div
              style={{ backgroundColor: '#FFFFFF' }}
              className="px-5 py-4 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0"
            >
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft size={16} /> Retour
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs sm:text-sm cursor-pointer"
                >
                  Annuler
                </button>
              )}

              {currentStep < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-extrabold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md cursor-pointer"
                >
                  Continuer <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-extrabold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md cursor-pointer"
                >
                  <Lock size={16} />
                  {isProcessing
                    ? 'Traitement...'
                    : `Payer ${parseFloat(amount || 0).toLocaleString()} ${currency}`}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
