"use client";

import React, { useState } from "react";
import styles from "./CultureGenerator.module.css";

interface Question {
  id: number;
  text: string;
  options: {
    label: string;
    archetype: string;
    score: number;
  }[];
}

const questions: Question[] = [
  {
    id: 1,
    text: "Como as decisões são tomadas na sua empresa?",
    options: [
      { label: "De cima para baixo, focadas puramente em metas e resultados rápidos", archetype: "Result-Driven", score: 1 },
      { label: "De forma colaborativa, ouvindo diferentes níveis e setores", archetype: "Collaborative", score: 2 },
      { label: "De forma ágil e descentralizada, com foco em testar e aprender", archetype: "Innovation", score: 3 },
    ]
  },
  {
    id: 2,
    text: "Qual é o modelo de trabalho predominante e como a empresa enxerga isso?",
    options: [
      { label: "100% presencial, priorizando o controle e rituais tradicionais", archetype: "Traditional", score: 1 },
      { label: "Híbrido ou remoto, com flexibilidade e foco na entrega (Remote-first)", archetype: "Flexible", score: 3 },
      { label: "Baseado totalmente na necessidade do colaborador, focado no bem-estar", archetype: "Empathy-Led", score: 2 },
    ]
  },
  {
    id: 3,
    text: "Como a liderança reage a erros cometidos pela equipe?",
    options: [
      { label: "Erros são punidos ou evitados a todo custo (foco em compliance)", archetype: "Process-Driven", score: 1 },
      { label: "A liderança apoia, oferecendo feedback e buscando resolução conjunta", archetype: "Empathy-Led", score: 2 },
      { label: "Erros são celebrados como parte do processo de inovação e aprendizado", archetype: "Innovation", score: 3 },
    ]
  },
  {
    id: 4,
    text: "Como é o processo de Onboarding de novos colaboradores?",
    options: [
      { label: "Muito estruturado e burocrático, focado em regras institucionais", archetype: "Process-Driven", score: 1 },
      { label: "Focado no acolhimento humano, conexões e rituais culturais", archetype: "Collaborative", score: 2 },
      { label: "Totalmente focado em imersão acelerada e autonomia desde o primeiro dia", archetype: "Innovation", score: 3 },
    ]
  }
];

export default function CultureGenerator() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [result, setResult] = useState<string | null>(null);

  const handleOptionSelect = (archetype: string) => {
    const newAnswers = { ...answers, [currentQuestion]: archetype };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers: { [key: number]: string }) => {
    // Basic counting logic for MVP
    const counts: { [key: string]: number } = {};
    Object.values(finalAnswers).forEach(arch => {
      counts[arch] = (counts[arch] || 0) + 1;
    });

    // Find the archetype with the max count
    let maxArch = "";
    let maxCount = 0;
    for (const [arch, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        maxArch = arch;
      }
    }

    const descriptions: { [key: string]: { title: string, desc: string } } = {
      "Result-Driven": { title: "Cultura Focada em Resultados (Result-Driven)", desc: "Sua empresa prioriza a performance e o atingimento de metas. A tomada de decisão é centralizada e visa eficiência." },
      "Traditional": { title: "Cultura Tradicional", desc: "A hierarquia e o controle estruturado são os pilares da sua organização. Valoriza-se o presencial e processos bem definidos." },
      "Process-Driven": { title: "Cultura Baseada em Processos", desc: "Regras, compliance e estruturação guiam o dia a dia. Evitar riscos é uma prioridade, garantindo o padrão estabelecido." },
      "Collaborative": { title: "Cultura Colaborativa", desc: "A força da empresa está no time. A tomada de decisão é compartilhada e as relações interpessoais são altamente valorizadas." },
      "Empathy-Led": { title: "Cultura Liderada pela Empatia (Empathy-Led)", desc: "O foco no bem-estar humano é primordial. A liderança é acolhedora e busca conciliar as necessidades do colaborador com as da empresa." },
      "Flexible": { title: "Cultura Flexível / Remote-First", desc: "Autonomia é a palavra-chave. O foco está na entrega e na confiança mútua, independentemente de onde o trabalho é feito." },
      "Innovation": { title: "Cultura de Inovação", desc: "A agilidade, a experimentação e a segurança psicológica para o erro pautam o dia a dia. Tudo gira em torno de aprender e iterar rápido." }
    };

    setResult(maxArch);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <div className={styles.container}>
      <div className={styles.cardHeader}>
        <div className={styles.progress}>
          {!result ? `Pergunta ${currentQuestion + 1} de ${questions.length}` : 'Seu Diagnóstico Cultural'}
        </div>
        <div className={styles.progressBar}>
          <div 
            className={styles.progressFill} 
            style={{ width: `${result ? 100 : ((currentQuestion) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className={styles.cardBody}>
        {!result ? (
          <div className={styles.questionSection}>
            <h3 className={styles.questionText}>{questions[currentQuestion].text}</h3>
            <div className={styles.optionsList}>
              {questions[currentQuestion].options.map((opt, idx) => (
                <button
                  key={idx}
                  className={styles.optionButton}
                  onClick={() => handleOptionSelect(opt.archetype)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className={styles.resultSection}>
            <div className={styles.resultIcon}>🎯</div>
            <h3 className={styles.resultTitle}>
              {/* @ts-ignore  */}
              {result === "Innovation" || result === "Collaborative" || result === "Result-Driven" || result === "Traditional" || result === "Process-Driven" || result === "Empathy-Led" || result === "Flexible" ? 
                {
                  "Result-Driven": "Cultura Focada em Resultados (Result-Driven)",
                  "Traditional": "Cultura Tradicional",
                  "Process-Driven": "Cultura Baseada em Processos",
                  "Collaborative": "Cultura Colaborativa",
                  "Empathy-Led": "Cultura Liderada pela Empatia (Empathy-Led)",
                  "Flexible": "Cultura Flexível / Remote-First",
                  "Innovation": "Cultura de Inovação"
                }[result] : result}
            </h3>
            <p className={styles.resultDesc}>
              {/* @ts-ignore */}
               {result === "Innovation" || result === "Collaborative" || result === "Result-Driven" || result === "Traditional" || result === "Process-Driven" || result === "Empathy-Led" || result === "Flexible" ? 
                {
                  "Result-Driven": "Sua empresa prioriza a performance e o atingimento de metas. A tomada de decisão é centralizada e visa eficiência.",
                  "Traditional": "A hierarquia e o controle estruturado são os pilares da sua organização. Valoriza-se o presencial e processos bem definidos.",
                  "Process-Driven": "Regras, compliance e estruturação guiam o dia a dia. Evitar riscos é uma prioridade, garantindo o padrão estabelecido.",
                  "Collaborative": "A força da empresa está no time. A tomada de decisão é compartilhada e as relações interpessoais são altamente valorizadas.",
                  "Empathy-Led": "O foco no bem-estar humano é primordial. A liderança é acolhedora e busca conciliar as necessidades do colaborador com as da empresa.",
                  "Flexible": "Autonomia é a palavra-chave. O foco está na entrega e na confiança mútua, independentemente de onde o trabalho é feito.",
                  "Innovation": "A agilidade, a experimentação e a segurança psicológica para o erro pautam o dia a dia. Tudo gira em torno de aprender e iterar rápido."
                }[result] : ""}
            </p>
            
            <div className={styles.aiNotice}>
              ✨ No futuro, nossa IA fará um mapeamento profundo da sua cultura com base nestas respostas!
            </div>

            <button className="btn-primary" onClick={resetQuiz} style={{ marginTop: '24px' }}>
              Refazer o Teste
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
