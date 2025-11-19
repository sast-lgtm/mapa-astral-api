'use client';

import React, { useState } from 'react';
import { 
  Sparkles, User, Calendar, Clock, MapPin, Star, 
  TrendingUp, AlertCircle, Lightbulb, Eye, Heart, 
  Brain, Zap, Loader2 
} from 'lucide-react';

const AstralMapReader = () => {
  const [formData, setFormData] = useState({
    name: '',
    sex: '',
    birthDate: '',
    birthTime: '',
    city: '',
    state: '',
    country: ''
  });
  
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const zodiacSigns = [
    { name: 'Áries', start: [3, 21], end: [4, 19], element: 'Fogo', ruling: 'Marte' },
    { name: 'Touro', start: [4, 20], end: [5, 20], element: 'Terra', ruling: 'Vênus' },
    { name: 'Gêmeos', start: [5, 21], end: [6, 20], element: 'Ar', ruling: 'Mercúrio' },
    { name: 'Câncer', start: [6, 21], end: [7, 22], element: 'Água', ruling: 'Lua' },
    { name: 'Leão', start: [7, 23], end: [8, 22], element: 'Fogo', ruling: 'Sol' },
    { name: 'Virgem', start: [8, 23], end: [9, 22], element: 'Terra', ruling: 'Mercúrio' },
    { name: 'Libra', start: [9, 23], end: [10, 22], element: 'Ar', ruling: 'Vênus' },
    { name: 'Escorpião', start: [10, 23], end: [11, 21], element: 'Água', ruling: 'Plutão' },
    { name: 'Sagitário', start: [11, 22], end: [12, 21], element: 'Fogo', ruling: 'Júpiter' },
    { name: 'Capricórnio', start: [12, 22], end: [1, 19], element: 'Terra', ruling: 'Saturno' },
    { name: 'Aquário', start: [1, 20], end: [2, 18], element: 'Ar', ruling: 'Urano' },
    { name: 'Peixes', start: [2, 19], end: [3, 20], element: 'Água', ruling: 'Netuno' }
  ];

  const calculateNumerology = (name) => {
    const values = {
      'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5, 'f': 6, 'g': 7, 'h': 8, 'i': 9,
      'j': 1, 'k': 2, 'l': 3, 'm': 4, 'n': 5, 'o': 6, 'p': 7, 'q': 8, 'r': 9,
      's': 1, 't': 2, 'u': 3, 'v': 4, 'w': 5, 'x': 6, 'y': 7, 'z': 8
    };
    
    let sum = 0;
    name.toLowerCase().split('').forEach(char => {
      if (values[char]) sum += values[char];
    });
    
    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
      sum = sum.toString().split('').reduce((a, b) => a + parseInt(b), 0);
    }
    
    return sum;
  };

  const getZodiacSign = (date) => {
    const [year, month, day] = date.split('-').map(Number);
    
    for (let sign of zodiacSigns) {
      const [startMonth, startDay] = sign.start;
      const [endMonth, endDay] = sign.end;
      
      if (startMonth === endMonth) {
        if (month === startMonth && day >= startDay && day <= endDay) return sign;
      } else {
        if (
          (month === startMonth && day >= startDay) || 
          (month === endMonth && day <= endDay)
        ) return sign;
      }
    }
    return zodiacSigns[0];
  };

  const getMoonSign = (date) => {
    const signs = zodiacSigns.map(s => s.name);
    const dateObj = new Date(date);
    const dayOfYear = Math.floor((dateObj - new Date(dateObj.getFullYear(), 0, 0)) / 86400000);
    const index = Math.floor((dayOfYear * 12 / 365)) % 12;
    return signs[index];
  };

  const getAscendant = (time) => {
    if (!time) return 'Não calculado';
    const [hours] = time.split(':').map(Number);
    const signs = zodiacSigns.map(s => s.name);
    const index = Math.floor(hours / 2) % 12;
    return signs[index];
  };

  const getPlanetaryPositions = (date) => {
    const [year, month, day] = date.split('-').map(Number);
    const dateObj = new Date(year, month - 1, day);
    const dayOfYear = Math.floor((dateObj - new Date(dateObj.getFullYear(), 0, 0)) / 86400000);
    
    const signs = zodiacSigns.map(s => s.name);
    
    return {
      mercury: signs[(Math.floor(dayOfYear / 88 * 12)) % 12],
      venus:   signs[(Math.floor(dayOfYear / 225 * 12)) % 12],
      mars:    signs[(Math.floor(dayOfYear / 687 * 12)) % 12],
      jupiter: signs[(Math.floor(year / 12) % 12)],
      saturn:  signs[(Math.floor(year / 29) % 12)],
      uranus:  signs[(Math.floor(year / 84) % 12)],
      neptune: signs[(Math.floor(year / 165) % 12)],
      pluto:   signs[(Math.floor(year / 248) % 12)]
    };
  };

  const generateAstralMap = async () => {
    setLoading(true);
    
    try {
      const sunSign = getZodiacSign(formData.birthDate);
      const moonSign = getMoonSign(formData.birthDate);
      const ascendant = getAscendant(formData.birthTime);
      const lifePathNumber = calculateNumerology(formData.name);
      const planets = getPlanetaryPositions(formData.birthDate);
      
      const [year, month, day] = formData.birthDate.split('-');
      const birthDateFormatted = `${day}/${month}/${year}`;

      const prompt = `Você é um astrólogo profissional altamente experiente. Gere uma interpretação de mapa astral COMPLETA, PROFUNDA E ÚNICA para esta pessoa:

**DADOS DA PESSOA:**
- Nome: ${formData.name}
- Sexo: ${formData.sex}
- Data de nascimento: ${birthDateFormatted}
- Hora: ${formData.birthTime}
- Local: ${formData.city}, ${formData.state}, ${formData.country}

**POSIÇÕES ASTROLÓGICAS CALCULADAS:**
- Sol: ${sunSign.name} (Elemento: ${sunSign.element}, Regente: ${sunSign.ruling})
- Lua: ${moonSign}
- Ascendente: ${ascendant}
- Mercúrio: ${planets.mercury}
- Vênus: ${planets.venus}
- Marte: ${planets.mars}
- Júpiter: ${planets.jupiter}
- Saturno: ${planets.saturn}
- Urano: ${planets.uranus}
- Netuno: ${planets.neptune}
- Plutão: ${planets.pluto}
- Número do Caminho da Vida (Numerologia): ${lifePathNumber}

**INSTRUÇÕES:**
Crie uma interpretação ÚNICA e PERSONALIZADA baseada nessa combinação específica de posições. NÃO use respostas genéricas.

Gere o conteúdo em formato JSON com esta estrutura EXATA:

{
  "personalidade": "Análise profunda da personalidade baseada em Sol, Lua e Ascendente. Mínimo 4-5 frases explicando como esses elementos se combinam de forma única nesta pessoa.",
  
  "pontos_fortes": [
    "Ponto forte específico 1 com explicação",
    "Ponto forte específico 2 com explicação",
    "Ponto forte específico 3 com explicação",
    "Ponto forte específico 4 com explicação"
  ],
  
  "pontos_fracos": [
    "Desafio 1 com contexto",
    "Desafio 2 com contexto",
    "Desafio 3 com contexto"
  ],
  
  "guia_desenvolvimento": "Guia PRÁTICO e ESPECÍFICO com ações concretas para desenvolver os pontos fortes e lidar com os desafios. Mínimo 4-5 frases com estratégias reais.",
  
  "previsoes": {
    "amor": "Previsão detalhada sobre relacionamentos, considerando Vênus e Lua. Incluir tendências gerais sem prazos específicos. Mínimo 3-4 frases.",
    "carreira": "Análise de carreira baseada em Sol, Mercúrio, Júpiter e Saturno. Áreas favoráveis e caminhos de sucesso. Mínimo 3-4 frases.",
    "saude": "Orientações de saúde baseadas no elemento do Sol e posições planetárias. Mínimo 3 frases.",
    "espiritualidade": "Caminho espiritual baseado em Netuno, Plutão e número pessoal. Mínimo 3 frases.",
    "financas": "Tendências financeiras baseadas em Júpiter, Saturno e práticas favoráveis. Mínimo 3 frases."
  },
  
  "sol_profundo": "Análise profunda do Sol em ${sunSign.name} - características, motivações, propósito. Mínimo 3-4 frases.",
  "lua_profunda": "Análise profunda da Lua em ${moonSign} - mundo emocional, necessidades. Mínimo 3-4 frases.",
  "ascendente_profundo": "Análise do Ascendente em ${ascendant} - máscara social, primeira impressão. Mínimo 3 frases.",
  "mercurio": "Como ${formData.name} pensa e se comunica com Mercúrio em ${planets.mercury}. Mínimo 2-3 frases.",
  "venus": "Estilo de amor e relacionamentos com Vênus em ${planets.venus}. Mínimo 2-3 frases.",
  "marte": "Como age e busca objetivos com Marte em ${planets.mars}. Mínimo 2-3 frases."
}

IMPORTANTE: 
- Seja ESPECÍFICO para essa combinação exata de posições
- Use uma linguagem profissional, envolvente e precisa
- Conecte as diferentes posições planetárias mostrando como elas interagem
- Seja profundo mas acessível
- NÃO use frases genéricas que serviriam para qualquer pessoa
- Considere o sexo da pessoa nas interpretações quando relevante
- Retorne APENAS o JSON, sem texto adicional antes ou depois`;

      const response = await fetch("/api/astral-map", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      const aiResult = data.aiResult;

      setResult({
        sunSign,
        moonSign,
        ascendant,
        lifePathNumber,
        planets,
        aiInterpretation: aiResult
      });
      
    } catch (error) {
      console.error('Erro ao gerar mapa astral:', error);
      alert('Erro ao gerar seu mapa astral. Por favor, tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.sex || !formData.birthDate || !formData.birthTime) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }
    generateAstralMap();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // === TELAS ===

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 flex items-center justify-center p-6">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-purple-300 animate-spin mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Consultando as Estrelas...</h2>
          <p className="text-purple-200">Gerando sua interpretação única e personalizada</p>
        </div>
      </div>
    );
  }

  if (result) {
    const ai = result.aiInterpretation;
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 p-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-8 h-8 text-yellow-300" />
              <h1 className="text-4xl font-bold text-white">Seu Mapa Astral</h1>
              <Sparkles className="w-8 h-8 text-yellow-300" />
            </div>
            <p className="text-purple-200 text-lg">Olá, {formData.name}! Interpretação única gerada por IA</p>
            <button
              onClick={() => setResult(null)}
              className="mt-4 text-purple-300 hover:text-white transition-colors"
            >
              ← Nova Consulta
            </button>
          </div>

          {/* Perfil Astrológico Principal */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-300" />
              Perfil Astrológico
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-purple-800/30 p-4 rounded-xl">
                <p className="text-purple-200 text-sm mb-1">☀️ Sol</p>
                <p className="text-white text-2xl font-bold">{result.sunSign.name}</p>
                <p className="text-purple-300 text-xs mt-1">Regente: {result.sunSign.ruling}</p>
              </div>
              <div className="bg-purple-800/30 p-4 rounded-xl">
                <p className="text-purple-200 text-sm mb-1">🌙 Lua</p>
                <p className="text-white text-2xl font-bold">{result.moonSign}</p>
                <p className="text-purple-300 text-xs mt-1">Mundo emocional</p>
              </div>
              <div className="bg-purple-800/30 p-4 rounded-xl">
                <p className="text-purple-200 text-sm mb-1">⬆️ Ascendente</p>
                <p className="text-white text-2xl font-bold">{result.ascendant}</p>
                <p className="text-purple-300 text-xs mt-1">Máscara social</p>
              </div>
            </div>

            {/* Análises Profundas */}
            <div className="space-y-4 mt-6">
              <div className="bg-orange-500/10 p-4 rounded-lg border border-orange-400/20">
                <h3 className="text-lg font-bold text-white mb-2">☀️ Sol em {result.sunSign.name}</h3>
                <p className="text-purple-100 leading-relaxed">{ai.sol_profundo}</p>
              </div>
              
              <div className="bg-blue-500/10 p-4 rounded-lg border border-blue-400/20">
                <h3 className="text-lg font-bold text-white mb-2">🌙 Lua em {result.moonSign}</h3>
                <p className="text-purple-100 leading-relaxed">{ai.lua_profunda}</p>
              </div>
              
              <div className="bg-purple-500/10 p-4 rounded-lg border border-purple-400/20">
                <h3 className="text-lg font-bold text-white mb-2">⬆️ Ascendente em {result.ascendant}</h3>
                <p className="text-purple-100 leading-relaxed">{ai.ascendente_profundo}</p>
              </div>
            </div>
          </div>

          {/* Planetas Pessoais */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-6 h-6 text-yellow-300" />
              Planetas Pessoais
            </h2>
            <div className="space-y-4">
              <div className="bg-green-500/10 p-4 rounded-lg border border-green-400/20">
                <h3 className="text-lg font-bold text-white mb-2">💬 Mercúrio em {result.planets.mercury}</h3>
                <p className="text-purple-100">{ai.mercurio}</p>
              </div>
              
              <div className="bg-pink-500/10 p-4 rounded-lg border border-pink-400/20">
                <h3 className="text-lg font-bold text-white mb-2">❤️ Vênus em {result.planets.venus}</h3>
                <p className="text-purple-100">{ai.venus}</p>
              </div>
              
              <div className="bg-red-500/10 p-4 rounded-lg border border-red-400/20">
                <h3 className="text-lg font-bold text-white mb-2">🔥 Marte em {result.planets.mars}</h3>
                <p className="text-purple-100">{ai.marte}</p>
              </div>
            </div>
          </div>

          {/* Numerologia */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-6 h-6 text-yellow-300" />
              Numerologia
            </h2>
            <div className="bg-purple-800/30 p-4 rounded-xl">
              <p className="text-purple-200 text-sm mb-1">Número do Caminho da Vida</p>
              <p className="text-white text-4xl font-bold mb-2">{result.lifePathNumber}</p>
              <p className="text-purple-100 text-sm">
                Revela seu propósito de vida e desafios nesta jornada.
              </p>
            </div>
          </div>

          {/* Personalidade */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Brain className="w-6 h-6 text-yellow-300" />
              Síntese da Personalidade
            </h2>
            <p className="text-purple-100 leading-relaxed">{ai.personalidade}</p>
          </div>

          {/* Pontos Fortes */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-green-400" />
              Seus Pontos Fortes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ai.pontos_fortes.map((strength, index) => (
                <div key={index} className="flex items-start gap-3 bg-green-500/10 p-4 rounded-lg border border-green-400/20">
                  <Star className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <p className="text-purple-100">{strength}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pontos Fracos */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-orange-400" />
              Desafios e Áreas de Crescimento
            </h2>
            <div className="space-y-3">
              {ai.pontos_fracos.map((weakness, index) => (
                <div key={index} className="flex items-start gap-3 bg-orange-500/10 p-4 rounded-lg border border-orange-400/20">
                  <Eye className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  <p className="text-purple-100">{weakness}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Guia Desenvolvimento */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-yellow-300" />
              Guia Prático de Desenvolvimento
            </h2>
            <div className="bg-yellow-500/10 p-5 rounded-lg border border-yellow-400/20">
              <p className="text-purple-100 leading-relaxed whitespace-pre-line">{ai.guia_desenvolvimento}</p>
            </div>
          </div>

          {/* Previsões */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Eye className="w-6 h-6 text-yellow-300" />
              Tendências e Caminhos
            </h2>
            
            <div className="space-y-4">
              <div className="bg-pink-500/10 p-5 rounded-xl border border-pink-400/20">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <h3 className="text-xl font-bold text-white">Amor e Relacionamentos</h3>
                </div>
                <p className="text-purple-100 leading-relaxed">{ai.previsoes.amor}</p>
              </div>

              <div className="bg-blue-500/10 p-5 rounded-xl border border-blue-400/20">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  <h3 className="text-xl font-bold text-white">Carreira e Propósito</h3>
                </div>
                <p className="text-purple-100 leading-relaxed">{ai.previsoes.carreira}</p>
              </div>

              <div className="bg-green-500/10 p-5 rounded-xl border border-green-400/20">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-5 h-5 text-green-400" />
                  <h3 className="text-xl font-bold text-white">Saúde e Bem-estar</h3>
                </div>
                <p className="text-purple-100 leading-relaxed">{ai.previsoes.saude}</p>
              </div>

              <div className="bg-purple-500/10 p-5 rounded-xl border border-purple-400/20">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  <h3 className="text-xl font-bold text-white">Espiritualidade</h3>
                </div>
                <p className="text-purple-100 leading-relaxed">{ai.previsoes.espiritualidade}</p>
              </div>

              <div className="bg-yellow-500/10 p-5 rounded-xl border border-yellow-400/20">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-yellow-400" />
                  <h3 className="text-xl font-bold text-white">Finanças e Prosperidade</h3>
                </div>
                <p className="text-purple-100 leading-relaxed">{ai.previsoes.financas}</p>
              </div>
            </div>
          </div>

          {/* Planetas Sociais */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-300/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-300" />
              Planetas Sociais e Geracionais
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <div className="bg-purple-700/30 p-3 rounded-lg text-center">
                <p className="text-purple-200 text-xs mb-1">♃ Júpiter</p>
                <p className="text-white font-bold">{result.planets.jupiter}</p>
              </div>
              <div className="bg-purple-700/30 p-3 rounded-lg text-center">
                <p className="text-purple-200 text-xs mb-1">♄ Saturno</p>
                <p className="text-white font-bold">{result.planets.saturn}</p>
              </div>
              <div className="bg-purple-700/30 p-3 rounded-lg text-center">
                <p className="text-purple-200 text-xs mb-1">♅ Urano</p>
                <p className="text-white font-bold">{result.planets.uranus}</p>
              </div>
              <div className="bg-purple-700/30 p-3 rounded-lg text-center">
                <p className="text-purple-200 text-xs mb-1">♆ Netuno</p>
                <p className="text-white font-bold">{result.planets.neptune}</p>
              </div>
              <div className="bg-purple-700/30 p-3 rounded-lg text-center">
                <p className="text-purple-200 text-xs mb-1">♇ Plutão</p>
                <p className="text-white font-bold">{result.planets.pluto}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-purple-300 text-sm mb-2">
              ✨ Interpretação única gerada por IA (ChatGPT / OpenAI) ✨
            </p>
            <p className="text-purple-400 text-xs">
              Que as estrelas iluminem seu caminho
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Tela inicial (formulário)
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-yellow-300" />
            <h1 className="text-5xl font-bold text-white">Mapa Astral</h1>
            <Sparkles className="w-10 h-10 text-yellow-300" />
          </div>
          <p className="text-purple-200 text-lg">Interpretação única gerada por IA</p>
          <p className="text-purple-300 text-sm mt-2">Cada análise é personalizada exclusivamente para você</p>
        </div>

        {/* Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-purple-300/20">
          <div className="space-y-6">
            {/* Nome */}
            <div>
              <label className="flex items-center gap-2 text-white mb-2 font-medium">
                <User className="w-5 h-5 text-purple-300" />
                Primeiro Nome *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-purple-300/30 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                placeholder="Digite seu primeiro nome"
                required
              />
            </div>

            {/* Sexo */}
            <div>
              <label className="flex items-center gap-2 text-white mb-2 font-medium">
                <User className="w-5 h-5 text-purple-300" />
                Sexo *
              </label>
              <select
                name="sex"
                value={formData.sex}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-purple-300/30 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                required
              >
                <option value="" className="bg-purple-900">Selecione</option>
                <option value="masculino" className="bg-purple-900">Masculino</option>
                <option value="feminino" className="bg-purple-900">Feminino</option>
              </select>
            </div>

            {/* Data de Nascimento */}
            <div>
              <label className="flex items-center gap-2 text-white mb-2 font-medium">
                <Calendar className="w-5 h-5 text-purple-300" />
                Data de Nascimento *
              </label>
              <input
                type="date"
                name="birthDate"
                value={formData.birthDate}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-purple-300/30 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                required
              />
            </div>

            {/* Hora de Nascimento */}
            <div>
              <label className="flex items-center gap-2 text-white mb-2 font-medium">
                <Clock className="w-5 h-5 text-purple-300" />
                Hora Exata de Nascimento *
              </label>
              <input
                type="time"
                name="birthTime"
                value={formData.birthTime}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-purple-300/30 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                required
              />
            </div>

            {/* Localização */}
            <div>
              <label className="flex items-center gap-2 text-white mb-2 font-medium">
                <MapPin className="w-5 h-5 text-purple-300" />
                Local de Nascimento
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-lg bg-white/10 border border-purple-300/30 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                  placeholder="Cidade"
                />
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-lg bg-white/10 border border-purple-300/30 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                  placeholder="Estado"
                />
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-lg bg-white/10 border border-purple-300/30 text-white placeholder-purple-300/50 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
                  placeholder="País"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              <Sparkles className="w-5 h-5" />
              Gerar Meu Mapa Astral com IA
              <Sparkles className="w-5 h-5" />
            </button>
          </div>

          <p className="text-purple-300 text-xs text-center mt-6">
            * Campos obrigatórios | A IA gerará uma interpretação única para você
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-purple-300 text-sm">
            ✨ Powered by ChatGPT / OpenAI ✨
          </p>
        </div>
      </div>
    </div>
  );
};

export default AstralMapReader;
