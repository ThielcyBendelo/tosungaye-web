import { NextResponse } from "next/server";
import { calculateTransactionFees } from "@/lib/fees";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { campaignId, netAmount, currency, donorName, donorPhone } = body;

    // Calcul sécurisé côté serveur (ne jamais faire confiance au calcul du client)
    const breakdown = calculateTransactionFees(Number(netAmount), currency);
    const transactionId = `TSY-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // TODO: Enregistrer dans Supabase/PostgreSQL avec les colonnes détaillées :
    // {
    //   transaction_ref: transactionId,
    //   campaign_id: campaignId,
    //   net_amount: breakdown.netDonation,
    //   platform_fee: breakdown.platformFee,
    //   operator_fee: breakdown.operatorFee,
    //   total_paid: breakdown.totalToPay,
    //   currency,
    //   status: 'pending'
    // }

    const paymentPayload = {
      apikey: process.env.CINETPAY_API_KEY,
      site_id: process.env.CINETPAY_SITE_ID,
      transaction_id: transactionId,
      amount: breakdown.totalToPay, // Le donateur paie le total incluant les frais
      currency: currency,
      description: `Don Tosunga Ye #${campaignId}`,
      notify_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/payment`,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/cagnottes/${campaignId}?status=success`,
      channels: "ALL",
      customer_name: donorName || "Donateur Solidaire",
      customer_phone_number: donorPhone,
    };

    const response = await fetch("https://cinetpay.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(paymentPayload),
    });

    const data = await response.json();

    if (data.code === "201") {
      return NextResponse.json({
        paymentUrl: data.data.payment_url,
        breakdown,
      });
    }

    return NextResponse.json({ error: data.message }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Erreur serveur lors du paiement" }, { status: 500 });
  }
}
