<div align="center">

# Niterói em Cores

Cinco lugares de Niterói, cinco tons por fotografia.

[**Passear pelo mapa ↗**](https://paulovenoy.github.io/niteroi-em-cores/) · [Ver as cores](colors.js)

<img src="preview/desktop.png" alt="O MAC e as paletas do atlas" width="850" />

</div>

## O azul do MAC

Na foto do Museu de Arte Contemporânea, dois azuis dividem espaço com três tons quase neutros. Para testar essa combinação em uma página, comece com as cinco amostras do [acervo](colors.js).

```css
:root {
  --mac-sombra: #020201;
  --mac-pedra: #797773;
  --mac-azul: #4F96DD;
  --mac-concreto: #999793;
  --mac-ceu: #75B2E9;
}
```

Abra uma ficha para copiar um tom, baixar o CSS ou salvar a composição em PNG. O link da ficha leva outra pessoa à mesma foto. Os favoritos ficam no seu navegador.

## Dentro do atlas

<img src="preview/paleta.png" alt="Ficha do MAC com fotografia, cinco cores e opções de exportação e compartilhamento" width="100%" />

| Lugar | Referência visual |
| --- | --- |
| Museu de Arte Contemporânea | Arquitetura, concreto e céu |
| Parque da Cidade | Mirante, vegetação e paisagem |
| Praia de Itacoatiara | Litoral, areia e relevo |
| Fortaleza de Santa Cruz | Patrimônio arquitetônico e baía |
| Praia de Icaraí | Orla e paisagem urbana |

## Como explorar

1. Abra o atlas e navegue pelo **Acervo**.
2. Busque um lugar ou selecione uma categoria.
3. Abra uma fotografia para conhecer sua paleta.
4. Toque em uma cor para copiar o hexadecimal.
5. Use **Copiar paleta**, **CSS** ou **PNG** conforme o formato desejado.
6. Salve seus favoritos ou copie o link da ficha para compartilhar.

A opção **Mapa** permite abrir as mesmas fichas pela localização. As paletas salvas ficam no armazenamento local do navegador.

## Como as paletas foram construídas

As fotografias foram reduzidas e quantizadas em 24 tons. A seleção final utiliza cinco tons frequentes com distância entre si no espaço RGB. Os valores resultantes ficam em **colors.js**, prontos para uso pela interface e pelas exportações.

Para alterar uma paleta, edite as cores associadas ao identificador do lugar nesse arquivo. Os metadados, as coordenadas e os créditos ficam em **app.js**.

## Tecnologia

O projeto utiliza **HTML, CSS e JavaScript**, com publicação direta no GitHub Pages. O **Leaflet 1.9.4** apresenta o mapa usando a cartografia do **OpenStreetMap**.

As fotografias WebP e os arquivos do Leaflet acompanham o repositório. Os blocos cartográficos são carregados pela rede. A exportação PNG utiliza Canvas, e os favoritos são persistidos com localStorage.

## Organização

    niteroi-em-cores/
    ├── index.html             Página inicial, acervo e ficha de detalhes
    ├── style.css              Identidade visual e layout responsivo
    ├── app.js                 Lugares, filtros, mapa e exportações
    ├── colors.js              Paletas dos cinco lugares
    ├── assets/
    │   ├── mac.webp           Museu de Arte Contemporânea
    │   ├── parque.webp        Parque da Cidade
    │   ├── itacoatiara.webp    Praia de Itacoatiara
    │   ├── fortaleza.webp      Fortaleza de Santa Cruz
    │   ├── icarai.webp         Praia de Icaraí
    │   ├── leaflet.js         Biblioteca do mapa
    │   ├── leaflet.css        Estilos do mapa
    │   └── LICENSE            Licença do Leaflet
    └── preview/               Capturas reais da interface

## Executar localmente

Com Git e Python instalados, execute os comandos abaixo.

    git clone https://github.com/paulovenoy/niteroi-em-cores.git
    cd niteroi-em-cores
    python -m http.server 8000

Abra **http://localhost:8000**. A aplicação é servida diretamente pelos arquivos do repositório.

### Personalizar o acervo

- Edite os lugares, descrições, coordenadas e créditos em **app.js**.
- Defina as cinco cores de cada lugar em **colors.js**.
- Adicione as fotografias à pasta **assets/** e mantenha seus identificadores consistentes.
- Ajuste a apresentação em **style.css**.
- Preserve a atribuição e as condições de uso de cada fotografia.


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


---

<div align="center"><sub>Por <a href="https://github.com/paulovenoy"><b>Paulo Venoy</b></a> · Venoy Studio</sub></div>
