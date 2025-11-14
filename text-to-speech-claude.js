// Script para ler em voz alta a última mensagem do Claude via console
// Para usar: copie e cole este código no console do navegador (DevTools)

(function() {
  // Função para ler texto em voz alta
  function speakText(text, options = {}) {
    if (!('speechSynthesis' in window)) {
      console.error('Seu navegador não suporta Text-to-Speech!');
      return;
    }

    // Cancela qualquer fala em andamento
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Configurações da voz
    utterance.lang = options.lang || 'pt-BR'; // Português do Brasil
    utterance.rate = options.rate || 1.0; // Velocidade (0.1 a 10)
    utterance.pitch = options.pitch || 1.0; // Tom (0 a 2)
    utterance.volume = options.volume || 1.0; // Volume (0 a 1)

    // Eventos
    utterance.onstart = () => console.log('🔊 Iniciando leitura...');
    utterance.onend = () => console.log('✅ Leitura concluída!');
    utterance.onerror = (e) => console.error('❌ Erro ao ler:', e);

    speechSynthesis.speak(utterance);
  }

  // Função para encontrar a última mensagem do Claude
  function getLastClaudeMessage() {
    // Seletores comuns para mensagens do assistente em interfaces de chat
    const selectors = [
      // Claude.ai web app
      '[data-test-render-count] > div:last-child p',
      '.font-claude-message:last-of-type',

      // Seletores genéricos
      '[role="presentation"] div:last-child p',
      '.message.assistant:last-of-type',
      '.assistant-message:last-of-type',
      '[data-role="assistant"]:last-of-type',

      // Fallback: última mensagem na conversa
      '.message:last-of-type p',
      '[class*="message"]:last-of-type',
    ];

    let messageElement = null;

    for (const selector of selectors) {
      try {
        const elements = document.querySelectorAll(selector);
        if (elements.length > 0) {
          messageElement = elements[elements.length - 1];
          break;
        }
      } catch (e) {
        continue;
      }
    }

    if (!messageElement) {
      console.error('❌ Não foi possível encontrar a última mensagem do Claude.');
      console.log('💡 Dica: Inspecione o elemento da mensagem e atualize os seletores.');
      return null;
    }

    // Pega todo o texto da mensagem, incluindo elementos filhos
    const parentMessage = messageElement.closest('[class*="message"]') || messageElement;
    const text = parentMessage.innerText || parentMessage.textContent;

    return text.trim();
  }

  // Função principal
  function readLastClaudeMessage(options = {}) {
    const message = getLastClaudeMessage();

    if (!message) {
      return;
    }

    console.log('📝 Mensagem encontrada:');
    console.log(message.substring(0, 100) + (message.length > 100 ? '...' : ''));
    console.log('');

    speakText(message, options);
  }

  // Expõe funções globalmente para fácil acesso no console
  window.readClaudeMessage = readLastClaudeMessage;
  window.stopSpeaking = () => {
    speechSynthesis.cancel();
    console.log('🔇 Leitura interrompida!');
  };

  // Lista vozes disponíveis
  window.listVoices = () => {
    const voices = speechSynthesis.getVoices();
    console.log('🎤 Vozes disponíveis:');
    voices.forEach((voice, index) => {
      console.log(`${index}: ${voice.name} (${voice.lang})`);
    });
  };

  // Executa automaticamente ao carregar o script
  console.log('✅ Script carregado com sucesso!');
  console.log('');
  console.log('📖 Comandos disponíveis:');
  console.log('  readClaudeMessage() - Lê a última mensagem');
  console.log('  readClaudeMessage({rate: 1.2, lang: "pt-BR"}) - Com opções personalizadas');
  console.log('  stopSpeaking() - Para a leitura');
  console.log('  listVoices() - Lista vozes disponíveis');
  console.log('');
  console.log('🚀 Lendo última mensagem automaticamente...');
  console.log('');

  // Aguarda um pouco para garantir que as vozes foram carregadas
  setTimeout(() => {
    readLastClaudeMessage();
  }, 100);
})();
