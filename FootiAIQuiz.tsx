import React, { useState, useEffect } from 'react';
import { Trophy, Target, TrendingUp, Star, ChevronRight, Mail, Phone, User, Sparkles, Zap, Award, MessageCircle, Clock, DollarSign, TrendingDown, BarChart3, Heart, Brain, Gauge } from 'lucide-react';

const FootAIQuiz = () => {
  const [etapa, setEtapa] = useState('inicio');
  const [tipoUsuario, setTipoUsuario] = useState('');
  const [preguntaActual, setPreguntaActual] = useState(0);
  const [respuestas, setRespuestas] = useState({});
  const [animacion, setAnimacion] = useState('');
  const [leadData, setLeadData] = useState({ email: '', whatsapp: '' });
  const [particulas, setParticulas] = useState([]);
  const [progresso, setProgresso] = useState(0);
  const [mostrarDepoimento, setMostrarDepoimento] = useState(false);

  // Fluxo Iniciante
  const perguntasIniciante = [
    {
      id: 'receio',
      pergunta: "Qual é sua maior preocupação em começar a apostar?",
      opcoes: [
        { texto: "Tenho medo de perder tudo numa única aposta", emoji: "💸" },
        { texto: "Tenho receio de cair em golpe ou ser enganado", emoji: "🛡️" },
        { texto: "Me sinto perdido com tantos termos e regras", emoji: "🤯" }
      ]
    },
    {
      id: 'tempo',
      pergunta: "Quanto tempo por semana você pode dedicar a fazer suas apostas?",
      opcoes: [
        { texto: "Menos de 1 hora", emoji: "🕐" },
        { texto: "1-2 horas", emoji: "🕑" },
        { texto: "Mais de 2 horas", emoji: "🕒" }
      ]
    },
    {
      id: 'valor',
      pergunta: "Com qual valor inicial você se sentiria confortável para começar seu teste?",
      opcoes: [
        { texto: "Até US$ 20", emoji: "🪙" },
        { texto: "US$ 20-100", emoji: "💵" },
        { texto: "Acima de US$ 100", emoji: "💼" }
      ]
    },
    {
      id: 'objetivo',
      pergunta: "Qual destes objetivos faz mais sentido para você agora?",
      opcoes: [
        { texto: "Quero ver um primeiro lucro que me motive", emoji: "📈" },
        { texto: "Quero aprender sem correr grandes riscos", emoji: "🔒" },
        { texto: "Quero viver disso", emoji: "🏆" },
        { texto: "Quero apenas uma renda extra", emoji: "💰" }
      ]
    }
  ];

  // Fluxo Apostador Experiente
  const perguntasApostador = [
    {
      id: 'risco',
      pergunta: "Que porcentagem do seu bankroll você costuma arriscar por aposta?",
      opcoes: [
        { texto: "1-2%", emoji: "🪙" },
        { texto: "2-10%", emoji: "📈" },
        { texto: "Mais de 10%", emoji: "🔥" }
      ]
    },
    {
      id: 'lucro',
      pergunta: "Qual é o seu lucro mensal com apostas?",
      opcoes: [
        { texto: "Mais de $1000", emoji: "💎" },
        { texto: "Mais de $100", emoji: "💵" },
        { texto: "Empato", emoji: "⚖️" },
        { texto: "Estou perdendo dinheiro", emoji: "📉" }
      ]
    },
    {
      id: 'emocional',
      pergunta: "Você já se viu perseguindo perdas?",
      opcoes: [
        { texto: "Sim", emoji: "😔" },
        { texto: "Não", emoji: "😎" },
        { texto: "Às vezes", emoji: "🤔" }
      ]
    },
    {
      id: 'dificuldade',
      pergunta: "Qual é a sua maior dificuldade nas apostas hoje?",
      opcoes: [
        { texto: "Não tenho uma estratégia clara", emoji: "📝" },
        { texto: "Meu controle de banca é falho", emoji: "🏦" },
        { texto: "Aposto no impulso, sem critérios", emoji: "⚡" },
        { texto: "Sigo tipster que só erram", emoji: "❌" }
      ]
    },
    {
      id: 'odds',
      pergunta: "Em quais probabilidades você costuma apostar?",
      opcoes: [
        { texto: "1,01 - 1,3", emoji: "🎯" },
        { texto: "1,4 - 1,7", emoji: "📊" },
        { texto: "1,8 - 2,2", emoji: "⚖️" },
        { texto: "2,3 - 4", emoji: "🚀" },
        { texto: "5+", emoji: "🎰" }
      ]
    },
    {
      id: 'objetivo_financeiro',
      pergunta: "Qual é o seu objetivo financeiro?",
      opcoes: [
        { texto: "Construir renda mensal", emoji: "📈" },
        { texto: "Obter um lucro único", emoji: "💰" },
        { texto: "Recuperar perdas", emoji: "🔄" },
        { texto: "Parar de perder dinheiro", emoji: "🛑" }
      ]
    },
    {
      id: 'prazo',
      pergunta: "Em quanto tempo você quer atingir essa meta?",
      opcoes: [
        { texto: "Em 1 semana", emoji: "⚡" },
        { texto: "Em 1 mês", emoji: "📅" },
        { texto: "Entre 1 a 3 meses", emoji: "📆" },
        { texto: "3 a 6 meses", emoji: "🗓️" }
      ]
    },
    {
      id: 'disponibilidade',
      pergunta: "Quando você geralmente está disponível para apostar?",
      opcoes: [
        { texto: "Somente nos fins de semana", emoji: "🏖️" },
        { texto: "Somente a noite", emoji: "🌙" },
        { texto: "A qualquer hora do dia", emoji: "☀️" },
        { texto: "Não tenho tempo", emoji: "⏰" }
      ]
    }
  ];

  useEffect(() => {
    // Criar partículas animadas
    const nuevasParticulas = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 20 + 15
    }));
    setParticulas(nuevasParticulas);
  }, []);

  const manejarRespuesta = (opcao, perguntaId) => {
    setAnimacion('pulse');
    setRespuestas({...respuestas, [perguntaId]: opcao});
    
    const perguntas = tipoUsuario === 'iniciante' ? perguntasIniciante : perguntasApostador;
    
    setTimeout(() => {
      setAnimacion('');
      
      // Mostrar depoimento após a pergunta de odds
      if (perguntaId === 'odds' && !mostrarDepoimento) {
        setMostrarDepoimento(true);
        return;
      }
      
      if (preguntaActual < perguntas.length - 1) {
        setPreguntaActual(preguntaActual + 1);
      } else {
        setEtapa('preparando');
        iniciarAnimacaoProgresso();
      }
    }, 500);
  };

  const iniciarAnimacaoProgresso = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setProgresso(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => setEtapa('plano'), 1000);
      }
    }, 100);
  };

  const continuarAposDepoimento = () => {
    setMostrarDepoimento(false);
    setPreguntaActual(preguntaActual + 1);
  };

  if (etapa === 'inicio') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-950 p-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-blue-500/10 pointer-events-none" />
        
        {particulas.map(p => (
          <div
            key={p.id}
            className="absolute bg-cyan-400 rounded-full opacity-30 blur-sm"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `float ${p.duration}s ease-in-out infinite`
            }}
          />
        ))}
        
        <div className="max-w-md w-full relative">
          <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-8 shadow-2xl border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-blue-500/5 pointer-events-none" />
            
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-emerald-400/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-cyan-400/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              {/* Logo */}
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center space-x-2 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                    Footi AI
                  </span>
                </div>
                
                <h1 className="text-3xl font-bold text-white mb-3 drop-shadow-2xl">
                  Ganhe dinheiro com apostas em futebol
                </h1>
                <p className="text-gray-300 text-lg">
                  Responda em 2 minutos e receba um plano personalizado baseado no seu nível de experiência.
                </p>
              </div>

              {/* Features */}
              <div className="space-y-3 mb-8">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-xl blur opacity-0 group-hover:opacity-50 transition-all duration-300" />
                  <div className="relative flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <Zap className="w-5 h-5 text-emerald-400" />
                    <span className="text-gray-200 font-medium">Análise personalizada em 2 minutos</span>
                  </div>
                </div>
                
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl blur opacity-0 group-hover:opacity-50 transition-all duration-300" />
                  <div className="relative flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <Star className="w-5 h-5 text-cyan-400" />
                    <span className="text-gray-200 font-medium">Estratégias aprovadas por +70.824 pessoas</span>
                  </div>
                </div>
                
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-xl blur opacity-0 group-hover:opacity-50 transition-all duration-300" />
                  <div className="relative flex items-center space-x-3 bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <Award className="w-5 h-5 text-blue-400" />
                    <span className="text-gray-200 font-medium">Suporte especializado via WhatsApp</span>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-300" />
                <button
                  onClick={() => setEtapa('triagem')}
                  className="relative w-full bg-gradient-to-r from-emerald-500 to-cyan-600 text-white font-bold py-4 px-6 rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-2 group"
                >
                  <Sparkles className="w-5 h-5" />
                  <span className="text-lg">COMEÇAR AGORA</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
        `}</style>
      </div>
    );
  }

  if (etapa === 'triagem') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-950 p-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-blue-500/10 pointer-events-none" />
        
        {particulas.map(p => (
          <div
            key={p.id}
            className="absolute bg-cyan-400 rounded-full opacity-20 blur-sm"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `float ${p.duration}s ease-in-out infinite`
            }}
          />
        ))}

        <div className="max-w-lg w-full relative">
          <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-8 shadow-2xl border border-white/10">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Para começar, conta pra gente:</h2>
              <p className="text-3xl font-bold text-white drop-shadow-2xl">
                🎲 Você já apostou online antes?
              </p>
            </div>

            <div className="space-y-3">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <button
                  onClick={() => {
                    setTipoUsuario('iniciante');
                    setEtapa('quiz');
                    setPreguntaActual(0);
                  }}
                  className="relative w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-left hover:bg-white/10 transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">👶</span>
                      <span className="text-gray-200 font-medium text-lg">Nunca apostei</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              </div>

              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <button
                  onClick={() => {
                    setTipoUsuario('apostador');
                    setEtapa('quiz');
                    setPreguntaActual(0);
                  }}
                  className="relative w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-left hover:bg-white/10 transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">🤔</span>
                      <span className="text-gray-200 font-medium text-lg">Já fiz algumas apostas, mas não tenho resultado consistente</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
        `}</style>
      </div>
    );
  }

  if (etapa === 'quiz') {
    const perguntas = tipoUsuario === 'iniciante' ? perguntasIniciante : perguntasApostador;
    const pergunta = perguntas[preguntaActual];
    const progressoQuiz = ((preguntaActual + 1) / perguntas.length) * 100;

    if (mostrarDepoimento) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-950 p-4 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-blue-500/10 pointer-events-none" />
          
          <div className="max-w-lg w-full relative">
            <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-8 shadow-2xl border border-white/10">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Alguns dos nossos membros apostavam na sorte, hoje lucram de verdade:
                </h2>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold">Carlos, 31</p>
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-400 font-bold text-lg">+$742.00</p>
                    <p className="text-gray-400 text-sm">Este mês</p>
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4 italic">
                  "Antes do Footi AI, eu perdia mais do que ganhava. Agora, com as estratégias personalizadas e análises diárias, consegui transformar apostas em uma fonte de renda consistente. Melhor decisão que tomei!"
                </p>

                <button
                  onClick={continuarAposDepoimento}
                  className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300"
                >
                  Continuar
                </button>

                <p className="text-center text-gray-500 text-xs mt-3">
                  Política de Privacidade · Termos e Condições · Política de Reembolso
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-950 p-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-blue-500/10 pointer-events-none" />
        
        {particulas.map(p => (
          <div
            key={p.id}
            className="absolute bg-cyan-400 rounded-full opacity-20 blur-sm"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `float ${p.duration}s ease-in-out infinite`
            }}
          />
        ))}

        <div className="max-w-lg w-full relative">
          <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-8 shadow-2xl border border-white/10">
            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex justify-between text-gray-300 text-sm mb-2">
                <span>Pergunta {preguntaActual + 1} de {perguntas.length}</span>
                <span className="text-emerald-400 font-bold">{progressoQuiz.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden backdrop-blur-sm">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-400 to-cyan-500 transition-all duration-500 ease-out rounded-full shadow-lg"
                  style={{ width: `${progressoQuiz}%` }}
                />
              </div>
            </div>

            {/* Pergunta */}
            <div className={`text-center mb-8 ${animacion === 'pulse' ? 'animate-pulse' : ''}`}>
              <h2 className="text-2xl font-bold text-white drop-shadow-2xl">
                {pergunta.pergunta}
              </h2>
            </div>

            {/* Opções */}
            <div className="space-y-3">
              {pergunta.opcoes.map((opcao, index) => (
                <div key={index} className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/30 to-cyan-500/30 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                  <button
                    onClick={() => manejarRespuesta(opcao, pergunta.id)}
                    className="relative w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-left hover:bg-white/10 transform hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl transform group-hover:scale-110 transition-transform">{opcao.emoji}</span>
                        <span className="text-gray-200 font-medium">{opcao.texto}</span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <ChevronRight className="w-5 h-5 text-emerald-400" />
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(180deg); }
          }
        `}</style>
      </div>
    );
  }

  if (etapa === 'preparando') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-950 p-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-blue-500/10 pointer-events-none" />
        
        <div className="max-w-lg w-full relative">
          <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-8 shadow-2xl border border-white/10">
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full animate-pulse opacity-20" />
                <div className="relative w-32 h-32 rounded-full border-4 border-gray-700 flex items-center justify-center">
                  <svg className="absolute inset-0 w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="60"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${progresso * 3.77} 377`}
                      className="transition-all duration-300"
                    />
                    <defs>
                      <linearGradient id="gradient">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="text-3xl font-bold text-white">{progresso}%</span>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-white mb-2">
                Selecionamos as melhores estratégias para você! 🎯
              </h2>
              
              <div className="space-y-3 mt-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Seu nível de habilidade atual</span>
                    <div className="w-32 bg-white/20 rounded-full h-2">
                      <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full" style={{width: `${progresso}%`}} />
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Acesso a análises</span>
                    <div className="w-32 bg-white/20 rounded-full h-2">
                      <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full" style={{width: `${progresso}%`}} />
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Análise da estratégia de apostas</span>
                    <span className="text-gray-400">{Math.min(progresso, 85)}%</span>
                  </div>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-300">Recomendações personalizadas</span>
                    <span className="text-gray-400">{Math.min(progresso, 70)}%</span>
                  </div>
                </div>
              </div>

              <p className="text-2xl font-bold text-cyan-400 mt-6">
                Mais de 70.824 pessoas
              </p>
              <p className="text-gray-300">já escolheram Footi AI!</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (etapa === 'plano') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-950 p-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-blue-500/10 pointer-events-none" />
        
        <div className="max-w-lg w-full relative">
          <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-8 shadow-2xl border border-white/10">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <span className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                  Footi AI
                </span>
              </div>

              <h2 className="text-xl font-medium text-gray-400 mb-2">Sua</h2>
              <h1 className="text-3xl font-bold text-emerald-400 mb-1">estratégia de apostas</h1>
              <h2 className="text-2xl font-bold text-white mb-4">personalizada está pronta!</h2>
              
              <p className="text-gray-400">
                Com base em suas respostas, elaboramos um plano personalizado para corresponder aos seus hábitos e objetivos de apostas.
              </p>
            </div>

            {/* Card de estratégia */}
            <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/10 rounded-2xl p-6 mb-6 border border-emerald-500/30">
              <div className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2 py-1 rounded-full inline-block mb-3">
                Pre-Match
              </div>
              <h3 className="text-white font-bold text-xl mb-2">Prematch Betting</h3>
              <p className="text-gray-400">Learn how to prepare like a pro — with powerful stats and odds analysis tailored to your betting style.</p>
              <div className="mt-4 flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <BarChart3 className="w-4 h-4 text-emerald-400" />
                  <span className="text-gray-300 text-sm">Análises detalhadas</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Target className="w-4 h-4 text-emerald-400" />
                  <span className="text-gray-300 text-sm">Alta precisão</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-gray-400 text-sm mb-2">A apenas um passo...</p>
                <h3 className="text-xl font-bold text-white mb-4">
                  Insira seu e-mail para receber sua <span className="text-emerald-400">estratégia personalizada</span>
                </h3>
                
                <input
                  type="email"
                  placeholder="seuemail@exemplo.com"
                  value={leadData.email}
                  onChange={(e) => setLeadData({...leadData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:bg-white/10 transition-all mb-4"
                />
              </div>

              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-300" />
                <button
                  onClick={() => setEtapa('whatsapp')}
                  disabled={!leadData.email}
                  className="relative w-full bg-gradient-to-r from-emerald-500 to-cyan-600 text-white font-bold py-4 px-6 rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Obtenha meu plano
                </button>
              </div>

              <p className="text-center text-gray-500 text-xs">
                Respeitamos sua privacidade.<br />
                Sem spam, apenas insights valiosos!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (etapa === 'whatsapp') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-950 p-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-blue-500/10 pointer-events-none" />
        
        <div className="max-w-md w-full relative">
          <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-8 shadow-2xl border border-white/10">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl mb-4 shadow-2xl">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Último passo! 🎯</h2>
              <p className="text-gray-300">Deixe seu WhatsApp para receber suporte exclusivo</p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <MessageCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  placeholder="(00) 00000-0000"
                  value={leadData.whatsapp}
                  onChange={(e) => setLeadData({...leadData, whatsapp: e.target.value})}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 focus:bg-white/10 transition-all"
                />
              </div>

              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <h3 className="text-white font-bold mb-2">O que você receberá:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400">✅</span>
                    <span className="text-gray-300 text-sm">Plano estratégico personalizado</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400">✅</span>
                    <span className="text-gray-300 text-sm">Acesso ao grupo VIP de apostadores</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400">✅</span>
                    <span className="text-gray-300 text-sm">Suporte direto com especialistas</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400">✅</span>
                    <span className="text-gray-300 text-sm">Análises diárias de jogos</span>
                  </li>
                </ul>
              </div>

              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-300" />
                <button
                  onClick={() => setEtapa('sucesso')}
                  disabled={!leadData.whatsapp}
                  className="relative w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-4 px-6 rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Finalizar e Receber Plano</span>
                </button>
              </div>

              <p className="text-center text-gray-500 text-xs">
                🔒 Seus dados estão 100% seguros
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (etapa === 'sucesso') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-zinc-950 p-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-blue-500/10 pointer-events-none" />
        
        {particulas.map(p => (
          <div
            key={p.id}
            className="absolute bg-emerald-400 rounded-full opacity-30 blur-sm animate-pulse"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size * 2}px`,
              height: `${p.size * 2}px`,
            }}
          />
        ))}

        <div className="max-w-md w-full relative">
          <div className="backdrop-blur-sm bg-white/5 rounded-3xl p-8 shadow-2xl border border-white/10">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-full mb-4 shadow-2xl animate-bounce">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-3xl font-bold text-white mb-2">Parabéns! 🎉</h2>
              <p className="text-xl text-emerald-400 font-bold mb-4">Seu plano está pronto!</p>
              
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl p-4 mb-6 border border-green-500/30">
                <p className="text-white font-bold text-lg">📱 Você receberá em breve:</p>
                <p className="text-gray-300 mt-1">• Email com seu plano detalhado</p>
                <p className="text-gray-300">• Mensagem no WhatsApp com o link do grupo VIP</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-3">🏆 Próximos passos:</h3>
                <ol className="space-y-2 text-left">
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">1.</span>
                    <span className="text-gray-300">Verifique seu email e WhatsApp</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">2.</span>
                    <span className="text-gray-300">Entre no grupo VIP de apostadores</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">3.</span>
                    <span className="text-gray-300">Comece com as estratégias do seu plano</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">4.</span>
                    <span className="text-gray-300">Acompanhe as análises diárias</span>
                  </li>
                </ol>
              </div>
              
              <button
                onClick={() => window.location.reload()}
                className="w-full mt-6 bg-white/5 backdrop-blur-sm text-gray-300 font-medium py-3 px-6 rounded-xl hover:bg-white/10 transition-all duration-300 border border-white/10 hover:border-white/20 shadow-lg hover:shadow-xl"
              >
                Compartilhar com amigos 🚀
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default FootAIQuiz;