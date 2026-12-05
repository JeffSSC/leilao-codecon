import "./main.css";

export default function Home() {
  return (
    <div className="page">
      <div className="Header">
        <img src="/logo.png" alt="Logo" className="Logo" />
        <div className="NavWrapper">
          <div className=""></div>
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
              src="/product.jpg"
              alt="Product"
            ></img>
            <div className="ProductImageNav">
              <div className="ProductImageNavBtn"></div>
              <div className="ProductImageNavLabel">1/4</div>
              <div className="ProductImageNavBtn"></div>
            </div>
            <span>Clique na Foto para ampliar</span>
          </div>
          <div className="ProductInfo">
            <div className="ProductInfoValue">250,00</div>
          </div>
        </div>
      </div>
    </div>
  );
}
