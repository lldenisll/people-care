import Image from "next/image";
import styles from "./page.module.css";
import CultureGenerator from "@/components/CultureGenerator";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.logoContainer}>
              <Image
                src="/logo.png"
                alt="PeopleCare Logo"
                width={240}
                height={240}
                priority
                className={styles.logo}
              />
            </div>
            <h1 className={styles.heroTitle}>
              WECARE<br /><span className={styles.highlight}>A PEOPLECARE CHEGOU</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Transformando culturas que conectam pessoas e impulsionam resultados. <br />
              <strong>ESTRATÉGIA HUMANIZADA PARA PESSOAS & CULTURA.</strong>
            </p>
            <div className={styles.ctaGroup}>
              <a href="#expertises" className="btn-primary">Conheça Nossas Soluções</a>
              <a href="#culture-test" className="btn-secondary">Faça o Teste de Cultura</a>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertises" className={styles.section}>
        <div className="container">
          <h2 className="section-title">O que fazemos</h2>
          <p className="section-subtitle">
            Atuamos lado a lado com lideranças para transformar desafios em clareza, processos em eficiência e cultura em vantagem competitiva.
          </p>

          <div className={styles.grid}>
            <div className="glass-card">
              <div className={styles.cardIcon}>🌱</div>
              <h3>Cultura Organizacional</h3>
              <p>Consultoria completa em criação, propagação e manutenção de uma cultura forte que impulsiona seus resultados.</p>
            </div>
            <div className="glass-card">
              <div className={styles.cardIcon}>🗺️</div>
              <h3>Jornada do Colaborador</h3>
              <p>Desde a atração e onboarding humanizado até um offboarding respeitoso. Criamos rituais consistentes para o Employee Experience.</p>
            </div>
            <div className="glass-card">
              <div className={styles.cardIcon}>🤖</div>
              <h3>RH Estratégico & AI</h3>
              <p>Como a Inteligência Artificial pode impactar as operações de RH e potencializar o trabalho da sua equipe.</p>
            </div>
            <div className="glass-card">
              <div className={styles.cardIcon}>🎯</div>
              <h3>Aquisição de Talentos</h3>
              <p>Recrutamento estratégico que avalia não apenas as competências técnicas, mas a aderência profunda aos valores da empresa.</p>
            </div>
            <div className="glass-card">
              <div className={styles.cardIcon}>💚</div>
              <h3>Saúde e Bem-estar</h3>
              <p>Programas e estratégias para garantir um ambiente psicologicamente seguro, focado na saúde mental e física do time.</p>
            </div>
            <div className="glass-card">
              <div className={styles.cardIcon}>🏆</div>
              <h3>Certificações (GPTW)</h3>
              <p>Consultoria especializada para trilhar o caminho visando certificações como as melhores empresas para se trabalhar.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.imgSection}>
        <div className="container">
          <div className={styles.imgWrap}>
            <div className={styles.imgText}>
              <h2>Unlock the power of <span style={{ color: 'var(--primary)' }}>People & Culture</span></h2>
              <p>Se a sua empresa precisa estruturar um RH que apoia o negócio de forma inteligente, nós estamos aqui para isso. Somos parceiros de quem entende que pessoas não são apenas um departamento, são o motor que sustenta resultados, performance e crescimento sustentável.</p>
              <br />
              <p><strong>Deslize para o sucesso, transformando seu negócio de dentro para fora.</strong></p>
            </div>
            <div className={styles.imgWrapperInside}>
              <Image
                src="/unlock_people_culture.png"
                alt="PeopleCare WeCare"
                width={400}
                height={500}
                className={styles.brandedImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Culture Generator Section */}
      <section id="culture-test" className={`${styles.section} ${styles.bgAccent}`}>
        <div className="container">
          <h2 className="section-title">Qual é o Arquétipo da sua Cultura?</h2>
          <p className="section-subtitle">
            Faça nosso diagnóstico rápido interativo (MVP). Avalie suas práticas atuais e descubra qual modelo de trabalho reflete a realidade da sua empresa hoje.
          </p>
          <CultureGenerator />
        </div>
      </section>

      {/* About the Owner */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <h2>A fundadora por trás da PeopleCare</h2>
              <h3 className={styles.aboutRole}>Lais Leite — Culture Architect & HR Partner</h3>
              <p>
                Acredito que a <strong>Employee Experience</strong> é construída todos os dias: nas conversas que temos, nos processos que desenhamos e na cultura viva que nutrimos. Meu propósito é ajudar a criar ambientes de trabalho mais humanos, seguros e engajadores, alinhando a estratégia do negócio com as reais necessidades das pessoas.
              </p>
              <p>
                Com <strong>mais de 15 anos de experiência em People & Culture</strong>, atuei em empresas de grande porte e hyper-growth como <strong>Facebook, Hash, Wildlife Studios, Grupo Fleury e Bloomin' Brands</strong>. Desenhando jornadas com significado, desde a atração de talentos até um offboarding coerente e humanizado.
              </p>
            </div>
            <div className={styles.aboutStats}>
              <div className={styles.statBox}>
                <span className={styles.statNum}>15+</span>
                <span className={styles.statLabel}>Anos de Experiência em RH & Cultura</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNum}>Global</span>
                <span className={styles.statLabel}>Atuação Brasil, PT & Europa</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNum}>Startups</span>
                <span className={styles.statLabel}>Expert em Ambientes Dinâmicos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <p>&copy; {new Date().getFullYear()} PeopleCare. Transformando culturas que conectam pessoas e impulsionam resultados.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
