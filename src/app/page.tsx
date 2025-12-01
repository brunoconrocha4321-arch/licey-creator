'use client';

import { useState } from 'react';
import { 
  Home, Video, Users, User, DollarSign, 
  Upload, Sparkles, TrendingUp, Award, 
  Settings, Bell, Search, Play, Heart,
  MessageCircle, Share2, Trophy, Target,
  Wallet, Gift, History, LogOut, Edit,
  Download, Scissors, Wand2, Zap, Crown,
  Star, CheckCircle, Clock, ArrowRight,
  ChevronRight, Plus, Filter, BarChart3,
  FileVideo, Image as ImageIcon, Music,
  Type, Palette, Layers, Eye, Save,
  Calendar
} from 'lucide-react';
import { getStripe } from '@/lib/stripe';

export default function LiceyCreator() {
  // Todos os hooks no topo, sem condicionais
  const [currentPage, setCurrentPage] = useState('splash');
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedVideo, setSelectedVideo] = useState<any>(null);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // Função para criar checkout do Stripe
  const handleSubscribe = async (planType: 'monthly' | 'yearly') => {
    setCheckoutLoading(true);
    try {
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planType,
          userId: user?.id || 'user_demo',
          userEmail: user?.email || 'demo@liceycreator.com',
        }),
      });

      const data = await response.json();
      
      if (data.error) {
        alert('Erro ao criar checkout: ' + data.error);
        return;
      }

      // Redirecionar para o Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Erro ao criar checkout:', error);
      alert('Erro ao processar pagamento. Tente novamente.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  // Splash Screen
  if (currentPage === 'splash') {
    setTimeout(() => setCurrentPage('login'), 2000);
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-blue-900 flex items-center justify-center">
        <div className="text-center animate-pulse">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-blue-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-purple-500/50">
            <Sparkles className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Licey Creator
          </h1>
          <p className="text-slate-400 mt-2">Clipagem Automática com IA</p>
        </div>
      </div>
    );
  }

  // Login Screen
  if (currentPage === 'login' && !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-blue-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Licey Creator</h1>
            <p className="text-slate-400">Transforme vídeos em clipes virais</p>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 space-y-4">
            <button className="w-full bg-white text-slate-900 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-slate-100 transition-all">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded" />
              Continuar com Google
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-slate-800/50 text-slate-400">ou</span>
              </div>
            </div>

            <input
              type="email"
              placeholder="Email"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all"
            />
            
            <input
              type="password"
              placeholder="Senha"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all"
            />

            <button 
              onClick={() => {
                setUser({ name: 'Usuário', subscription: 'free', videos: 0 });
                setCurrentPage('plans');
              }}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-500/30"
            >
              Entrar
            </button>

            <p className="text-center text-slate-400 text-sm">
              Não tem conta? <button className="text-purple-400 hover:text-purple-300">Registre-se</button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Plans Screen (Integrado com Stripe)
  if (currentPage === 'plans') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-blue-900 p-4">
        <div className="max-w-4xl mx-auto py-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-white mb-4">Escolha seu Plano</h1>
            <p className="text-slate-400 text-lg">Comece a criar clipes virais agora</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Plano Avulso */}
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="text-center mb-6">
                <Video className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Avulso</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">R$ 5</span>
                  <span className="text-slate-400">/vídeo</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>1 vídeo processado</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Até 3 cortes gerados</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Legendas automáticas</span>
                </li>
                <li className="flex items-start gap-2 text-slate-400">
                  <div className="w-5 h-5 rounded-full border-2 border-slate-600 flex-shrink-0 mt-0.5" />
                  <span>Com marca d'água</span>
                </li>
                <li className="flex items-start gap-2 text-slate-400">
                  <div className="w-5 h-5 rounded-full border-2 border-slate-600 flex-shrink-0 mt-0.5" />
                  <span>Sem acesso à comunidade</span>
                </li>
              </ul>
              <button 
                onClick={() => setCurrentPage('dashboard')}
                className="w-full bg-slate-700 text-white py-3 rounded-xl font-semibold hover:bg-slate-600 transition-all"
              >
                Começar Grátis
              </button>
            </div>

            {/* Plano Mensal - Stripe Integration */}
            <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-6 border-2 border-purple-400 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
                POPULAR
              </div>
              <div className="text-center mb-6">
                <Crown className="w-12 h-12 text-yellow-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Mensal</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">R$ 50</span>
                  <span className="text-purple-200">/mês</span>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-white">
                  <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                  <span>Vídeos ilimitados</span>
                </li>
                <li className="flex items-start gap-2 text-white">
                  <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                  <span>Cortes ilimitados</span>
                </li>
                <li className="flex items-start gap-2 text-white">
                  <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                  <span>Sem marca d'água</span>
                </li>
                <li className="flex items-start gap-2 text-white">
                  <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                  <span>Acesso à comunidade</span>
                </li>
                <li className="flex items-start gap-2 text-white">
                  <CheckCircle className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                  <span>Todas as IAs</span>
                </li>
              </ul>
              <button 
                onClick={() => handleSubscribe('monthly')}
                disabled={checkoutLoading}
                className="w-full bg-white text-purple-600 py-3 rounded-xl font-bold hover:bg-slate-100 transition-all disabled:opacity-50"
              >
                {checkoutLoading ? 'Processando...' : 'Assinar Agora'}
              </button>
            </div>

            {/* Plano Anual - Stripe Integration */}
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
              <div className="text-center mb-6">
                <Star className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">Anual</h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-white">R$ 250</span>
                  <span className="text-slate-400">/ano</span>
                </div>
                <p className="text-green-400 text-sm font-semibold">Economize R$ 350</p>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Tudo do plano Mensal</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Prioridade na fila</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Legendas premium</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Filtros exclusivos</span>
                </li>
                <li className="flex items-start gap-2 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Suporte prioritário</span>
                </li>
              </ul>
              <button 
                onClick={() => handleSubscribe('yearly')}
                disabled={checkoutLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:from-purple-500 hover:to-blue-500 transition-all disabled:opacity-50"
              >
                {checkoutLoading ? 'Processando...' : 'Assinar Anual'}
              </button>
            </div>
          </div>

          {/* Métodos de Pagamento */}
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 mb-8">
            <h3 className="text-white font-bold mb-4 text-center">Métodos de Pagamento Aceitos</h3>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              <div className="flex items-center gap-2 text-slate-300">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-green-400 font-bold text-xs">PIX</span>
                </div>
                <span>Pix</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-blue-400" />
                </div>
                <span>Cartão de Crédito</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-400" />
                </div>
                <span>Parcelado</span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button 
              onClick={() => setCurrentPage('dashboard')}
              className="text-slate-400 hover:text-white transition-all"
            >
              Pular por enquanto
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard/Home
  const DashboardPage = () => (
    <div className="space-y-6">
      {/* Header com Info */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-purple-200 text-sm">Bem-vindo,</p>
            <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
            <Crown className="w-6 h-6 text-yellow-300" />
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <p className="text-purple-200 text-sm mb-1">Plano Atual</p>
          <p className="text-2xl font-bold text-white">
            {user?.subscription === 'monthly' ? 'Mensal' : user?.subscription === 'yearly' ? 'Anual' : 'Gratuito'}
          </p>
        </div>
      </div>

      {/* Botão Principal */}
      <button
        onClick={() => setActiveTab('upload')}
        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-6 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 hover:from-purple-500 hover:to-blue-500 transition-all shadow-xl shadow-purple-500/30"
      >
        <Plus className="w-8 h-8" />
        Criar Novo Clipe
      </button>

      {/* Últimos Vídeos */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">Últimos Vídeos</h3>
          <button className="text-purple-400 text-sm hover:text-purple-300">Ver todos</button>
        </div>
        {user?.videos === 0 ? (
          <div className="text-center py-8">
            <Video className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400">Nenhum vídeo processado ainda</p>
            <button
              onClick={() => setActiveTab('upload')}
              className="mt-4 text-purple-400 hover:text-purple-300 font-medium"
            >
              Processar primeiro vídeo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-slate-900/50 rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform">
                <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 flex items-center justify-center">
                  <Play className="w-12 h-12 text-white/50" />
                </div>
                <div className="p-3">
                  <p className="text-white text-sm font-medium">Vídeo {i}</p>
                  <p className="text-slate-400 text-xs">Há 2 dias</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recursos */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
        <h3 className="text-xl font-bold text-white mb-4">Recursos</h3>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: <Sparkles />, label: 'IA Viral', color: 'purple' },
            { icon: <Type />, label: 'Legendas', color: 'blue' },
            { icon: <Scissors />, label: 'Cortes Auto', color: 'pink' },
            { icon: <Users />, label: 'Comunidade', color: 'green' }
          ].map((item, i) => (
            <div key={i} className="bg-slate-900/50 rounded-xl p-4 text-center">
              <div className={`w-12 h-12 bg-${item.color}-500/20 rounded-xl mx-auto mb-2 flex items-center justify-center`}>
                <div className={`text-${item.color}-400`}>{item.icon}</div>
              </div>
              <p className="text-white text-sm font-medium">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Upload Page
  const UploadPage = () => (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Processar Vídeo</h2>
        <p className="text-slate-400">Cole o link do YouTube</p>
      </div>

      {/* URL Input */}
      <div className="space-y-3">
        <input
          type="text"
          placeholder="https://youtube.com/watch?v=..."
          className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all"
        />
        <button
          onClick={() => setActiveTab('processing')}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Processar com IA
        </button>
      </div>

      {/* Info */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
        <h3 className="text-white font-bold mb-4">Como funciona?</h3>
        <div className="space-y-3">
          {[
            { step: '1', text: 'Cole o link do YouTube' },
            { step: '2', text: 'IA analisa e identifica momentos virais' },
            { step: '3', text: 'Receba até 15 cortes prontos' },
            { step: '4', text: 'Adicione legendas e exporte' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-purple-400 font-bold">{item.step}</span>
              </div>
              <p className="text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Processing Page
  const ProcessingPage = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl mx-auto mb-4 flex items-center justify-center animate-pulse">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Processando com IA</h2>
        <p className="text-slate-400">Analisando seu vídeo...</p>
      </div>

      {/* Progress */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
        <div className="space-y-4">
          {[
            { task: 'Baixando vídeo', progress: 100, status: 'complete' },
            { task: 'Transcrição automática', progress: 100, status: 'complete' },
            { task: 'Identificando momentos virais', progress: 75, status: 'processing' },
            { task: 'Gerando cortes automáticos', progress: 45, status: 'processing' },
            { task: 'Criando legendas', progress: 0, status: 'pending' }
          ].map((item, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-2">
                <p className="text-white font-medium">{item.task}</p>
                <p className="text-purple-400 text-sm">{item.progress}%</p>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${
                    item.status === 'complete' ? 'bg-green-500' : 'bg-gradient-to-r from-purple-500 to-blue-500'
                  }`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl p-4 border border-slate-700/50 text-center">
          <p className="text-2xl font-bold text-white mb-1">12</p>
          <p className="text-slate-400 text-sm">Cortes</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl p-4 border border-slate-700/50 text-center">
          <p className="text-2xl font-bold text-white mb-1">8</p>
          <p className="text-slate-400 text-sm">Virais</p>
        </div>
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-xl p-4 border border-slate-700/50 text-center">
          <p className="text-2xl font-bold text-white mb-1">95%</p>
          <p className="text-slate-400 text-sm">Score</p>
        </div>
      </div>

      <button
        onClick={() => setActiveTab('clips')}
        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-purple-500 hover:to-blue-500 transition-all"
      >
        Ver Cortes
      </button>
    </div>
  );

  // Clips Page
  const ClipsPage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Cortes Sugeridos</h2>
          <p className="text-slate-400">12 momentos virais encontrados</p>
        </div>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-500 transition-all">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        {[
          { title: 'Momento Épico #1', duration: '0:15', score: 98, viral: true },
          { title: 'Reação Engraçada', duration: '0:22', score: 95, viral: true },
          { title: 'Momento Emocionante', duration: '0:18', score: 92, viral: true },
          { title: 'Clipe Interessante', duration: '0:30', score: 88, viral: false },
          { title: 'Momento Legal', duration: '0:25', score: 85, viral: false },
          { title: 'Cena Impactante', duration: '0:20', score: 82, viral: false }
        ].map((clip, i) => (
          <div
            key={i}
            onClick={() => setActiveTab('editor')}
            className="bg-slate-800/50 backdrop-blur-xl rounded-xl p-4 border border-slate-700/50 hover:border-purple-500 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Play className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-white font-bold">{clip.title}</h3>
                  {clip.viral && (
                    <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs px-2 py-1 rounded-full">
                      VIRAL
                    </span>
                  )}
                </div>
                <p className="text-slate-400 text-sm mb-2">Duração: {clip.duration}</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-slate-900 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"
                      style={{ width: `${clip.score}%` }}
                    />
                  </div>
                  <span className="text-purple-400 text-sm font-bold">{clip.score}%</span>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-slate-600" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Editor Page
  const EditorPage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Editor</h2>
        <button className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-500 transition-all flex items-center gap-2">
          <Download className="w-5 h-5" />
          Exportar
        </button>
      </div>

      {/* Video Preview */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-4 border border-slate-700/50">
        <div className="aspect-[9/16] max-w-xs mx-auto bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-xl flex items-center justify-center mb-4">
          <Play className="w-16 h-16 text-white/50" />
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-purple-600 text-white p-3 rounded-xl hover:bg-purple-500 transition-all">
            <Play className="w-5 h-5" />
          </button>
          <div className="flex-1 bg-slate-900 rounded-full h-2">
            <div className="w-1/3 h-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
          </div>
          <span className="text-white text-sm">0:05 / 0:15</span>
        </div>
      </div>

      {/* Subtitle Styles */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
        <h3 className="text-white font-bold mb-4">Estilos de Legenda</h3>
        <div className="grid grid-cols-3 gap-3">
          {['TikTok', 'Neon', 'Amarelo', 'Shorts', 'Bold', 'Minimalista'].map((style) => (
            <button
              key={style}
              className="bg-slate-900/50 rounded-xl p-3 border border-slate-700 hover:border-purple-500 transition-all"
            >
              <p className="text-white text-sm font-medium">{style}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50">
        <h3 className="text-white font-bold mb-4">Formato de Exportação</h3>
        <div className="space-y-3">
          <select className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white">
            <option>TikTok (9:16)</option>
            <option>Reels (9:16)</option>
            <option>Shorts (9:16)</option>
            <option>Kwai (9:16)</option>
            <option>Horizontal (16:9)</option>
          </select>
          <select className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white">
            <option>1080p (Full HD)</option>
            <option>720p (HD)</option>
          </select>
        </div>
      </div>
    </div>
  );

  // Community Page
  const CommunityPage = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Comunidade</h2>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-xl hover:bg-purple-500 transition-all">
          <Trophy className="w-5 h-5" />
        </button>
      </div>

      {user?.subscription === 'free' ? (
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 text-center">
          <Users className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">Comunidade Exclusiva</h3>
          <p className="text-slate-400 mb-6">Assine um plano para acessar a comunidade de clipadores</p>
          <button
            onClick={() => setCurrentPage('plans')}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-500 hover:to-blue-500 transition-all"
          >
            Ver Planos
          </button>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex gap-2 bg-slate-800/50 backdrop-blur-xl rounded-xl p-1 border border-slate-700/50">
            <button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 rounded-lg font-medium">
              Feed
            </button>
            <button className="flex-1 text-slate-400 py-2 rounded-lg font-medium hover:text-white transition-all">
              Ranking
            </button>
          </div>

          {/* Feed */}
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-800/50 backdrop-blur-xl rounded-2xl p-4 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">Criador {i}</p>
                    <p className="text-slate-400 text-sm">Há 2 horas</p>
                  </div>
                </div>
                <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-xl flex items-center justify-center mb-3">
                  <Play className="w-12 h-12 text-white/50" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-slate-400 hover:text-pink-500 transition-all">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">234</span>
                    </button>
                    <button className="flex items-center gap-2 text-slate-400 hover:text-blue-500 transition-all">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">45</span>
                    </button>
                  </div>
                  <button className="text-slate-400 hover:text-green-500 transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );

  // Profile Page
  const ProfilePage = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
            <p className="text-purple-200">
              {user?.subscription === 'monthly' ? 'Plano Mensal' : user?.subscription === 'yearly' ? 'Plano Anual' : 'Plano Gratuito'}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-white">{user?.videos || 0}</p>
            <p className="text-purple-200 text-sm">Vídeos</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-white">0</p>
            <p className="text-purple-200 text-sm">Cortes</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <p className="text-2xl font-bold text-white">0</p>
            <p className="text-purple-200 text-sm">Curtidas</p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 overflow-hidden">
        {[
          { icon: <Crown />, label: 'Meu Plano', action: () => setCurrentPage('plans') },
          { icon: <Settings />, label: 'Configurações', action: () => window.location.href = '/settings' },
          { icon: <Bell />, label: 'Notificações' },
          { icon: <History />, label: 'Histórico' }
        ].map((item, i) => (
          <button
            key={i}
            onClick={item.action}
            className="w-full flex items-center justify-between p-4 hover:bg-slate-700/50 transition-all border-b border-slate-700/50 last:border-b-0"
          >
            <div className="flex items-center gap-3">
              <div className="text-purple-400">{item.icon}</div>
              <span className="text-white font-medium">{item.label}</span>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        ))}
      </div>

      <button className="w-full bg-red-600/20 border border-red-600/50 text-red-400 py-4 rounded-xl font-semibold hover:bg-red-600/30 transition-all flex items-center justify-center gap-2">
        <LogOut className="w-5 h-5" />
        Sair da Conta
      </button>
    </div>
  );

  // Render current page
  const renderPage = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardPage />;
      case 'upload': return <UploadPage />;
      case 'processing': return <ProcessingPage />;
      case 'clips': return <ClipsPage />;
      case 'editor': return <EditorPage />;
      case 'community': return <CommunityPage />;
      case 'profile': return <ProfilePage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Header */}
      <header className="bg-slate-900/50 backdrop-blur-xl border-b border-slate-800/50 sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Licey Creator</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 hover:bg-slate-800 rounded-xl transition-all">
              <Bell className="w-6 h-6 text-white" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6 pb-24">
        {renderPage()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800/50">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            {[
              { icon: <Home />, label: 'Início', page: 'dashboard' },
              { icon: <Video />, label: 'Processar', page: 'upload' },
              { icon: <Users />, label: 'Comunidade', page: 'community' },
              { icon: <User />, label: 'Perfil', page: 'profile' }
            ].map((item) => (
              <button
                key={item.page}
                onClick={() => setActiveTab(item.page)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                  activeTab === item.page
                    ? 'text-purple-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <div className={activeTab === item.page ? 'scale-110' : ''}>
                  {item.icon}
                </div>
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}
