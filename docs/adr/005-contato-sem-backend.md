# ADR 005 · Contato sem backend

- Estado: Aceito
- Data: 2026-12-09

## Decisão

Contato por:

- WhatsApp +55 79 8132-1949 (`https://wa.me/557981321949`)
- E-mail emylainefelixdev@gmail.com
- GitHub https://github.com/msoueu
- LinkedIn https://www.linkedin.com/in/emylaine-felix-dev/
- Behance https://www.behance.net/emylainsantos (aprovado pela Emy em 2026-12-10)

O formulário (`FormBuilder`, multi-step) monta a mensagem e abre o WhatsApp pelo JavaScript, como no site da Lays. A
CSP usa `form-action 'none'`.

## Consequências

- Nenhum dado de visitante é guardado, então não há banco nem segredo no início.
- Se um dia houver envio por e-mail no servidor, este ADR é substituído.
