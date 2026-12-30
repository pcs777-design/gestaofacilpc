# Gestaofacilpc

Crie um aplicativo web chamado Gestão Fácil, totalmente em português brasileiro.

O objetivo é ajudar pequenos comerciantes a administrar seus negócios pelo celular.

Crie um design moderno, profissional, simples e intuitivo, otimizado para iPhone. Use azul escuro, branco e detalhes em azul claro.

O aplicativo deve ter:
1. Dashboard com resumo de vendas do dia, faturamento mensal, despesas e lucro.
2. Tela de vendas com cadastro de produtos, quantidades, preços e formas de pagamento.
3. Tela de estoque com cadastro de produtos, preço de compra, preço de venda e quantidade.
4. Tela de clientes com nome, telefone e histórico de compras.
5. Tela de relatórios com gráficos de vendas, despesas e resultados mensais.

Crie uma navegação inferior com ícones: Início, Vendas, Estoque, Clientes e Relatórios.

Utilize dados fictícios para demonstrar o funcionamento das telas. Todos os botões principais devem funcionar nesta primeira demonstração.

Não implemente pagamentos, assinaturas ou integrações externas nesta etapa.

Quero uma experiência visual de um produto SaaS profissional, com excelente usabilidade em telas pequenas.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/618adeac-3be5-45cb-af15-351ae1654a1f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Conexão com o Supabase — primeira etapa

O cliente oficial está disponível por `getSupabaseClient`, exportado de
`src/lib/supabase/index.ts`. Ele é inicializado somente quando chamado no navegador
e reutilizado nas chamadas seguintes. Ainda não é utilizado pelas cinco telas:
os dados de demonstração e o visual permanecem inalterados.

Para configurar localmente, copie `.env.example` para `.env.local` e preencha:

```dotenv
VITE_SUPABASE_URL=<URL do projeto Supabase existente>
VITE_SUPABASE_ANON_KEY=<chave pública anon do mesmo projeto>
```

`.env.local` é ignorado pelo Git e serve apenas para desenvolvimento local.
No Lovable, use a visualização **Code** para criar ou editar `.env` na raiz,
preenchendo os mesmos nomes com a URL e a chave pública anon do projeto existente.
O arquivo `.env` deve acompanhar o código e não ser ignorado pelo Git para estar
disponível na compilação da publicação. O projeto já injeta as variáveis `VITE_*`
automaticamente; não é necessário alterar `vite.config.ts`.

Essas variáveis são públicas e incluídas no código entregue ao navegador: nunca
coloque uma chave `service_role`, uma chave `sb_secret_*` ou a senha do banco nelas.
**Project Settings → Secrets** não é o mecanismo para fornecer valores `VITE_*`
à compilação do navegador. Reinicie o servidor local após configurar as variáveis;
no Lovable, salve o `.env` e publique novamente para atualizar o aplicativo publicado.

Sem as duas variáveis, chamar `getSupabaseClient()` retorna um erro explicativo;
importar o módulo não interrompe as telas atuais. Nesta etapa não há consultas,
gravações, autenticação, mudanças de tabelas, funções SQL, políticas ou permissões.
