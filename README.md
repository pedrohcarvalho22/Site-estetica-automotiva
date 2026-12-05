# Imperial Detail

Site da Imperial Detail, desenvolvido no IFMG Campus Ibirité.

## Rodar o projeto

Com Node.js 24, execute na raiz do repositório.

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite no terminal.

No navegador, a base mostra a marca e os títulos das seções. Cada integrante desenvolve o conteúdo e as funcionalidades da sua área.

## Onde editar

A página é montada em [`HomePage.jsx`](src/features/home/HomePage.jsx). Cada seção tem seu componente em `src/features/`. Os arquivos do cabeçalho e do rodapé ficam em `src/layouts/`.

O tema fica em [`index.css`](src/index.css). Para reaproveitar a paleta e a tipografia, use classes como `bg-imperial-surface`, `text-imperial-gold`, `text-imperial-muted` e `font-display`.

## Divisão do trabalho

### Nathan · Base comum (`feature/base`)

- Configurar Tailwind e Lucide. Centralizar a paleta preta e dourada, Montserrat para títulos e Inter para textos.
- Montar a Home com um arquivo por seção e conteúdo provisório. Definir as âncoras `#inicio`, `#sobre`, `#servicos`, `#localizacao` e `#contato`.
- Deixar os arquivos iniciais de cabeçalho, rodapé e agendamento no lugar. Incluir a marca no cabeçalho e na aba do navegador.

### Nathan · Institucional (`feature/institucional`)

- Criar o Hero com a imagem principal, o slogan e o botão que abre o agendamento.
- Montar a seção Sobre Nós com a história da empresa e seus diferenciais.
- Aplicar a identidade visual, ajustar a apresentação para celular e desktop e implementar as transições da área institucional.

### Anderson · Estrutura (`feature/estrutura`)

- Desenvolver o layout geral, o cabeçalho com menu responsivo e o rodapé com os canais oficiais e os créditos do IFMG Campus Ibirité.
- Criar os componentes usados em várias seções, como botões e títulos, usando o tema da base.
- Organizar o repositório, coordenar a integração dos PRs e configurar a hospedagem na Vercel.

### Pedro Berçam · Catálogo (`feature/servicos`)

- Criar os cards de lavagem tradicional, lavagem detalhada, ducha, descontaminação de vidros e remoção de chuva ácida.
- Incluir descrições, imagens e ícones e ajustar a grade do catálogo aos tamanhos de tela.
- Ligar o botão **Agendar este serviço** de cada card ao formulário com o serviço correspondente pré-selecionado.

### Pedro Henrique · Agendamento (`feature/agendamento`)

- Implementar o modal e o formulário para selecionar um ou mais serviços, a data e o horário desejados.
- Coletar nome, telefone, modelo e placa do veículo. Validar os campos e a escolha de data e horário conforme o expediente.
- Montar a mensagem com os dados do pedido e abrir o WhatsApp da empresa, onde a disponibilidade será confirmada.
- Testar a abertura pelo Hero e pelo catálogo, a validação e a mensagem gerada.

### Robson · Localização e contato (`feature/localizacao-contato`)

- Montar as seções de localização e contato com endereço, mapa, horários e links oficiais de WhatsApp, Instagram e Facebook.
- Coordenar com a empresa a configuração e a verificação do Perfil da Empresa no Google. Atualizar os dados, publicar as fotos e vincular o site quando a URL estiver disponível.
- Preparar o título e a descrição do site para SEO básico.

## Integração

- Depois que a `feature/base` entrar na `master`, cada integrante cria sua branch a partir da `master` atualizada.
- O Hero e o catálogo vão abrir o mesmo modal. Pedro Berçam e Pedro Henrique combinam os identificadores dos serviços para que o formulário receba a seleção feita no catálogo.
- Robson confirma com a empresa o número do WhatsApp e o expediente para uso no contato, no rodapé e no agendamento.
- Avisem o grupo antes de editar arquivos compartilhados como `App.jsx` e `index.css`. Antes de abrir o PR para a `master`, rodem `npm run lint` e `npm run build` e confiram a seção em celular e desktop.
