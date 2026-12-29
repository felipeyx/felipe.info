# felipe.info

Portfólio de Felipe Campos em português e página de links para a bio do Instagram.

- `index.html` reúne perfil, experiência, formação, projetos e contato.
- `bio/index.html` reúne os cursos recomendados, links comerciais, redes sociais e compartilhamento.
- `assets/` contém a arte, os ícones, a fonte e o currículo público em PDF.

## Executar

A partir da raiz, rode `python3 -m http.server 8000` e abra [o portfólio](http://localhost:8000/) ou [a bio](http://localhost:8000/bio/). O site funciona em hospedagem estática, inclusive em subdiretórios. Não há dependências de build, chaves ou banco de dados.

## Atualizar

Edite os links e descrições dos cursos no HTML da bio. Ao trocar um link, preserve os parâmetros da Hotmart e a identificação dos links de afiliado. Substitua `assets/Felipe-Campos.pdf` para atualizar a versão pública do currículo.

Para publicar, sirva a raiz da branch `main` em uma hospedagem estática com HTTPS. O domínio deve ser conectado pelo provedor. O repositório não altera o DNS.

## Créditos

Fontes [Caveat](https://github.com/googlefonts/caveat) (licença em `assets/Caveat-OFL.txt`) e [Inter](https://rsms.me/inter/) em subconjunto latino, sob a licença SIL OFL em `assets/OFL.txt`. Ícones de tecnologias e redes sociais do [Devicon](https://devicon.dev/), licença MIT em `assets/devicon-license.txt`. As marcas pertencem aos respectivos proprietários.

## Portfólio interativo

O atalho Ctrl+K ou o botão Abrir terminal permite navegar pelas seções. Os comandos aceitam palavras sem acentos. As animações respeitam a configuração de movimento reduzido do aparelho.

Cada projeto em projetos/ tem uma página estática e consulta a API pública do GitHub apenas para a data da última atualização. O conteúdo pode ser lido mesmo se essa consulta falhar. Ao trocar o domínio, ajuste os endereços canônicos, metadados, robots.txt e sitemap.xml.
