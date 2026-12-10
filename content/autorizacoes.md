# Autorizações dos cases

Nenhum case aparece no portfólio sem a autorização da cliente (Gate G1). Quem pede é a Emy. Ao receber, preencha a
linha e troque `"autorizado": false` para `true` na ficha em `content/projects/<slug>.json`.

| Case | Cliente | Status | Data | Como foi dada |
| --- | --- | --- | --- | --- |
| heloisa-maximo | Heloisa Maximo | pendente | | |
| bruna-confeitaria | Bruna (Bruna Confeitaria) | pendente | | |
| lays-art | Lays (@laysart.ttt) | pendente | | |

## Textos para a Emy revisar

Escritos só com fatos dos PRODUCT.md, do LEIA-ME e do currículo. Corrija o que não estiver certo direto na ficha
(`desafios` e `resultado` em `content/projects/<slug>.json`).

### bruna-confeitaria

**Desafios técnicos**

- Fechar o pedido no celular sem o cliente criar conta e sem refazer nada em outro lugar.
- Entrega só em bairros autorizados de Estância, com frete por bairro.
- Animação na rolagem sem travar o celular: a rolagem suave (Lenis) saiu em 12/11/2026 por desempenho, e o GSAP passou a usar a rolagem nativa.

**Resultado**

- Site no ar em confeitariadabruna.workers.dev, com cardápio, sacola e pedido pronto no WhatsApp da loja.
- Checkout próprio com Pix e cartão pela InfinitePay, acompanhamento por link e comprovante em PDF.
- App Android para a dona aceitar pedidos e acompanhar a produção, com notificação push a cada pedido.

### heloisa-maximo

**Desafios técnicos**

- Publicidade limitada pelo Código de Ética da OAB e pelo Provimento nº 205/2021: sem promessa de resultado e sem captação de clientela.
- Uma estátua 3D que não pode pesar o site para quem chega com pressa, no celular.
- Quem está numa urgência criminal precisa achar o contato em segundos, em qualquer tela.

**Resultado**

- Site no ar em advheloisamaximo.vercel.app.
- Estátua carregada sob demanda, com a câmera guiada pela rolagem.
- Meta WCAG 2.2 AA com contraste de 7:1 no texto, e painel para a advogada editar os textos sem mexer no código.

### lays-art

**Desafios técnicos**

- Implementar o layout enviado pela própria cliente.
- Reaproveitar o esqueleto da confeitaria sem alterar o site original.
- Receber orçamento sem o WhatsApp da cliente: o pedido vai pelo direct do Instagram.

**Resultado**

- Site de uma página no ar, com a abertura animada escondida do leitor de tela.
- Cabeçalhos de segurança configurados: CSP, HSTS, X-Frame-Options, Referrer-Policy e Permissions-Policy.

### bruna-confeitaria · fluxo (diagrama)

1. Cardápio: o cliente vê os produtos com fotos e preços reais.
2. Sacola: monta o pedido no celular, sem criar conta.
3. Finalizar: envia a mensagem pronta no WhatsApp da loja ou paga com Pix ou cartão pela InfinitePay.
4. Painel e app: a loja recebe no painel /admin e no app Android, com notificação push.
5. Acompanhar: o cliente acompanha pelo link do pedido e recebe o comprovante em PDF.
