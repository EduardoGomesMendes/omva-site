# omva — site institucional

Página inicial da **Omva**, em `omva.com.br`.

A página apresenta primeiro a **empresa** (Omva: quem somos, o que acreditamos, produtos) e só depois o
**produto** (omvazap: telas, recursos, planos, dúvidas). Os rótulos das seções do produto começam com
"omvazap ·" para ficar claro de quem se fala. O segundo produto, o **omvalic**, aparece ao lado do
omvazap na lista de produtos do topo e no menu "Produtos", e tem página própria em `omvalic/`.

HTML e CSS puros, sem framework, sem build, sem dependência. O único JavaScript é um script curto no
fim do `index.html` que liga as setas e os pontos do carrossel de telas (sem ele, a faixa continua
rolando de lado com o dedo ou o mouse). São poucos arquivos:
abrir o `index.html` no navegador já mostra o site exatamente como ele fica no ar.

```
index.html                      A Omva (a empresa: missão, visão, valores e a porta para os produtos)
omvazap/index.html              página do omvazap (recursos, planos, segurança)
treinamentos/index.html          vídeos de treinamento de cada produto (links do YouTube; sem embed, para manter o site sem cookies)
duvidas/index.html              dúvidas dos produtos (omvazap, omvalic e omvaadv)
vagas/index.html                página desativada: só redireciona para /omvazap/ (links antigos do Instagram)
omvalic/index.html              página do segundo produto (licitações + resumo de edital por IA)
omvaadv/index.html              página do omvaadv (advocacia), em acesso antecipado, sem preço
favicon.svg                     ícone da marca
assets/css/omva.css             tokens da marca + estilos
assets/img/omva-logotipo.svg    lockup (ícone + wordmark)
assets/img/omva-icone.svg       ícone isolado
```

## Dados estruturados (SEO)

O `<head>` do `omvazap/index.html` tem o JSON-LD `SoftwareApplication` (com os três preços) e o do `duvidas/index.html` tem o `FAQPage`.
Eles **espelham** o que está visível na página — as perguntas do FAQ e os valores dos planos. Ao mudar
um preço ou uma pergunta, mude o bloco correspondente também; o Google ignora dado estruturado que
diverge do texto da página.

Os preços e os limites de usuários vêm do sistema (`src/crm/planos.js` do omvazap): mude lá primeiro.

## Identidade visual

Os tokens em `:root` vêm do **design system da Omva** e devem ser alterados lá primeiro,
nunca só aqui — senão o site e o produto passam a divergir.

| | |
|---|---|
| Cor de marca | `#0d9488` (teal) |
| Títulos | Poppins 600 |
| Texto | Inter |
| Espaçamento | 4 · 8 · 16 · 24 · 32px |
| Raios | 8 · 16 · 24px · pill |

**Cuidado com a cor de marca em texto.** `#0d9488` tem 3,74:1 sobre branco — reprova
em acessibilidade para texto pequeno. Por isso botões e textos pequenos coloridos usam
`--brand-hover` (`#0f766e`, 5,47:1). O `--brand` fica para preenchimentos e textos
grandes (24px+).

## Página do omvalic

Estado do produto: **no ar, com teste grátis de 7 dias**. Todo botão de ação leva ao cadastro do sistema
(`https://omvalic.omva.com.br/cadastro/`). A seção **Planos** traz os preços (R$ 97, R$ 197 e R$ 397 por mês; anual = 10 meses) e o
JSON-LD do omvalic tem os três `offers` com os mesmos valores. Os preços e os limites vêm do sistema (`src/conta/planos.js` do omvalic):
mude lá primeiro e depois aqui, no card, na pergunta "Quanto vai custar?" e no JSON-LD.

A página separa **"Funciona hoje"** de **"Planejado"** (selos `selo-estado`). Ao entregar uma função planejada,
troque o selo e mova o card para a seção "o que já funciona". Em 2026-10-10 foram movidos para "funciona hoje": alertas no WhatsApp,
funil, checklist de documentos, conversas no WhatsApp, equipe com acesso próprio, leitura de ZIP/Word/planilha e a marca da empresa.
Nada segue como planejado: "mais portais" virou o filtro por portal de origem (2026-10-13) e o pagamento online no Asaas entrou no ar (2026-10-21). A seção "O que ainda vamos construir" foi removida; volte com ela (selo `selo-estado--planejado`) quando houver um item planejado de novo.

## Cache do CSS

A hospedagem manda o navegador guardar o CSS por 7 dias (`Cache-Control: max-age=604800`). Por isso o link do CSS
nas páginas leva um número de versão (`omva.css?v=...`). **Toda vez que mudar o `omva.css`, troque esse número**
em todas as páginas (`index.html`, `omvazap/`, `omvalic/`e `duvidas/`); senão quem já visitou o site recebe o HTML novo com o CSS antigo, e
as partes novas aparecem sem estilo.

## Publicar

O site é estático, então roda em qualquer hospedagem — inclusive a compartilhada.
Basta copiar os arquivos para a pasta pública do domínio (`public_html`),
mantendo a estrutura de pastas.

## Relação com o omvazap

O **omvazap** é o produto, e vive em outro repositório e outro servidor
(`omvazap.omva.com.br`). Este site só aponta para ele; não compartilham código.

## Página do omvaadv

Estado do produto: **teste grátis de 14 dias, com preço público desde 2026-12-13** (Solo R$ 79 e Escritório R$ 189; extras R$ 29 por usuário e R$ 39 por OAB; anual com 2 meses grátis). Todo botão de ação leva ao cadastro
(`https://omvaadv.omva.com.br/cadastro/`); o WhatsApp usa a origem `#SITEADV`. A seção `#planos`, os `offers` do JSON-LD e a pergunta de preço do FAQ têm de andar juntos: mudou um, mude os três. O pagamento é online pelo Asaas (Pix, boleto ou cartão), na tela Assinatura do próprio omvaadv, desde 2026-12-13. As telas em `assets/img/omvaadv-*.webp`
são de um escritório fictício. O FAQ do omvaadv (`duvidas/#omvaadv`) não entra no JSON-LD, como o do omvalic.
O texto promete só o que o sistema faz: a data fatal é sempre confirmada pelo advogado. Os textos jurídicos
(`privacidade/` e `termos/`) citam o omvaadv desde 2026-12-13 (Anthropic, Escavador, DJEN/DataJud, sigilo, prazo confirmado pelo advogado), mas **ainda precisam de revisão por advogado**.
