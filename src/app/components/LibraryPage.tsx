"use client"

import { useState } from "react"
import { Search, MoreVertical, Clock, Tag, Heart, Star } from "lucide-react"

type Tab = "video" | "favorito" | "editado" | "exportado"
type Filter = "todos" | "recorte" | "momentos"

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState<Tab>("video")
  const [activeFilter, setActiveFilter] = useState<Filter>("todos")
  const [searchQuery, setSearchQuery] = useState("")

  const videos = [
    {
      id: 1,
      title: "Vídeo Tutorial",
      creator: "João Silva",
      duration: "5:30",
      thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=300&fit=crop",
      tag: "Recorte de IA",
      expiresIn: 12,
    },
    {
      id: 2,
      title: "Apresentação",
      creator: "Maria Santos",
      duration: "8:15",
      thumbnail: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=400&h=300&fit=crop",
      tag: "Encontrar Momentos",
      expiresIn: 8,
    },
    {
      id: 3,
      title: "Webinar",
      creator: "Pedro Costa",
      duration: "12:45",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
      tag: "Recorte de IA",
      expiresIn: 5,
    },
  ]

  const editedVideos = [
    {
      id: 1,
      title: "Vídeo Editado 1",
      duration: "3:20",
      date: "15 Jan 2024",
      thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=300&fit=crop",
      expired: false,
    },
    {
      id: 2,
      title: "Vídeo Editado 2",
      duration: "5:10",
      date: "10 Jan 2024",
      thumbnail: "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=400&h=300&fit=crop",
      expired: true,
    },
    {
      id: 3,
      title: "Vídeo Editado 3",
      duration: "7:30",
      date: "8 Jan 2024",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
      expired: false,
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6 pb-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Biblioteca</h1>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-slate-800/50 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab("video")}
            className={`pb-3 px-2 transition-all whitespace-nowrap ${
              activeTab === "video"
                ? "text-cyan-400 border-b-2 border-cyan-400 font-semibold"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            Vídeo
          </button>
          <button
            onClick={() => setActiveTab("favorito")}
            className={`pb-3 px-2 transition-all whitespace-nowrap ${
              activeTab === "favorito"
                ? "text-cyan-400 border-b-2 border-cyan-400 font-semibold"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            Favorito
          </button>
          <button
            onClick={() => setActiveTab("editado")}
            className={`pb-3 px-2 transition-all whitespace-nowrap ${
              activeTab === "editado"
                ? "text-cyan-400 border-b-2 border-cyan-400 font-semibold"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            Editado
          </button>
          <button
            onClick={() => setActiveTab("exportado")}
            className={`pb-3 px-2 transition-all whitespace-nowrap ${
              activeTab === "exportado"
                ? "text-cyan-400 border-b-2 border-cyan-400 font-semibold"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            Exportado
          </button>
        </div>
      </div>

      {/* Video Tab */}
      {activeTab === "video" && (
        <div>
          {/* Filters */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveFilter("todos")}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap transition-all font-medium ${
                activeFilter === "todos"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30"
                  : "bg-slate-900/50 text-slate-400 hover:bg-slate-800/70 border border-slate-800/50"
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setActiveFilter("recorte")}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap transition-all font-medium ${
                activeFilter === "recorte"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30"
                  : "bg-slate-900/50 text-slate-400 hover:bg-slate-800/70 border border-slate-800/50"
              }`}
            >
              Recorte de IA
            </button>
            <button
              onClick={() => setActiveFilter("momentos")}
              className={`px-5 py-2.5 rounded-full whitespace-nowrap transition-all font-medium ${
                activeFilter === "momentos"
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30"
                  : "bg-slate-900/50 text-slate-400 hover:bg-slate-800/70 border border-slate-800/50"
              }`}
            >
              Encontrar Momentos
            </button>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar vídeos..."
              className="w-full bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-all shadow-xl"
            />
          </div>

          {/* Video List */}
          <div className="space-y-4">
            {videos.map((video) => (
              <div
                key={video.id}
                className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-4 hover:border-cyan-500/50 transition-all hover:shadow-xl group"
              >
                <div className="flex gap-4">
                  <div className="relative">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-32 h-20 rounded-xl object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold mb-1 text-white">{video.title}</h3>
                        <p className="text-sm text-slate-400">{video.creator}</p>
                      </div>
                      <button className="text-slate-400 hover:text-cyan-400 transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3 text-sm flex-wrap">
                      <span className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-4 h-4" />
                        {video.duration}
                      </span>
                      <span className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-400 px-3 py-1 rounded-full text-xs flex items-center gap-1 border border-purple-500/30">
                        <Tag className="w-3 h-3" />
                        {video.tag}
                      </span>
                      <span className="text-slate-500 text-xs">
                        Expira em {video.expiresIn} dias
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Favorito Tab */}
      {activeTab === "favorito" && (
        <div className="flex flex-col items-center justify-center h-96">
          <div className="text-center">
            <div className="bg-gradient-to-br from-pink-500/20 to-rose-500/20 border border-pink-500/30 rounded-full p-8 inline-block mb-6 backdrop-blur-xl">
              <Heart className="w-16 h-16 text-pink-400" />
            </div>
            <p className="text-slate-400 text-lg font-medium">
              Comece a adicionar seus momentos favoritos hoje!
            </p>
          </div>
        </div>
      )}

      {/* Editado Tab */}
      {activeTab === "editado" && (
        <div className="space-y-4">
          {editedVideos.map((video) => (
            <div
              key={video.id}
              className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-2xl p-4 hover:border-cyan-500/50 transition-all hover:shadow-xl group"
            >
              <div className="flex gap-4">
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-32 h-20 rounded-xl object-cover"
                  />
                  {video.expired && (
                    <div className="absolute inset-0 bg-black/70 rounded-xl flex items-center justify-center">
                      <span className="text-red-400 text-xs font-bold">EXPIRADO</span>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold mb-1 text-white">{video.title}</h3>
                      <p className="text-sm text-slate-400">{video.date}</p>
                    </div>
                    <button className="text-slate-400 hover:text-cyan-400 transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Clock className="w-4 h-4" />
                      {video.duration}
                    </span>
                    {video.expired && (
                      <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-xs border border-red-500/30">
                        Expirado
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Exportado Tab */}
      {activeTab === "exportado" && (
        <div className="flex flex-col items-center justify-center h-96">
          <div className="text-center">
            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full p-8 inline-block mb-6 backdrop-blur-xl">
              <Star className="w-16 h-16 text-cyan-400" />
            </div>
            <p className="text-slate-400 text-lg font-medium">
              Nenhum vídeo exportado ainda
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
