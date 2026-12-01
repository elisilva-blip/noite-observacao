# Nós e o Céu · Noite de Observação Astronômica

**Aluna:** Nathiele Silva
**Disciplina:** Programação Web I (Projeto Integrador)
**Tema:** Landing page de evento

## Descrição
Site de um evento fictício e gratuito de observação astronômica, em 12 de dezembro de 2026, na Reserva Ambiental de Goiânia. A página inicial traz os astros que serão observados, os palestrantes, informações práticas, perguntas frequentes e um formulário de inscrição com contagem regressiva e contador de vagas. O site tem ainda as páginas `sobre.html` (o projeto) e `contato.html` (formulário de contato).

## Tecnologias, bibliotecas e plug-ins

| Tecnologia | Uso no projeto |
| --- | --- |
| HTML5 semântico | `header`, `nav`, `main`, `section`, `article`, `figure`, `footer` |
| CSS3 próprio (`css/style.css`) | Flexbox, Grid, variáveis CSS, media queries (mobile, tablet 768px, desktop 1024px), céu estrelado e planetas feitos só com CSS |
| JavaScript (`js/script.js`) | Interatividade (lista abaixo) |
| jQuery 3.7.1 (`js/efeitos.js`) | Rolagem suave no menu e fade-in das seções |
| Bootstrap 5.3.3 | Grid, navbar responsiva, botões, formulários, accordion (FAQ), barra de progresso e modal |
| GLightbox 3.3.0 (plug-in) | Lightbox com galeria nas imagens dos astros |
| Google Fonts | Playfair Display e Jost |

### Funcionalidades em JavaScript
1. **Contagem regressiva** até o início do evento (12/12/2026, 19h).
2. **Menu ativo ao rolar:** o link da seção visível é destacado.
3. **Validação dos formulários** (inscrição e contato): nome completo, e-mail, telefone com DDD, nº de participantes (1 a 10) e mensagem, com mensagens de erro na tela.
4. **Contador de vagas:** cada inscrição diminui as 80 vagas e atualiza a barra de progresso; o valor fica salvo no navegador (`localStorage`) e o formulário é bloqueado quando as vagas esgotam.
5. **Máscara automática no telefone**, no formato `(62) 99999-9999`, feita em JavaScript puro.
6. **Modal de confirmação** (Bootstrap) após uma inscrição válida.

### Funcionalidades com jQuery
- Rolagem suave até a seção escolhida (e fechamento do menu no celular).
- Fade-in das seções ao entrarem na tela.

## Como executar
1. Baixe e extraia o `.zip` (ou clone o repositório).
2. Abra o arquivo `index.html` diretamente no navegador (duplo clique). Não precisa de servidor.
3. É necessário ter **internet**, pois Bootstrap, jQuery, GLightbox e as fontes são carregados por CDN.

Opcional, com servidor local: dentro da pasta do projeto, rode `python -m http.server 8000` e acesse `http://localhost:8000`.

## Testes
Testado e funcionando nos navegadores **Google Chrome, Microsoft Edge e Opera**, em desktop, tablet e celular (modo responsivo do navegador).

## Principais telas

**Início em versão mobile (responsivo):** menu "hambúrguer" do Bootstrap, título centralizado e botões empilhados.
![Página inicial em tela de celular](img/prints/00-inicio-mobile.png)

**Astros com lightbox (GLightbox):** ao clicar em um astro, a imagem abre ampliada, com navegação entre as fotos.
![Lightbox com a imagem de Saturno](img/prints/01-lightbox.png)

**Dúvidas frequentes (accordion do Bootstrap):** cada pergunta abre e fecha ao clicar.
![Seção de dúvidas frequentes](img/prints/02-duvidas.png)

**Inscrição confirmada (modal do Bootstrap):** após enviar o formulário corretamente, o modal confirma a reserva, a barra de vagas diminui e a contagem regressiva continua rodando.
![Modal de confirmação da inscrição](img/prints/03-modal-confirmacao.png)

**Validação do formulário:** campos com erro ficam destacados, com mensagem explicativa, e os corretos ficam verdes.
![Formulário com erros de validação](img/prints/04-validacao.png)

**Páginas do site:**
- `index.html`: início com céu estrelado e botões de ação; seções Sobre, Palestrantes, Astros, Informações, Dúvidas e Inscrição.
- `pages/sobre.html`: explica a ideia do evento.
- `pages/contato.html`: formulário de contato com validação.

## Estrutura
```
noite-observacao/
├── index.html
├── pages/
│   ├── sobre.html
│   └── contato.html
├── css/
│   └── style.css
├── js/
│   ├── script.js
│   └── efeitos.js
├── img/
│   └── grande/   (versões ampliadas para o lightbox)
└── README.md
```

## Créditos das imagens
Imagens dos astros (Saturno, Júpiter, Marte, Nebulosa do Anel Sul, Via Láctea e constelações): NASA, com ESA, CSA e STScI nas imagens dos telescópios Webb e Hubble. Fotos dos palestrantes: acervo pessoal.
