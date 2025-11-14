// ====================================================
// CÓDIGOS JAVASCRIPT PARA O CONSOLE DO CLAUDE (macOS)
// ====================================================
// Cole estes códigos no console do desenvolvedor (Cmd+Option+I)

// ----------------------------------------------------
// 1. AUMENTAR TAMANHO DA FONTE
// ----------------------------------------------------
// Aumenta o tamanho da fonte para melhor leitura
(function aumentarFonte() {
  document.body.style.fontSize = '18px';
  document.body.style.lineHeight = '1.8';
  console.log('✓ Fonte aumentada para 18px');
})();

// ----------------------------------------------------
// 2. MODO ESCURO APRIMORADO
// ----------------------------------------------------
// Aplica um modo escuro mais confortável para os olhos
(function modoEscuroAprimorado() {
  const style = document.createElement('style');
  style.textContent = `
    * {
      background-color: #1a1a1a !important;
      color: #e0e0e0 !important;
      border-color: #333 !important;
    }
    a {
      color: #66b3ff !important;
    }
    pre, code {
      background-color: #2d2d2d !important;
      color: #f0f0f0 !important;
    }
  `;
  document.head.appendChild(style);
  console.log('✓ Modo escuro aprimorado ativado');
})();

// ----------------------------------------------------
// 3. ALTO CONTRASTE
// ----------------------------------------------------
// Aumenta o contraste para melhor visibilidade
(function altoContraste() {
  const style = document.createElement('style');
  style.textContent = `
    * {
      filter: contrast(1.3) brightness(1.1) !important;
    }
  `;
  document.head.appendChild(style);
  console.log('✓ Alto contraste ativado');
})();

// ----------------------------------------------------
// 4. MODO SÉPIA (REDUZ CANSAÇO VISUAL)
// ----------------------------------------------------
// Aplica filtro sépia para reduzir luz azul
(function modoSepia() {
  document.body.style.filter = 'sepia(0.3)';
  console.log('✓ Modo sépia ativado (reduz luz azul)');
})();

// ----------------------------------------------------
// 5. LARGURA MÁXIMA PARA LEITURA
// ----------------------------------------------------
// Limita largura do texto para leitura confortável
(function larguraLeitura() {
  const containers = document.querySelectorAll('div, main, article');
  containers.forEach(el => {
    el.style.maxWidth = '800px';
    el.style.margin = '0 auto';
  });
  console.log('✓ Largura otimizada para leitura');
})();

// ----------------------------------------------------
// 6. ESPAÇAMENTO AUMENTADO
// ----------------------------------------------------
// Aumenta espaçamento entre elementos
(function aumentarEspacamento() {
  const style = document.createElement('style');
  style.textContent = `
    p, div, span {
      margin-bottom: 1.5em !important;
      padding: 0.5em !important;
    }
  `;
  document.head.appendChild(style);
  console.log('✓ Espaçamento aumentado');
})();

// ----------------------------------------------------
// 7. MODO FOCO (REMOVE DISTRAÇÕES)
// ----------------------------------------------------
// Oculta elementos laterais e foca no conteúdo
(function modoFoco() {
  const style = document.createElement('style');
  style.textContent = `
    nav, aside, .sidebar, [role="navigation"] {
      display: none !important;
    }
    main, article, .content {
      width: 100% !important;
      max-width: 900px !important;
      margin: 0 auto !important;
    }
  `;
  document.head.appendChild(style);
  console.log('✓ Modo foco ativado');
})();

// ----------------------------------------------------
// 8. DESTAQUE DE LINKS
// ----------------------------------------------------
// Torna links mais visíveis
(function destacarLinks() {
  const links = document.querySelectorAll('a');
  links.forEach(link => {
    link.style.textDecoration = 'underline';
    link.style.fontWeight = 'bold';
    link.style.color = '#00aaff';
  });
  console.log(`✓ ${links.length} links destacados`);
})();

// ----------------------------------------------------
// 9. MODO DISLEXIA (FONTE MAIS CLARA)
// ----------------------------------------------------
// Aplica fonte mais clara para leitura facilitada
(function modoDislexia() {
  const style = document.createElement('style');
  style.textContent = `
    * {
      font-family: 'Comic Sans MS', 'Arial', sans-serif !important;
      letter-spacing: 0.12em !important;
      word-spacing: 0.16em !important;
      line-height: 2 !important;
    }
  `;
  document.head.appendChild(style);
  console.log('✓ Modo dislexia ativado');
})();

