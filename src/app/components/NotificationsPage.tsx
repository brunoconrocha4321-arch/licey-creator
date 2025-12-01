"use client"

import { Bell, CheckCircle, Info, AlertCircle } from "lucide-react"

export default function NotificationsPage() {
  const notifications = [
    {
      id: 1,
      type: "success",
      title: "Vídeo processado com sucesso",
      message: "Seu vídeo 'Tutorial IA' foi processado e está pronto para edição.",
      time: "5 min atrás",
      icon: CheckCircle,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
    },
    {
      id: 2,
      type: "info",
      title: "Novo recurso disponível",
      message: "Experimente o novo Reenquadramento de IA para criar Shorts automaticamente.",
      time: "2 horas atrás",
      icon: Info,
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/30",
    },
    {
      id: 3,
      type: "warning",
      title: "Vídeo expirando em breve",
      message: "O vídeo 'Apresentação' expira em 2 dias. Exporte agora para não perder.",
      time: "1 dia atrás",
      icon: AlertCircle,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white p-6 pb-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Notificações</h1>
        <p className="text-slate-400">Fique por dentro de tudo</p>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-slate-900/50 backdrop-blur-xl border ${notification.border} rounded-2xl p-5 hover:border-opacity-100 transition-all hover:shadow-xl group`}
          >
            <div className="flex gap-4">
              <div className={`${notification.bg} border ${notification.border} rounded-xl p-3 h-fit group-hover:scale-110 transition-transform`}>
                <notification.icon className={`w-6 h-6 ${notification.color}`} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1 text-white">{notification.title}</h3>
                <p className="text-sm text-slate-400 mb-2 leading-relaxed">{notification.message}</p>
                <span className="text-xs text-slate-500">{notification.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State (commented for demo) */}
      {/* <div className="flex flex-col items-center justify-center h-96">
        <div className="text-center">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 rounded-full p-8 inline-block mb-6">
            <Bell className="w-16 h-16 text-slate-600" />
          </div>
          <p className="text-slate-400 text-lg font-medium">
            Nenhuma notificação no momento
          </p>
        </div>
      </div> */}
    </div>
  )
}
