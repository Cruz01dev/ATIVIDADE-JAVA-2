# Várzea Viva: futebol amador da região

Site comunitário sobre o campeonato de várzea, feito com HTML, CSS e JavaScript puros (sem bibliotecas), integrando as Atividades 1, 2 e 3.

**Site publicado:** https://SEU-USUARIO.github.io/varzea-viva/

## Páginas
| Página | Arquivo | Conteúdo |
|---|---|---|
| Início | `index.html` | Apresentação do futebol amador e do campeonato (Atividade 1, SEO) |
| Calendário | `calendario.html` | Tabela de jogos com busca e JSON-LD `SportsEvent` (Atividade 2) |
| Times | `times.html` | Cards gerados de `data/times.json`, filtros e detalhe em `<dialog>` |
| Inscrição | `inscricao.html` | Formulário com validação e mensagens na tela |

A página do calendário deixou de ser `calendario-de-jogos/index.html` e virou `calendario.html`: só a página principal se chama `index.html`. Todos os links são relativos, para funcionar no endereço de projeto do GitHub Pages (`/varzea-viva/`).

## Requisitos atendidos
| Requisito | Onde |
|---|---|
| ≥ 3 páginas, menu igual em todas com `aria-current="page"` | 4 páginas HTML, mesmo `<header>` |
| Menu responsivo com botão, `aria-expanded` e `hidden` | `.menu-btn` e `#menu` em `js/script.js`; fecha com Esc |
| Tema claro/escuro com variáveis CSS e `data-tema`, salvo no `localStorage` | `css/style.css` (`:root[data-tema=escuro]`), `js/tema.js`, `js/script.js` |
| Cards gerados do JSON com `data-*` | `data/times.json` → `data-id` e `data-categoria` em cada card |
| Filtros por botões com `dataset` e classe ativa | `.filtro-btn[data-filtro]` + `classList` `ativo` + `aria-pressed` |
| Detalhe em `<dialog>` trocando `src`/`alt` com `setAttribute` | `abrirDetalhe()` em `js/script.js` |
| Formulário com `required`, `pattern`, `min`/`minlength`, `aria-invalid` e mensagens | `inscricao.html` + Constraint Validation API |
| HTML, CSS e JS separados | Nenhum `onclick`, `style=""` ou script inline (exceto o JSON-LD, que é dado) |
| Lighthouse ≥ 90 nas 4 categorias | Ver prints abaixo |

## Funcionalidade extra
**Busca de time em tempo real no calendário**: ao digitar, a tabela mostra só os jogos daquele time e uma mensagem (`role="status"`) informa quantos jogos foram encontrados. Também: o tema respeita a preferência do sistema na primeira visita e é aplicado antes da página aparecer (sem “piscar”).

## Prints
Salve as imagens na pasta `prints/` e elas aparecem aqui.

![Página inicial no celular](prints/inicio-celular.png)
![Menu aberto no celular](prints/menu-aberto.png)
![Modo escuro](prints/modo-escuro.png)
![Filtro e dialog de detalhe](prints/times-dialog.png)
![Erros do formulário](prints/formulario-erros.png)
![Lighthouse](prints/lighthouse.png)

| Página | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Início | | | | |
| Calendário | | | | |
| Times | | | | |
| Inscrição | | | | |

## Como publicar no GitHub Pages
1. Crie um repositório público chamado `varzea-viva` e envie todos os arquivos (com `index.html` na raiz).
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Troque `SEU-USUARIO` pelo seu usuário do GitHub em todos os arquivos (busca e substituição): canonical, Open Graph, JSON-LD, `sitemap.xml` e `robots.txt`.
4. Rode o Lighthouse (DevTools → Lighthouse → Mobile) no endereço publicado.

Para testar no computador, use um servidor local (ex.: extensão Live Server do VS Code), porque o `fetch` do JSON não funciona abrindo o arquivo direto (`file://`).
