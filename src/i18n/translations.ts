export type Language = 'en' | 'nl' | 'es'

export interface Translations {
  // Header
  appName: string
  tagline: string

  // Customer View
  yourName: string
  enterYourName: string
  chooseLatteArt: string
  cancel: string
  orderNow: string
  orderReceived: string
  orderBeingPrepared: string
  installApp: string
  maybeLater: string

  // Latte Art
  heart: string
  tulip: string
  doubleHeart: string

  // Drinks
  espresso: string
  espressoDesc: string
  cappuccino: string
  cappuccinoDesc: string
  cortado: string
  cortadoDesc: string
  americano: string
  americanoDesc: string
  flatWhite: string
  flatWhiteDesc: string
  coldBrew: string
  coldBrewDesc: string
  sourdoughBread: string
  sourdoughBreadDesc: string

  // Barista Controls
  breadAvailability: string
  available: string
  unavailable: string

  // Barista View
  baristaDashboard: string
  incomingOrders: string
  live: string
  noOrders: string
  waitingForOrders: string
  customer: string
  markAsComplete: string
  pendingOrders: string
  loadingOrders: string
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "Pat's Coffee Bar",
    tagline: "What would you like to drink?",

    yourName: "Your name",
    enterYourName: "Enter your name",
    chooseLatteArt: "Choose your latte art",
    cancel: "Cancel",
    orderNow: "Order Now",
    orderReceived: "Order Received!",
    orderBeingPrepared: "your {drink} is being prepared!",
    installApp: "Install App",
    maybeLater: "Maybe later",

    heart: "Heart",
    tulip: "Tulip",
    doubleHeart: "Double Heart",

    espresso: "Espresso",
    espressoDesc: "Strong and bold, perfect pick-me-up",
    cappuccino: "Cappuccino",
    cappuccinoDesc: "Creamy and smooth with foam art",
    cortado: "Cortado",
    cortadoDesc: "Equal parts espresso and steamed milk",
    americano: "Americano",
    americanoDesc: "Classic espresso with hot water",
    flatWhite: "Flat White",
    flatWhiteDesc: "Velvety microfoam perfection",
    coldBrew: "Cold Brew",
    coldBrewDesc: "Smooth, chilled, and refreshing",
    sourdoughBread: "Sourdough Bread",
    sourdoughBreadDesc: "Fresh baked, crusty and delicious",

    breadAvailability: "Bread Availability",
    available: "Available",
    unavailable: "Unavailable",

    baristaDashboard: "Barista Dashboard",
    incomingOrders: "Incoming Orders (Real-time Updates)",
    live: "Live",
    noOrders: "No orders yet",
    waitingForOrders: "Waiting for customers to place orders...",
    customer: "Customer",
    markAsComplete: "Mark as Complete",
    pendingOrders: "Pending orders",
    loadingOrders: "Loading orders...",
  },

  nl: {
    appName: "Pat's Coffee Bar",
    tagline: "Wat wil je drinken?",

    yourName: "Je naam",
    enterYourName: "Vul je naam in",
    chooseLatteArt: "Kies je latte art",
    cancel: "Annuleren",
    orderNow: "Bestellen",
    orderReceived: "Bestelling Ontvangen!",
    orderBeingPrepared: "je {drink} wordt gemaakt!",
    installApp: "App Installeren",
    maybeLater: "Misschien later",

    heart: "Hart",
    tulip: "Tulp",
    doubleHeart: "Dubbel Hart",

    espresso: "Espresso",
    espressoDesc: "Sterk en krachtig, perfecte opkikker",
    cappuccino: "Cappuccino",
    cappuccinoDesc: "Romig en glad met schuimkunst",
    cortado: "Cortado",
    cortadoDesc: "Gelijke delen espresso en gestoomde melk",
    americano: "Americano",
    americanoDesc: "Klassieke espresso met heet water",
    flatWhite: "Flat White",
    flatWhiteDesc: "Fluweelachtig microfoam perfectie",
    coldBrew: "Cold Brew",
    coldBrewDesc: "Soepel, gekoeld en verfrissend",
    sourdoughBread: "Zuurdesembrood",
    sourdoughBreadDesc: "Vers gebakken, knapperig en heerlijk",

    breadAvailability: "Brood Beschikbaarheid",
    available: "Beschikbaar",
    unavailable: "Niet beschikbaar",

    baristaDashboard: "Barista Dashboard",
    incomingOrders: "Binnenkomende Bestellingen (Real-time Updates)",
    live: "Live",
    noOrders: "Nog geen bestellingen",
    waitingForOrders: "Wachten op bestellingen van klanten...",
    customer: "Klant",
    markAsComplete: "Markeer als Klaar",
    pendingOrders: "Openstaande bestellingen",
    loadingOrders: "Bestellingen laden...",
  },

  es: {
    appName: "Pat's Coffee Bar",
    tagline: "¿Qué te gustaría tomar?",

    yourName: "Tu nombre",
    enterYourName: "Ingresa tu nombre",
    chooseLatteArt: "Elige tu arte latte",
    cancel: "Cancelar",
    orderNow: "Pedir Ahora",
    orderReceived: "¡Pedido Recibido!",
    orderBeingPrepared: "¡tu {drink} se está preparando!",
    installApp: "Instalar App",
    maybeLater: "Tal vez después",

    heart: "Corazón",
    tulip: "Tulipán",
    doubleHeart: "Doble Corazón",

    espresso: "Espresso",
    espressoDesc: "Fuerte y audaz, perfecto estimulante",
    cappuccino: "Cappuccino",
    cappuccinoDesc: "Cremoso y suave con arte de espuma",
    cortado: "Cortado",
    cortadoDesc: "Partes iguales de espresso y leche al vapor",
    americano: "Americano",
    americanoDesc: "Espresso clásico con agua caliente",
    flatWhite: "Flat White",
    flatWhiteDesc: "Perfección de microespuma aterciopelada",
    coldBrew: "Cold Brew",
    coldBrewDesc: "Suave, frío y refrescante",
    sourdoughBread: "Pan de Masa Madre",
    sourdoughBreadDesc: "Recién horneado, crujiente y delicioso",

    breadAvailability: "Disponibilidad de Pan",
    available: "Disponible",
    unavailable: "No disponible",

    baristaDashboard: "Panel del Barista",
    incomingOrders: "Pedidos Entrantes (Actualizaciones en Tiempo Real)",
    live: "En Vivo",
    noOrders: "Aún no hay pedidos",
    waitingForOrders: "Esperando que los clientes hagan pedidos...",
    customer: "Cliente",
    markAsComplete: "Marcar como Completo",
    pendingOrders: "Pedidos pendientes",
    loadingOrders: "Cargando pedidos...",
  }
}
