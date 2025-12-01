"use client"

import { Check, Crown, Upload, Database, Sparkles, User, Settings as SettingsIcon, CreditCard, LogOut } from "lucide-react"

interface SettingsPageProps {
  onNavigateToPayment?: () => void
}

export default function SettingsPage({ onNavigateToPayment }: SettingsPageProps) {
  const benefits = [
    { icon: Sparkles, text: "1500 créditos" },
    { icon: null, text: "750 min recorte" },
    { icon: null, text: "750 min encontrar momentos" },
    { icon: null, text: "3000 min legendas IA" },
    { icon: null, text: "1500 resumos" },
    { icon: Upload, text: "Upload pelo Google Drive" },
    { icon: Database, text: "Armazenamento 15 dias" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6 pb-24">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Configurações</h1>
        <p className="text-slate-400">Gerencie sua conta e plano</p>
      </div>

      {/* Plan Card */}
      <div className="max-w-2xl mx-auto">
        <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border-2 border-cyan-500/50 rounded-3xl p-8 mb-6 overflow-hidden shadow-2xl shadow-cyan-500/20">
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 opacity-50"></div>
          
          {/* Plan Header */}
          <div className="relative flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl p-4 shadow-lg shadow-cyan-500/50">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white">Standard</h2>
                <p className="text-sm text-cyan-400 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Oferta por tempo limitado
                </p>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="relative mb-8">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-slate-500 line-through text-2xl font-medium">R$ 13,99</span>
              <span className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">R$ 4,99</span>
              <span className="text-slate-400 text-lg">/mês</span>
            </div>
            <div className="inline-block bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-full px-4 py-1.5">
              <p className="text-sm text-emerald-400 font-semibold">
                💰 Economize mais de 60% com esta oferta especial
              </p>
            </div>
          </div>

          {/* Benefits */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 bg-slate-900/50 backdrop-blur-xl rounded-xl p-3 border border-slate-800/50">
                <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg p-2 flex-shrink-0">
                  {benefit.icon ? (
                    <benefit.icon className="w-4 h-4 text-cyan-400" />
                  ) : (
                    <Check className="w-4 h-4 text-cyan-400" />
                  )}
                </div>
                <span className="text-slate-300 text-sm font-medium">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* Subscribe Button */}
          <button 
            onClick={onNavigateToPayment}
            className="relative w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 rounded-2xl hover:shadow-xl hover:shadow-cyan-500/50 transition-all hover:scale-105 active:scale-95 overflow-hidden group"
          >
            <span className="relative z-10">Inscrever-se Agora</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>

        {/* Additional Settings */}
        <div className="space-y-4">
          <button className="w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 text-left hover:border-cyan-500/50 transition-all hover:shadow-xl group">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-3 group-hover:scale-110 transition-transform">
                <User className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-white">Perfil</h3>
                <p className="text-sm text-slate-400">Editar informações pessoais</p>
              </div>
            </div>
          </button>

          <button className="w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 text-left hover:border-cyan-500/50 transition-all hover:shadow-xl group">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-xl p-3 group-hover:scale-110 transition-transform">
                <SettingsIcon className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-white">Preferências</h3>
                <p className="text-sm text-slate-400">Ajustar configurações do app</p>
              </div>
            </div>
          </button>

          <button className="w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 text-left hover:border-cyan-500/50 transition-all hover:shadow-xl group">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 rounded-xl p-3 group-hover:scale-110 transition-transform">
                <CreditCard className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-white">Histórico de Pagamentos</h3>
                <p className="text-sm text-slate-400">Ver transações anteriores</p>
              </div>
            </div>
          </button>

          <button className="w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-5 text-left hover:border-red-500/50 transition-all hover:shadow-xl hover:shadow-red-500/20 group">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-red-500/20 to-rose-500/20 border border-red-500/30 rounded-xl p-3 group-hover:scale-110 transition-transform">
                <LogOut className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-red-400">Sair</h3>
                <p className="text-sm text-slate-400">Desconectar da sua conta</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
