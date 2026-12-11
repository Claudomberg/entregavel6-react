# Buscador de Pokémon

Projeto desenvolvido em React com o objetivo de aprender a consumir APIs públicas e tratar os diferentes estados de uma requisição.

## Tecnologias utilizadas

- React
- Vite
- JavaScript
- Tailwind CSS
- PokeAPI

## Funcionalidades

- Busca de Pokémon por nome ou ID.
- Exibição de imagem, altura, peso e tipo.
- Mensagem durante o carregamento.
- Tratamento de erros de conexão.
- Tratamento de Pokémon não encontrado.
- Botão para limpar a busca.

## Reflexão

### Por que o useEffect é o local ideal para chamadas de API?

O useEffect permite realizar chamadas de API após a renderização do componente, sendo útil quando precisamos carregar dados automaticamente ao abrir uma página ou quando uma dependência é alterada.

Quando a busca depende de uma ação do usuário, como clicar em um botão, a requisição pode ser realizada diretamente na função responsável pelo evento.

### Como o try/catch e o response.ok nos ajudam a lidar com erros?

O try/catch permite capturar erros que acontecem durante uma requisição, como falhas de conexão.

O response.ok verifica se a resposta HTTP foi bem-sucedida, pois o fetch não gera automaticamente uma exceção para erros como 404 e 500.

Utilizando esses recursos, conseguimos tratar os erros e apresentar mensagens ao usuário sem interromper o funcionamento da aplicação.

## Como executar

Execute `npm install` para instalar as dependências e `npm run dev` para iniciar a aplicação.

## API utilizada

https://pokeapi.co/

## Autor

Claudomberg Oliveira