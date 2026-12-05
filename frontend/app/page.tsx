import "./main.css";
import { iniciarPolling, registrarProduto } from "./lib/backend.tsx";

iniciarPolling()
registrarProduto()

export default function Home() {
  return (
    <div className="page">
      <div className="Header">
        <img
          src="https://web.archive.org/web/20060111051817im_/http://www.mercadolivre.com.br/org-img/logo_ml/MLB_v140x105b.gif"
          alt="Logo"
          className="Logo"
        />
        <div className="NavWrapper">
          <div className="NavBtns">
            <a className="NavBtnTop">Cadastrar</a>
            <a className="NavBtnTop">Perguntas</a>
            <a className="NavBtnTop">Home</a>
            <a className="NavBtnTop">Vender</a>
            <a className="NavBtnTop">Minha Conta</a>
            <a className="NavBtnTop">Mapa do Site</a>
            <a className="NavBtnTop">Entrar</a>
          </div>
          <div className="NavOptions">
            <a className="NavBtn">Navegar</a>
            <a className="NavBtn">Vender</a>
            <a className="NavBtn">Buscar</a>
            <a className="NavBtn">Meu Mercado Livre</a>
            <a className="NavBtn">Mercado Pago</a>
            <a className="NavBtn">Comunidade</a>
            <a className="NavBtn">Contato</a>
          </div>
          <div className="NavSearch">
            <span className="NavSearchLabel">O Que Está Buscando?</span>
            <div>
              <input
                type="text"
                placeholder="Digite o que deseja buscar"
                className="NavSearchInput"
              />
              <button className="NavSearchButton">Buscar</button>
            </div>
          </div>
        </div>
      </div>
      <div className="ProductDetails">
        <div className="ProductName">Ipod Nano 2Gb - 629,00 - Frete Grátis</div>
        <div className="ProductNav">
          <div className="ProductNavCrumbs">
            <a className="ProductNavItem">Eletronicos, Audio e Video</a>
            <a className="ProductNavItem">MP3 Players</a>
            <a className="ProductNavItem">Ipod</a>
            <a className="ProductNavItem">Nano</a>
          </div>
          <div className="ProductId">Produto: #38212022</div>
        </div>
        <div className="ProductContent">
          <div className="ProductImageWrapper">
            <img
              className="ProductImage"
              src="https://i.ebayimg.com/images/g/m5QAAOSwHQphkB6A/s-l400.jpg"
              alt="Product"
            ></img>
            <div className="ProductImageNav">
              <button className="ProductImageNavBtn">-</button>
              <div className="ProductImageNavLabel">1/4</div>
              <button className="ProductImageNavBtn">+</button>
            </div>
            <span className="ProductImageNavLabel">
              Clique na Foto para ampliar
            </span>
          </div>
          <div className="ProductInfo">
            <div className="ProductInfoRow">
              <div className="ProductInfoTitle">Preço Inicial</div>
              <div className="ProductInfoText">250,00</div>
            </div>
            <div className="ProductInfoRow">
              <div className="ProductInfoTitle">Vendedor</div>
              <div className="ProductInfoText">Gabriel</div>
            </div>
            <div className="ProductInfoRow">
              <div className="ProductInfoTitle">Tipo do Produto</div>
              <div className="ProductInfoText">Novo</div>
            </div>
            <div className="ProductInfoRow">
              <div className="ProductInfoTitle">Localização</div>
              <div className="ProductInfoText">São Paulo, SP</div>
            </div>
            <div className="ProductInfoRow">
              <div className="ProductInfoTitle">Finaliza em:</div>
              <div className="ProductInfoText">02:30:00</div>
            </div>
            <div className="ProductInfoRow">
              <div className="ProductInfoTitle">Quantidade de Ofertas</div>
              <div className="ProductInfoText">300</div>
            </div>
            <button className="StartAuctionButton">Iniciar Leilão</button>
          </div>
        </div>
        <div className="BiddingOptions">
          <div className="BiddingBar"></div>
          <div className="BiddingInfo">
            <div className="BiddingTotalValue">
              <span className="BiddingLabel">Valor Atual:</span>
              <span className="BiddingValue">250,00</span>
            </div>
            <div className="BiddingInput">
              <input
                type="number"
                placeholder="Digite seu lance"
                className="BiddingInputField"
                min="0"
                pattern="^\d*(\.\d{0,2})?$"
              />
              <button className="BiddingInputButton">Lance</button>
            </div>
          </div>
        </div>
        <div className="ProductDescription">
          <div className="ProductDescriptionTitle">Descrição</div>
          <div className="ProductDescriptionLabel">
            Garantia: Lacrado na caixa, Garantia de 12 meses , Produto original
            Apple Mac!
          </div>
          <div className="ProductDescriptionText">
            iPod Nano 2Gb - por apenas 629,00 - - FRETE GRÁTIS - APROVEITE ESTA
            SUPER PROMOÇÃO DE NATAL ! Entrega GARANTIDA ou seu dinheiro de
            volta. Direto da APPLE JAPAN na porta de sua casa, via EMS , o
            sistema de correio internacional mais seguro que existe com
            rastreamento pela internet. O PRESENTE DE NATAL MAIS VENDIDO NO
            MUNDO !!! Não perca esta oportunidade, o MENOR PREÇO do MERCADO
            LIVRE. poucas unidades...COMPRE JÁ !!! A Apple inova mais uma vez
            com o seu novo lançamento: O iPod Nano 2Gb é a mais recente
            contribuição da Apple à geração de Dispositivos Portáteis de
            Sistemas Digitais de Reprodução de Música. Se você já era fã do
            Ipod, imagine agora ele ainda menor, mais leve, com a largura de um
            lápis, com tela colorida, uma bateria de longa vida que possibilita
            até 14 horas de uso ininterruptas e podendo armazenar até 500
            músicas. Chegou o Ipod Nano ! Leve, pequeno, poderoso e altamente
            desejado ! Acredite na sua audição - Chame-o de surpreendente.
            Inacreditável. Até mesmo impossível. Então pegue-o e segure em suas
            mãos. Capte o brilho da tela colorida. Mova o seu polegar ao redor
            da click wheel. Coloque os fones de ouvido e aumente o som da
            música. Aí tudo fica mais claro: É um Ipod ! Versátil e Poderoso -
            Armazena até 03 dias de músicas. Toca por até 14 horas ininterruptas
            até a próxima recarga da bateria. Mostra a arte colorida do álbum
            para a música que está tocando. Carrega as suas fótos, podcasts e
            audiobooks. Sincroniza suavemente com o iTunes. Conecta-se com uma
            variedade de acessórios para Ipods pois o Ipod Nano é 100% Ipod !
            Toque e Vá (Touch and Go) - A click wheel do Ipod Nano coloca a
            música sôb seu polegar. Apenas clique para avançar, retornar, tocar,
            pausar ou acessar os menus. Use a superfície sensível ao toque para
            controlar o volume ou procurar por músicas. Você pode fazer isso
            tudo sem olhá-lo. Mas com um iPod tão bonito, quem vai querer isso ?
            Acessórios - Adicione acessórios para o seu Ipod Nano através do
            conector dock ou do headphone jack, assim a suas músicas preferidas
            estarão sempre ao seu lado, seja em casa, na rua, até mesmo no
            carro. Nada melhor ! Características Capacidade de Armazenamento -
            500 Músicas ! Autonomia da Bateria - Até 14 horas de Playback das
            Músicas e até 4 horas de SlideShows com Música Preteção contra
            Saltos - Playback Livre de Saltos Tela - Display LCD Colorido de
            3.81cm com Retroiluminação Portas Ipod - Conector Dock e MiniJack
            Stereo Portas Dock - Conector Dock e Line Out Conectividade -
            FireWire 400 e USB 2.0 através do Conector Dock Recarregamento da
            Bateria - Carga Total/Aproximadamente 3 horas e Carga
            Rápida/Aproximadamente 1 hora e meia (80% da Capacidade) Formatos de
            Áudio - AAC (16 a 320 Kbps), MP3 (32 a 320 Kbps), MP3 VBR, Apple
            Lossless, WAV, AIFF, Audible Formatos de Imagem - Sincroniza Fótos
            Visíveis no Ipod em JPEG, BMP, GIF, TIFF, PSD (somente Mac) e PNG
            Tamanho - 8.99 x 4.0 x 0.68 cm Peso - 42.5 gramas Acompanha
            Headphones Estilo "Earbud" para iPod Conector Dock Cabo USB 2.0
            CD-ROM com o Software iTunes e Documentação Eletrônica Guia para
            Iniciar a Operação Formas de Pagamento: Após o lance você receberá
            um email com os dados e instruções para pagamento. O pagamento pode
            ser por depósito ou transferência bancária para o Banco Itaú. Após
            efetuado o pagamento, nos envie por email o comprovante e seu
            endereço completo para enviarmos o produto. Após a confirmação do
            pagamento, o produto é enviado de TOKYO - JAPÃO em 1 dia útil. Após
            o envio você receberá um email com o numero do comprovante do envio,
            via sistema EMS e o link do site para acompanhar o andamento da
            entrega. - ENTREGA DE 4 A 10 DIA UTEIS VIA CORREIO INTERNACIONAL -
          </div>
        </div>
      </div>
    </div>
  );
}
