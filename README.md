# Niterói em Cores

Um atlas cromático de Niterói. Explore cinco lugares da cidade por suas fotografias e leve as cores do concreto, da serra e do litoral para um projeto seu.

[Explorar o site](https://paulovenoy.github.io/niteroi-em-cores/)

![Página inicial com a fotografia do MAC e o acervo de paletas](assets/preview.jpg)

## Como explorar

- Navegue pelo acervo, busque um lugar, filtre por tipo ou abra uma ficha pelos marcadores do mapa.
- Toque numa amostra para copiar o hexadecimal ou baixe as cinco variáveis CSS.
- Copie a paleta inteira, exporte um cartão PNG ou compartilhe o link direto da ficha.
- Guarde os favoritos neste navegador, sem precisar de conta.

## Implementação

HTML, CSS e JavaScript servidos diretamente pelo GitHub Pages. O mapa usa Leaflet 1.9.4 e a cartografia do OpenStreetMap. As fotografias WebP, as cores e a biblioteca do mapa acompanham o site. Os blocos de cartografia são carregados pela rede.

As paletas foram obtidas reduzindo a fotografia, quantizando a imagem em 24 tons e selecionando cinco tons frequentes com distância entre si no espaço RGB. Os valores finais ficam em `colors.js`.

Para rodar localmente, execute `python -m http.server 8000` na raiz e abra `http://localhost:8000`.

## Fotografias e créditos

As fotografias foram redimensionadas e convertidas para WebP. Cada versão mantém a licença indicada. A prévia da interface inclui recortes dessas fotografias.

| Lugar | Fotografia original | Licença |
| --- | --- | --- |
| MAC | [Michael McKinley](https://commons.wikimedia.org/wiki/File:MAC_Niteroi_RJ_01.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Parque da Cidade | [Mareas84](https://commons.wikimedia.org/wiki/File:Parque_da_Cidade_de_Niter%C3%B3i.jpg) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Itacoatiara | [Marinelson Almeida Silva](https://commons.wikimedia.org/wiki/File:Praia_de_Itacoatiara_-_Niter%C3%B3i_-_RJ_(14134675117).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Fortaleza de Santa Cruz | [Marcilio.carmo](https://commons.wikimedia.org/wiki/File:Fortaleza_de_Santa_Cruz,_Niter%C3%B3i.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Icaraí | [Marinelson Almeida Silva](https://commons.wikimedia.org/wiki/File:Praia_de_Icara%C3%AD_-_Niter%C3%B3i_RJ_(9231021189).jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |

[Licença do Leaflet](assets/LICENSE) · [Créditos cartográficos do OpenStreetMap](https://www.openstreetmap.org/copyright)