// ----------------------------------------------------
// 10. INVERTER CORES
// ----------------------------------------------------
// Inverte todas as cores da página
(function inverterCores() {
  document.body.style.filter = 'invert(1) hue-rotate(180deg)';
  const images = document.querySelectorAll('img, video');
  images.forEach(img => {
    img.style.filter = 'invert(1) hue-rotate(180deg)';
  });
  console.log('✓ Cores invertidas');
})();

// ----------------------------------------------------
// 11. CURSOR GRANDE
// ----------------------------------------------------
// Aumenta o tamanho do cursor
(function cursorGrande() {
  const style = document.createElement('style');
  style.textContent = `
    * {
      cursor: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="10" fill="red" opacity="0.5"/></svg>') 16 16, auto !important;
    }
  `;
  document.head.appendChild(style);
  console.log('✓ Cursor aumentado');
})();

// ----------------------------------------------------
// 12. RESETAR TODAS AS MODIFICAÇÕES
// ----------------------------------------------------
// Remove todos os estilos customizados
(function resetar() {
  const customStyles = document.querySelectorAll('style[data-custom]');
  customStyles.forEach(style => style.remove());
  document.body.style = '';
  document.querySelectorAll('*').forEach(el => {
    el.style.filter = '';
  });
  location.reload();
  console.log('✓ Todas as modificações resetadas');
})();

// ----------------------------------------------------
// 13. COMBO: MODO LEITURA CONFORTÁVEL
// ----------------------------------------------------
// Aplica várias melhorias de uma vez
(function modoLeituraConfortavel() {
  // Fundo creme suave
  document.body.style.backgroundColor = '#f5f3e8';
  document.body.style.color = '#2d2d2d';

  // Fonte e espaçamento
  document.body.style.fontSize = '18px';
  document.body.style.lineHeight = '1.8';
  document.body.style.fontFamily = 'Georgia, serif';

  // Largura confortável
  const style = document.createElement('style');
  style.setAttribute('data-custom', 'reading');
  style.textContent = `
    main, article, .content, [role="main"] {
      max-width: 750px !important;
      margin: 2em auto !important;
      padding: 2em !important;
      background: #fffef9 !important;
      box-shadow: 0 0 30px rgba(0,0,0,0.1) !important;
    }
    p {
      margin-bottom: 1.5em !important;
    }
    h1, h2, h3 {
      color: #1a1a1a !important;
      margin-top: 1.5em !important;
    }
  `;
  document.head.appendChild(style);

  console.log('✓ Modo leitura confortável ativado');
})();

// ----------------------------------------------------
// 14. MODO NOTURNO VERMELHO (PRESERVA VISÃO NOTURNA)
// ----------------------------------------------------
// Aplica filtro vermelho para uso noturno
(function modoNoturnoVermelho() {
  const style = document.createElement('style');
  style.textContent = `
    * {
      background-color: #1a0000 !important;
      color: #ff6666 !important;
      border-color: #660000 !important;
    }
    a {
      color: #ff9999 !important;
    }
  `;
  document.head.appendChild(style);
  console.log('✓ Modo noturno vermelho ativado');
})();

// ----------------------------------------------------
// 15. GUIA DE LEITURA (LINHA DESTACADA)
// ----------------------------------------------------
// Adiciona uma linha que segue o cursor para facilitar leitura
(function guiaLeitura() {
  const guide = document.createElement('div');
  guide.style.cssText = `
    position: fixed;
    width: 100%;
    height: 3px;
    background: rgba(255, 200, 0, 0.5);
    pointer-events: none;
    z-index: 9999;
    box-shadow: 0 0 10px rgba(255, 200, 0, 0.8);
  `;
  document.body.appendChild(guide);

  document.addEventListener('mousemove', (e) => {
    guide.style.top = e.clientY + 'px';
  });

  console.log('✓ Guia de leitura ativado');
})();

// ====================================================
// INSTRUÇÕES DE USO:
// ====================================================
// 1. Abra o console: Cmd + Option + I (macOS)
// 2. Cole o código desejado
// 3. Pressione Enter
// 4. Para resetar: recarregue a página (Cmd + R)
// ====================================================

console.log('%c🎨 Códigos de Acessibilidade Visual Carregados!', 'font-size: 16px; color: #00ff00; font-weight: bold;');
console.log('Digite o nome da função desejada, ex: modoLeituraConfortavel()');
