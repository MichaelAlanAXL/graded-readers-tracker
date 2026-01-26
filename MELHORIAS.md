# Melhorias sugeridas para a extensão (TODO)

A seguir estão as 16 tarefas sugeridas para aprimorar sua extensão. Cada item traz uma explicação curta do que fazer e por que vale a pena.

1. **Adicionar página de opções**
	- O que faz: Criar `options.html` e `options.js` para que o usuário possa ajustar preferências (tema, sincronização, notificações, comportamento padrão).
	- Por que: Permite personalização sem editar código; melhora a experiência do usuário.

2. **Melhorar UI/UX do popup**
	- O que faz: Refatorar o popup para ser responsivo, adicionar modos claro/escuro, microinterações (transições, animações sutis) e estrutura de navegação clara.
	- Por que: Melhora usabilidade e aparência, reduz fricção em telas pequenas.

3. **Internacionalização (i18n)**
	- O que faz: Adicionar pasta `_locales` (pt-BR, en, etc.) com arquivos `messages.json` e usar `chrome.i18n` para strings traduzíveis.
	- Por que: Aumenta o alcance da extensão e facilita contribuições multilíngues.

4. **Persistência e backup**
	- O que faz: Implementar exportação/importação de dados (JSON) e uma rotina simples de backup local (e.g., salvar cópia no `downloads`).
	- Por que: Previne perda de dados e facilita migração entre aparelhos.

5. **Sincronização em nuvem opcional**
	- O que faz: Implementar integração opcional com um backend (API REST) para sincronizar dados entre dispositivos; autenticação via OAuth2 ou tokens seguros.
	- Por que: Usuários com vários dispositivos podem manter o histórico sincronizado; manter opcional para respeitar privacidade.

6. **Badges e notificações**
	- O que faz: Mostrar badge na ação do navegador com contadores (tarefas pendentes, novos itens) e enviar notificações configuráveis via API `notifications`.
	- Por que: Aumenta visibilidade e engajamento sem precisar abrir o popup.

7. **Atalhos de teclado**
	- O que faz: Declarar comandos no `manifest.json` para atalhos que executem ações comuns (abrir popup, marcar como lido, adicionar item).
	- Por que: Melhora produtividade para usuários avançados.

8. **Testes automatizados**
	- O que faz: Adicionar testes unitários com Jest (ou similar) para lógica e Playwright para testes E2E que validem interações com páginas reais.
	- Por que: Evita regressões e torna refatorações seguras.

9. **CI/CD, lint e formatação**
	- O que faz: Configurar GitHub Actions para rodar testes e builds; adicionar ESLint, Prettier e hooks com Husky para pré-commit.
	- Por que: Mantém qualidade do código e automatiza validações antes de PRs/merge.

10. **Otimização de performance**
	- O que faz: Auditar `content.js` para reduzir impacto (evitar observers caros, debouncing), lazy-load de recursos, e usar bundler (Rollup/webpack) para minificar.
	- Por que: Minimiza impacto na experiência do usuário nas páginas onde o content script roda.

11. **Revisão de permissões e segurança**
	- O que faz: Reduzir permissões ao mínimo necessário no `manifest.json`, adicionar Content Security Policy (CSP), usar `declarativeNetRequest` em vez de permissões amplas quando possível.
	- Por que: Aumenta confiança dos usuários e reduz chances de rejeição em extensões stores.

12. **Acessibilidade (a11y)**
	- O que faz: Garantir suporte a navegação por teclado, roles e atributos ARIA, foco visível, e contraste de cores adequado; testar com leitores de tela básicos.
	- Por que: Torna a extensão utilizável por mais pessoas e melhora qualidade UX.

13. **Privacidade e analytics opcionais**
	- O que faz: Implementar telemetria opt-in (apenas com consentimento), documentar claramente quais dados são coletados e incluir política de privacidade.
	- Por que: Transparência e conformidade legal, além de proteger a confiança dos usuários.

14. **Atualizar para Manifest V3**
	- O que faz: Verificar se a extensão usa Manifest V3; caso ainda esteja em MV2, migrar background scripts para service worker e adaptar APIs e permissões.
	- Por que: MV3 é o padrão exigido por navegadores/lojas e traz melhorias de segurança e performance.

15. **Documentação e README**
	- O que faz: Melhorar o `README.md` com screenshots, instruções de uso, guia de desenvolvimento (como rodar, testar) e changelog para releases.
	- Por que: Facilita contribuições e suporte a novos usuários/devs.

16. **Empacotamento e publicação**
	- O que faz: Criar scripts de build (npm scripts), otimizar ícones e recursos, aplicar versionamento semântico e preparar notas de release para cada versão.
	- Por que: Torna o processo de release previsível e profissional.

---

Se quiser, eu posso:
- Transformar esses itens em `issues` no GitHub;
- Implementar uma das tarefas (por exemplo, criar a `options` page) agora;
- Gerar um checklist menor com prioridades (p.ex. 4 primeiros itens).

Diga qual opção prefere e eu começo.
