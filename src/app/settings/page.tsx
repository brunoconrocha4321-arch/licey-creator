'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, Crown, CreditCard, Calendar, 
  CheckCircle, XCircle, AlertCircle, ExternalLink,
  Settings as SettingsIcon, Bell, Shield, User
} from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);

  // Simulação de dados do usuário (em produção, viria do banco de dados)
  const userSubscription = {
    status: 'active', // active, canceled, expired
    plan: 'monthly', // monthly, yearly
    customerId: 'cus_example123',
    subscriptionId: 'sub_example123',
    currentPeriodEnd: new Date('2024-02-28'),
    cancelAtPeriodEnd: false,
  };

  const handleManagePayment = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/manage-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId: userSubscription.customerId,
          action: 'portal',
        }),
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Erro ao abrir portal:', error);
      alert('Erro ao abrir portal de pagamento');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    if (!confirm('Tem certeza que deseja cancelar sua assinatura? Você ainda terá acesso até o final do período pago.')) {
      return;
    }

    setCancelLoading(true);
    try {
      const response = await fetch('/api/manage-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId: userSubscription.customerId,
          action: 'cancel',
        }),
      });

      const data = await response.json();
      if (data.success) {
        alert('Assinatura cancelada com sucesso. Você terá acesso até ' + new Date(data.cancelAt * 1000).toLocaleDateString());
        window.location.reload();
      }
    } catch (error) {
      console.error('Erro ao cancelar:', error);
      alert('Erro ao cancelar assinatura');
    } finally {
      setCancelLoading(false);
    }
  };

  const getStatusBadge = () => {
    switch (userSubscription.status) {
      case 'active':
        return (
          <div className="flex items-center gap-2 bg-green-500/20 border border-green-500/50 rounded-full px-4 py-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-green-300 font-medium">Ativa</span>
          </div>
        );
      case 'canceled':
        return (
          <div className="flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/50 rounded-full px-4 py-2">
            <AlertCircle className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-300 font-medium">Cancelada</span>
          </div>
        );
      case 'expired':
        return (
          <div className="flex items-center gap-2 bg-red-500/20 border border-red-500/50 rounded-full px-4 py-2">
            <XCircle className="w-5 h-5 text-red-400" />
            <span className="text-red-300 font-medium">Expirada</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-xl border-b border-slate-800/50 sticky top-0 z-50">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => router.push('/')}
            className="p-2 hover:bg-slate-800 rounded-xl transition-all"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-xl font-bold text-white">Configurações</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Status da Assinatura */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <Crown className="w-6 h-6 text-yellow-300" />
              </div>
              <div>
                <p className="text-purple-200 text-sm">Plano Atual</p>
                <h2 className="text-2xl font-bold text-white">
                  {userSubscription.plan === 'monthly' ? 'Mensal' : 'Anual'}
                </h2>
              </div>
            </div>
            {getStatusBadge()}
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-purple-200">Valor</span>
              <span className="text-white font-bold">
                {userSubscription.plan === 'monthly' ? 'R$ 50,00/mês' : 'R$ 250,00/ano'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-purple-200">Próxima cobrança</span>
              <span className="text-white font-medium">
                {userSubscription.currentPeriodEnd.toLocaleDateString('pt-BR')}
              </span>
            </div>
            {userSubscription.cancelAtPeriodEnd && (
              <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-3 mt-3">
                <p className="text-yellow-300 text-sm">
                  ⚠️ Sua assinatura será cancelada em {userSubscription.currentPeriodEnd.toLocaleDateString('pt-BR')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Gerenciar Pagamento */}
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-purple-400" />
            Gerenciar Pagamento
          </h3>
          <p className="text-slate-400 text-sm mb-4">
            Atualize seu método de pagamento, veja histórico de faturas e muito mais.
          </p>
          <button
            onClick={handleManagePayment}
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              'Abrindo...'
            ) : (
              <>
                <ExternalLink className="w-5 h-5" />
                Abrir Portal de Pagamento
              </>
            )}
          </button>
        </div>

        {/* Recursos Inclusos */}
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
          <h3 className="text-white font-bold mb-4">Recursos Inclusos</h3>
          <ul className="space-y-3">
            {[
              'Vídeos ilimitados',
              'Cortes ilimitados',
              'Sem marca d\'água',
              'Acesso à comunidade',
              'Legendas automáticas',
              'Todos os estilos de edição',
              'Suporte prioritário'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-300">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Outras Configurações */}
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 overflow-hidden">
          {[
            { icon: <User />, label: 'Perfil', description: 'Editar informações pessoais' },
            { icon: <Bell />, label: 'Notificações', description: 'Gerenciar alertas' },
            { icon: <Shield />, label: 'Privacidade', description: 'Configurações de segurança' },
          ].map((item, i) => (
            <button
              key={i}
              className="w-full flex items-center gap-4 p-4 hover:bg-slate-700/50 transition-all border-b border-slate-700/50 last:border-b-0"
            >
              <div className="text-purple-400">{item.icon}</div>
              <div className="flex-1 text-left">
                <p className="text-white font-medium">{item.label}</p>
                <p className="text-slate-400 text-sm">{item.description}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Cancelar Assinatura */}
        {!userSubscription.cancelAtPeriodEnd && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
            <h3 className="text-red-400 font-bold mb-2">Cancelar Assinatura</h3>
            <p className="text-slate-400 text-sm mb-4">
              Você ainda terá acesso até o final do período pago. Seus dados serão mantidos caso queira reativar.
            </p>
            <button
              onClick={handleCancelSubscription}
              disabled={cancelLoading}
              className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-500 transition-all disabled:opacity-50"
            >
              {cancelLoading ? 'Cancelando...' : 'Cancelar Assinatura'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
