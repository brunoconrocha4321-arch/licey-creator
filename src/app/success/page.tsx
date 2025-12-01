'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle, Sparkles, ArrowRight, Home } from 'lucide-react';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    // Simular verificação do pagamento
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-blue-900 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl mx-auto mb-4 flex items-center justify-center animate-pulse">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Verificando pagamento...</h2>
          <p className="text-slate-400">Aguarde um momento</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-blue-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 text-center">
          {/* Ícone de Sucesso */}
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center animate-bounce">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>

          {/* Título */}
          <h1 className="text-3xl font-bold text-white mb-3">
            Pagamento Aprovado! 🎉
          </h1>
          <p className="text-slate-300 mb-6">
            Sua assinatura foi ativada com sucesso
          </p>

          {/* Benefícios Liberados */}
          <div className="bg-slate-900/50 rounded-xl p-6 mb-6 text-left">
            <h3 className="text-white font-bold mb-4 text-center">Recursos Liberados:</h3>
            <ul className="space-y-3">
              {[
                'Recorte automático de vídeos',
                'Uso ilimitado da IA',
                'Download sem marca d\'água',
                'Acesso à comunidade premium',
                'Legendas automáticas',
                'Todos os estilos de edição'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Informações */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
            <p className="text-blue-300 text-sm">
              Um email de confirmação foi enviado para você com todos os detalhes da sua assinatura.
            </p>
          </div>

          {/* Botões */}
          <div className="space-y-3">
            <button
              onClick={() => router.push('/')}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-purple-500 hover:to-blue-500 transition-all flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Ir para o Dashboard
            </button>
            
            <button
              onClick={() => router.push('/settings')}
              className="w-full bg-slate-700 text-white py-3 rounded-xl font-medium hover:bg-slate-600 transition-all"
            >
              Ver Configurações
            </button>
          </div>

          {/* Session ID (para debug) */}
          {sessionId && (
            <p className="text-slate-500 text-xs mt-6">
              ID da sessão: {sessionId.slice(0, 20)}...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
