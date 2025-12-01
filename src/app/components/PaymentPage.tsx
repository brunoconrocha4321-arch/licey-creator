"use client"

import { useState } from "react"
import { Check, Crown, Sparkles, CreditCard, Lock, ArrowLeft, Zap, Star } from "lucide-react"

export default function PaymentPage({ onBack }: { onBack: () => void }) {
  const [selectedPlan, setSelectedPlan] = useState<"basic" | "standard" | "premium">("standard")
  const [paymentMethod, setPaymentMethod] = useState<"card" | "pix">("card")
  const [cardNumber, setCardNumber] = useState("")
  const [cardName, setCardName] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCvv, setCardCvv] = useState("")

  const plans = {
    basic: {
      name: "Basic",
      price: 2.99,
      originalPrice: 9.99,
      discount: 70,
      color: "from-slate-500 to-slate-600",
      benefits: [
        "500 créditos/mês",
        "250 min recorte",
        "250 min encontrar momentos",
        "1000 min legendas IA",
        "500 resumos",
        "Armazenamento 7 dias",
        "Suporte por email"
      ]
    },
    standard: {
      name: "Standard",
      price: 4.99,
      originalPrice: 13.99,
      discount: 64,
      color: "from-cyan-500 to-blue-500",
      popular: true,
      benefits: [
        "1500 créditos/mês",
        "750 min recorte",
        "750 min encontrar momentos",
        "3000 min legendas IA",
        "1500 resumos",
        "Upload pelo Google Drive",
        "Suporte VIP no Discord",
        "Armazenamento 15 dias"
      ]
    },
    premium: {
      name: "Premium",
      price: 9.99,
      originalPrice: 29.99,
      discount: 67,
      color: "from-purple-500 to-pink-500",
      benefits: [
        "5000 créditos/mês",
        "2500 min recorte",
        "2500 min encontrar momentos",
        "10000 min legendas IA",
        "5000 resumos",
        "Upload ilimitado",
        "Suporte prioritário 24/7",
        "Armazenamento 30 dias",
        "Acesso antecipado a novos recursos",
        "API de integração"
      ]
    }
  }

  const currentPlan = plans[selectedPlan]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6 pb-24">
      {/* Header */}
      <div className="mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
          Escolha seu Plano
        </h1>
        <p className="text-slate-400">Desbloqueie todo o potencial do ClipForge AI</p>
      </div>

      {/* Plans Selection */}
      <div className="max-w-6xl mx-auto mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(plans).map(([key, plan]) => (
            <button
              key={key}
              onClick={() => setSelectedPlan(key as "basic" | "standard" | "premium")}
              className={`relative bg-slate-900/50 backdrop-blur-xl border-2 rounded-3xl p-6 transition-all hover:scale-105 ${
                selectedPlan === key 
                  ? `border-cyan-500 shadow-2xl shadow-cyan-500/30` 
                  : "border-slate-800/50 hover:border-slate-700"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                    <Star className="w-3 h-3" />
                    MAIS POPULAR
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`inline-block bg-gradient-to-br ${plan.color} rounded-2xl p-4 mb-4`}>
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-slate-500 line-through text-lg">R$ {plan.originalPrice.toFixed(2)}</span>
                  <span className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    R$ {plan.price.toFixed(2)}
                  </span>
                </div>
                <span className="text-slate-400 text-sm">/mês</span>
                <div className="mt-2">
                  <span className="inline-block bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/30">
                    {plan.discount}% OFF
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {plan.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Payment Form */}
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-cyan-400" />
            Informações de Pagamento
          </h2>

          {/* Payment Method Selection */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setPaymentMethod("card")}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                paymentMethod === "card"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-800"
              }`}
            >
              Cartão de Crédito
            </button>
            <button
              onClick={() => setPaymentMethod("pix")}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                paymentMethod === "pix"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30"
                  : "bg-slate-800/50 text-slate-400 hover:bg-slate-800"
              }`}
            >
              PIX
            </button>
          </div>

          {paymentMethod === "card" ? (
            <div className="space-y-6">
              {/* Card Number */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Número do Cartão
                </label>
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all"
                />
              </div>

              {/* Card Name */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Nome no Cartão
                </label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="João Silva"
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all"
                />
              </div>

              {/* Expiry and CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Validade
                  </label>
                  <input
                    type="text"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/AA"
                    maxLength={5}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    placeholder="123"
                    maxLength={4}
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="inline-block bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-2xl p-8 mb-6">
                <Zap className="w-16 h-16 text-cyan-400 mx-auto" />
              </div>
              <h3 className="text-xl font-bold mb-2">Pagamento via PIX</h3>
              <p className="text-slate-400 mb-6">
                Após confirmar, você receberá um QR Code para pagamento instantâneo
              </p>
              <div className="bg-slate-800/50 rounded-xl p-4 text-sm text-slate-300">
                <p className="mb-2">✓ Aprovação instantânea</p>
                <p className="mb-2">✓ Sem taxas adicionais</p>
                <p>✓ Seguro e rápido</p>
              </div>
            </div>
          )}

          {/* Order Summary */}
          <div className="mt-8 bg-slate-800/50 rounded-2xl p-6">
            <h3 className="font-semibold mb-4 text-lg">Resumo do Pedido</h3>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-slate-300">
                <span>Plano {currentPlan.name}</span>
                <span>R$ {currentPlan.originalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-400 font-semibold">
                <span>Desconto ({currentPlan.discount}%)</span>
                <span>- R$ {(currentPlan.originalPrice - currentPlan.price).toFixed(2)}</span>
              </div>
              <div className="border-t border-slate-700 pt-3 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  R$ {currentPlan.price.toFixed(2)}/mês
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 text-center">
              Renovação automática. Cancele quando quiser.
            </p>
          </div>

          {/* Submit Button */}
          <button className="w-full mt-8 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 rounded-2xl hover:shadow-xl hover:shadow-cyan-500/50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
            <Lock className="w-5 h-5" />
            <span>Confirmar Pagamento Seguro</span>
          </button>

          {/* Security Badge */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
            <Lock className="w-4 h-4" />
            <span>Pagamento 100% seguro e criptografado</span>
          </div>
        </div>
      </div>
    </div>
  )
}
