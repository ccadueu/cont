# Text-to-Speech para Claude (Console)

Script JavaScript para ler automaticamente em voz alta a última mensagem do Claude via console do navegador.

## 🚀 Como Usar

### Método 1: Execução Direta (Mais Simples)

1. Abra o app do Claude no navegador (claude.ai)
2. Abra o DevTools (Console):
   - **macOS**: `Cmd + Option + J` (Chrome) ou `Cmd + Option + C` (Safari)
   - **Windows/Linux**: `Ctrl + Shift + J`
3. Copie e cole o código de `text-to-speech-claude.js` no console
4. Pressione Enter

O script irá ler automaticamente a última mensagem!

### Método 2: Snippet do DevTools (Reutilizável)

1. Abra DevTools → Aba "Sources" → "Snippets" (lado esquerdo)
2. Clique em "+ New snippet"
3. Cole o código e salve (Ctrl+S / Cmd+S)
4. Clique com botão direito no snippet → "Run"

Você pode executar novamente sempre que quiser!

## 📝 Comandos Disponíveis

Após carregar o script, você pode usar:

```javascript
// Ler a última mensagem
readClaudeMessage()

// Ler com velocidade personalizada (mais rápido)
readClaudeMessage({rate: 1.5})

// Ler com velocidade lenta e volume baixo
readClaudeMessage({rate: 0.8, volume: 0.5})

// Parar a leitura
stopSpeaking()

// Ver vozes disponíveis no seu sistema
listVoices()
```

## ⚙️ Opções de Personalização

```javascript
readClaudeMessage({
  lang: 'pt-BR',      // Idioma (pt-BR, en-US, es-ES, etc.)
  rate: 1.0,          // Velocidade: 0.1 (muito lento) a 10 (muito rápido)
  pitch: 1.0,         // Tom de voz: 0 (grave) a 2 (agudo)
  volume: 1.0         // Volume: 0 (mudo) a 1 (máximo)
})
```

## 🎯 Versão Compacta (One-liner)

Para uso rápido, copie esta versão minificada:

```javascript
(function(){function s(t,o={}){if(!('speechSynthesis' in window))return console.error('TTS não suportado!');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=o.lang||'pt-BR';u.rate=o.rate||1;u.pitch=o.pitch||1;u.volume=o.volume||1;u.onstart=()=>console.log('🔊 Lendo...');u.onend=()=>console.log('✅ Concluído!');speechSynthesis.speak(u)}function g(){const selectors=['[data-test-render-count] > div:last-child','[role="presentation"] div:last-child','.message:last-of-type'];let el=null;for(const sel of selectors){const els=document.querySelectorAll(sel);if(els.length>0){el=els[els.length-1];break}}if(!el)return console.error('❌ Mensagem não encontrada!'),null;return(el.innerText||el.textContent).trim()}const msg=g();if(msg){console.log('📝',msg.substring(0,80)+'...');s(msg)}})()
```

## 🔧 Solução de Problemas

### "Mensagem não encontrada"
- O seletor CSS pode ter mudado. Inspecione o elemento da última mensagem do Claude
- Atualize os seletores na função `getLastClaudeMessage()`

### "Navegador não suporta TTS"
- Use Chrome, Edge ou Safari (versões recentes)
- Firefox também suporta, mas com menos vozes

### Voz em inglês mesmo configurando pt-BR
- Execute `listVoices()` para ver vozes disponíveis
- Instale vozes em português nas configurações do sistema operacional:
  - **macOS**: Preferências do Sistema → Acessibilidade → Conteúdo Falado
  - **Windows**: Configurações → Hora e Idioma → Fala

## 📱 Compatibilidade

- ✅ Chrome/Edge (melhor suporte)
- ✅ Safari (macOS/iOS)
- ✅ Firefox (suporte básico)
- ❌ Navegadores antigos

## 🎓 Exemplo de Uso Avançado

```javascript
// Ler mensagem com voz feminina mais aguda
readClaudeMessage({
  rate: 1.2,
  pitch: 1.3,
  lang: 'pt-BR'
})

// Criar atalho de teclado (console)
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'r') {
    e.preventDefault()
    readClaudeMessage()
  }
})
// Agora pressione Ctrl+R para ler a mensagem
```

## 📄 Licença

Código livre para uso pessoal e educacional.