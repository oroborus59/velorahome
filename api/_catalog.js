// Catalogo prodotti lato server: unica fonte di verità per i prezzi.
// Il prezzo inviato dal client non viene mai usato per creare la sessione di
// pagamento: viene sempre ricalcolato qui, per evitare manomissioni.
// Un catalogo separato per lingua/valuta (handle diversi in /it/ e /en/).
const PRODUCTS_BY_LOCALE = {
  it: {
    "pannello-flessibile-di-alta-gamma-in-legno-270x110-cm": {
      title: "Pannello Flessibile di Alta Gamma in Legno – 270x110 cm",
      price: 5.00
    },
    "pellicole-decorative-per-vetri-60-x-120-cm": {
      title: "Pellicole Decorative per Vetri - 60 x 120 cm",
      price: 5.99
    }
  },
  en: {
    "premium-flexible-wood-panel-270x110-cm": {
      title: "Premium Flexible Wood Panel – 270x110 cm",
      price: 5.00
    },
    "decorative-window-films-60x120-cm": {
      title: "Decorative Window Films - 60 x 120 cm",
      price: 5.09
    }
  },
  es: {
    "panel-de-madera-flexible-premium-270x110-cm": {
      title: "Panel de Madera Flexible Premium – 270x110 cm",
      price: 5.00
    },
    "laminas-decorativas-para-cristales-60x120-cm": {
      title: "Láminas Decorativas para Cristales - 60 x 120 cm",
      price: 5.99
    }
  },
  pt: {
    "painel-de-madeira-flexivel-premium-270x110-cm": {
      title: "Painel de Madeira Flexível Premium – 270x110 cm",
      price: 5.00
    },
    "peliculas-decorativas-para-vidros-60x120-cm": {
      title: "Películas Decorativas para Vidros - 60 x 120 cm",
      price: 5.99
    }
  }
};

// Produtos temporariamente ocultos (não vendáveis, páginas em _hidden/).
// Para reativar: mover as entradas de volta para PRODUCTS_BY_LOCALE e as páginas
// de _hidden/ para as pastas de produtos (ou desfazer o commit que as ocultou).
const HIDDEN_PRODUCTS_BY_LOCALE = {
  it: {
    "macchina-da-stiro-automatica": { title: "Macchina da Stiro Automatica", price: 29.90 },
    "rotolo-adesivo-da-parete-effetto-marmo-120x300-cm-impermeabile-e-resistente-allacqua-spessore-2mm-adesione-forte-e-realistica": { title: "Pannelli in Marmo Flessibile 270 × 110 cm", price: 5.00 }
  },
  en: {
    "automatic-ironing-machine": { title: "Automatic Ironing Machine", price: 25.42 },
    "marble-effect-wall-sticker-roll-120x300-cm-waterproof": { title: "Flexible Marble Panels 270 × 110 cm", price: 4.25 }
  },
  es: {
    "maquina-de-planchar-automatica": { title: "Máquina de Planchar Automática", price: 29.90 },
    "rollo-adhesivo-efecto-marmol-120x300-cm-impermeable": { title: "Paneles de Mármol Flexible 270 × 110 cm", price: 5.00 }
  },
  pt: {
    "maquina-de-engomar-automatica": { title: "Máquina de Engomar Automática", price: 29.90 },
    "rolo-adesivo-efeito-marmore-120x300-cm-impermeavel": { title: "Painéis de Mármore Flexível 270 × 110 cm", price: 5.00 }
  }
};

module.exports = { PRODUCTS_BY_LOCALE, HIDDEN_PRODUCTS_BY_LOCALE };
