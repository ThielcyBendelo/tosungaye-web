export interface TransactionBreakdown {
  netDonation: number;      // Ce qui va réellement au malade / bénéficiaire
  platformFee: number;      // Commission Tosunga Ye (ex: 5%)
  operatorFee: number;      // Frais opérateur Mobile Money / Carte (ex: 3.5%)
  totalToPay: number;       // Montant total débité au donateur
}

const PLATFORM_FEE_RATE = 0.05; // 5% pour Tosunga Ye
const OPERATOR_FEE_RATE = 0.035; // ~3.5% frais moyens agrégateur RDC (CinetPay/Mobile Money)

export function calculateTransactionFees(
  netDonation: number,
  currency: "USD" | "CDF"
): TransactionBreakdown {
  const rawPlatformFee = netDonation * PLATFORM_FEE_RATE;
  const rawOperatorFee = (netDonation + rawPlatformFee) * OPERATOR_FEE_RATE;

  // Arrondi propre selon la devise (2 décimales pour USD, entier pour CDF)
  const round = (val: number) =>
    currency === "USD" ? Math.round(val * 100) / 100 : Math.ceil(val);

  const platformFee = round(rawPlatformFee);
  const operatorFee = round(rawOperatorFee);
  const totalToPay = round(netDonation + platformFee + operatorFee);

  return {
    netDonation,
    platformFee,
    operatorFee,
    totalToPay,
  };
}
