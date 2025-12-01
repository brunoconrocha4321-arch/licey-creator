"use client"

import { useState } from "react"
import { ArrowRight, Scissors, Search, FileText, Subtitles, Type, Crop, Sparkles, Upload } from "lucide-react"

export default function HomePage() {
  const [videoInput, setVideoInput] = useState("")

  const features = [
    { icon: Scissors, title: "Recorte de IA", tag: null, gradient: "from-purple-500 to-pink-500" },
    { icon: Search, title: "Encontrar Momentos", tag: null, gradient: "from-blue-500 to-cyan-500" },
    { icon: FileText, title: "Resumo de Vídeo", tag: null, gradient: "from-orange-500 to-red-500" },
    { icon: Type, title: "Transcrição de Vídeo", tag: "Free", gradient: "from-emerald-500 to-teal-500" },
    { icon: Subtitles, title: "Legendas de IA", tag: "Free", gradient: "from-indigo-500 to-purple-500" },
    { icon: Crop, title: "Reenquadramento de IA", tag: "New", gradient: "from-cyan-500 to-blue-500" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6 pb-24">
      {/* Header */}
      <div className="text-center mb-12 mt-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
          Descubra, Crie, Compartilhe
        </h1>
        <p className="text-slate-400 text-lg md:text-xl font-light">
          Aprecie Cada Momento
        </p>
      </div>

      {/* Video Input */}
      <div className="max-w-2xl mx-auto mb-16">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl opacity-30 group-hover:opacity-50 blur transition-opacity"></div>
          <div className="relative">
            <input
              type="text"
              value={videoInput}
              onChange={(e) => setVideoInput(e.target.value)}
              placeholder="Cole o link ou envie seu vídeo"
              className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-3xl px-6 py-5 pr-16 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all shadow-2xl"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full p-3.5 hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-110 active:scale-95">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Upload Button */}
        <div className="mt-4 text-center">
          <button className="inline-flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors text-sm">
            <Upload className="w-4 h-4" />
            <span>ou faça upload do seu arquivo</span>
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <button
              key={index}
              className="relative bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-3xl p-8 hover:border-slate-700 transition-all hover:scale-105 hover:shadow-2xl group overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
              
              {feature.tag && (
                <span className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-xl ${
                  feature.tag === "Free" 
                    ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                    : "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                }`}>
                  {feature.tag}
                </span>
              )}
              
              <div className="relative flex flex-col items-center text-center gap-4">
                <div className={`bg-gradient-to-br ${feature.gradient} rounded-2xl p-5 group-hover:scale-110 transition-transform shadow-lg`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-semibold text-lg">{feature.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-20 mb-8">
        <p className="text-slate-500 flex items-center justify-center gap-2 text-sm">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          Criado com ClipForge AI
        </p>
      </div>
    </div>
  )
}
