// Define GeoConfig: monta um objeto com negocio, zoomInicial, geoOptions
const GeoConfig = {
    // Localização de referência do negócio: Etec de Praia Grande - Extensão
    negocio: {
        nome: "Etec de Praia Grande - Extensão",
        coordenadas: [-24.0324491, -46.5066136],
        endereco: "Av. Dr. Roberto de Almeida Vinhas, 10119 - Maracanã, Praia Grande - SP"
    },

    zoomInicial: 15,

    geoOptions: {
        enableHighAccuracy: false,
        timeout: 20000,
        maximumAge: 60000
    }
};

// Define geoMap: null
let geoMap = null;
// Define userMarker: null
let userMarker = null;
// Define userCoords: null
let userCoords = null;
// Define negocioMarker: null
let negocioMarker = null;
// Define routeLine: null
let routeLine = null;

// Define geoStatusCard: localiza elemento(s) no HTML com "geo-status"
const geoStatusCard = document.getElementById("geo-status");
// Define geoStatusText: localiza elemento(s) no HTML com "geo-status-text"
const geoStatusText = document.getElementById("geo-status-text");
// Define geoDistanciaCard: localiza elemento(s) no HTML com "geo-distancia"
const geoDistanciaCard = document.getElementById("geo-distancia");
// Define geoDistanciaText: localiza elemento(s) no HTML com "geo-distancia-text"
const geoDistanciaText = document.getElementById("geo-distancia-text");

/**
 * Inicializa o mapa Leaflet centralizado na Etec e já exibe o marcador fixo.
 */
// Define initGeoMap; recebe nenhum parâmetro e executa as etapas abaixo.
function initGeoMap() {
    // Define mapContainer: localiza elemento(s) no HTML com "map-geolocalizacao"
    const mapContainer = document.getElementById("map-geolocalizacao");
    // Verifica !mapContainer; executa este ramo somente se a condição for verdadeira.
    if (!mapContainer) return;

    // Verifica typeof L === "undefined"; executa este ramo somente se a condição for verdadeira.
    if (typeof L === "undefined") {
        // Nesta etapa, chama exibirMapaAlternativo.
        exibirMapaAlternativo();
        // Encerra a função sem devolver um valor.
        return;
    }

    // Verifica geoMap; executa este ramo somente se a condição for verdadeira.
    if (geoMap) {
        // Nesta etapa, chama geoMap.remove.
        geoMap.remove();
    }

    // Atualiza geoMap (=) com chama L.map(mapContainer, { zoomControl: true }) .setView com GeoConfig.negocio.coordenadas, GeoConfig.zoomInicial.
    geoMap = L.map(mapContainer, { zoomControl: true })
        .setView(GeoConfig.negocio.coordenadas, GeoConfig.zoomInicial);

    // O mapa padrão usa o estilo original do OpenStreetMap.
    // Em file:// não há Referer HTTP; nesse caso, usamos Esri diretamente.
    // Define osm: chama L.tileLayer com "https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, referrerPolicy: "strict-origin-when-cross-ori
    const osm = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        referrerPolicy: "strict-origin-when-cross-origin",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });
    // Define esri: chama L.tileLayer com "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom:
    const esri = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri — HERE, Garmin, USGS, Intermap and the GIS User Community'
    });
    // Não deixa imagens quebradas na tela se o fornecedor recusar acesso.
    // Nesta etapa, chama osm.once com "tileerror", () => { geoMap.removeLayer(osm); esri.addTo(geoMap); }.
    osm.once("tileerror", () => {
        // Nesta etapa, chama geoMap.removeLayer com osm.
        geoMap.removeLayer(osm);
        // Nesta etapa, chama esri.addTo com geoMap.
        esri.addTo(geoMap);
    });
    // Nesta etapa, chama esri.once com "tileerror", () => { geoMap.removeLayer(esri); exibirMapaAlternativo(); }.
    esri.once("tileerror", () => {
        // Nesta etapa, chama geoMap.removeLayer com esri.
        geoMap.removeLayer(esri);
        // Nesta etapa, chama exibirMapaAlternativo.
        exibirMapaAlternativo();
    });
    // Nesta etapa, chama (location.protocol === "file:" ? esri : osm).addTo com geoMap.
    (location.protocol === "file:" ? esri : osm).addTo(geoMap);
    // Nesta etapa, chama renderNegocioMarker.
    renderNegocioMarker();

    // Nesta etapa, chama setTimeout com () => { if (geoMap) { geoMap.invalidateSize(); } }, 150.
    setTimeout(() => {
        // Verifica geoMap; executa este ramo somente se a condição for verdadeira.
        if (geoMap) {
            // Nesta etapa, chama geoMap.invalidateSize.
            geoMap.invalidateSize();
        }
    }, 150);
}

/**
 * Alternativa incorporada sem chave de API. A distância continua sendo
 * calculada localmente, independentemente do serviço de mapas.
 */
// Define exibirMapaAlternativo; recebe nenhum parâmetro e executa as etapas abaixo.
function exibirMapaAlternativo() {
    // Define aviso: localiza elemento(s) no HTML com "geo-mapa-aviso"
    const aviso = document.getElementById("geo-mapa-aviso");
    // Define alternativo: localiza elemento(s) no HTML com "geo-mapa-alternativo"
    const alternativo = document.getElementById("geo-mapa-alternativo");
    // Verifica !alternativo; executa este ramo somente se a condição for verdadeira.
    if (!alternativo) return;

    // Verifica !alternativo.getAttribute("src"); executa este ramo somente se a condição for verdadeira.
    if (!alternativo.getAttribute("src")) {
        // Define coordenadas: chama GeoConfig.negocio.coordenadas.join com ","
        const coordenadas = GeoConfig.negocio.coordenadas.join(",");
        // Atualiza alternativo.src (=) com `https://maps.google.com/maps?q=${encodeURIComponent(coordenadas)}&z=15&output=embed`.
        alternativo.src = `https://maps.google.com/maps?q=${encodeURIComponent(coordenadas)}&z=15&output=embed`;
    }
    // Nesta etapa, localiza elemento(s) no HTML com "display", "none", "important".
    document.getElementById("map-geolocalizacao").style.setProperty("display", "none", "important");
    // Atualiza alternativo.hidden (=) com false.
    alternativo.hidden = false;
    // Atualiza aviso.hidden (=) com false.
    aviso.hidden = false;
    // Atualiza aviso.textContent (=) com "Mapa alternativo da Etec. A distância continua disponível abaixo.".
    aviso.textContent = "Mapa alternativo da Etec. A distância continua disponível abaixo.";
}

/**
 * Marcador fixo da Etec de Praia Grande - Extensão.
 */
// Define renderNegocioMarker; recebe nenhum parâmetro e executa as etapas abaixo.
function renderNegocioMarker() {
    // Verifica !geoMap; executa este ramo somente se a condição for verdadeira.
    if (!geoMap) return;

    // Define negocioIcon: chama L.divIcon com { className: "geo-marcador", html: "📍", iconSize: [34, 34], iconAnchor: [17, 34] }
    const negocioIcon = L.divIcon({ className: "geo-marcador", html: "📍", iconSize: [34, 34], iconAnchor: [17, 34] });

    // Verifica negocioMarker; executa este ramo somente se a condição for verdadeira.
    if (negocioMarker) {
        // Nesta etapa, chama geoMap.removeLayer com negocioMarker.
        geoMap.removeLayer(negocioMarker);
    }

    // Atualiza negocioMarker (=) com chama L.marker(GeoConfig.negocio.coordenadas, { icon: negocioIcon }) .addTo(geoMap) .bindPopup(`<strong>${GeoConfig.negocio.nome}</.
    negocioMarker = L.marker(GeoConfig.negocio.coordenadas, { icon: negocioIcon })
        .addTo(geoMap)
        .bindPopup(`<strong>${GeoConfig.negocio.nome}</strong><br>${GeoConfig.negocio.endereco}`)
        .openPopup();
}

/**
 * Dispara o pedido de localização do navegador.
 */
// Define executeGeolocation; recebe nenhum parâmetro e executa as etapas abaixo.
function executeGeolocation() {
    // Verifica !window.isSecureContext; executa este ramo somente se a condição for verdadeira.
    if (!window.isSecureContext) {
        // Nesta etapa, chama updateGeoStatus com "error", "Abra pelo Live Server em localhost ou HTTPS para permitir a localização.".
        updateGeoStatus("error", "Abra pelo Live Server em localhost ou HTTPS para permitir a localização.");
        // Encerra a função sem devolver um valor.
        return;
    }
    // Verifica !navigator.geolocation; executa este ramo somente se a condição for verdadeira.
    if (!navigator.geolocation) {
        // Nesta etapa, chama updateGeoStatus com "error", "Seu navegador não possui suporte para Geolocalização.".
        updateGeoStatus("error", "Seu navegador não possui suporte para Geolocalização.");
        // Encerra a função sem devolver um valor.
        return;
    }

    // Nesta etapa, chama updateGeoStatus com "loading", "Obtendo localização... autorize no navegador.".
    updateGeoStatus("loading", "Obtendo localização... autorize no navegador.");
    // Nesta etapa, chama navigator.geolocation.getCurrentPosition com handleGeoSuccess, handleGeoError, GeoConfig.geoOptions.
    navigator.geolocation.getCurrentPosition(handleGeoSuccess, handleGeoError, GeoConfig.geoOptions);
}

// Define handleGeoSuccess; recebe position e executa as etapas abaixo.
function handleGeoSuccess(position) {
    // Atualiza userCoords (=) com monta uma lista com 2 item(ns).
    userCoords = [position.coords.latitude, position.coords.longitude];

    // Nesta etapa, chama updateGeoStatus com "success", "Localização encontrada com sucesso!".
    updateGeoStatus("success", "Localização encontrada com sucesso!");
    // Define link: localiza elemento(s) no HTML com "geo-mapa-link"
    const link = document.getElementById("geo-mapa-link");
    // Abre o trajeto entre os dois pontos no mapa externo, quando solicitado.
    // Atualiza link.href (=) com `https://www.google.com/maps/dir/?api=1&origin=${userCoords.join(",")}&destination=${GeoConfig.negocio.coordenadas.join(",")}.
    link.href = `https://www.google.com/maps/dir/?api=1&origin=${userCoords.join(",")}&destination=${GeoConfig.negocio.coordenadas.join(",")}`;
    // Atualiza link.textContent (=) com "Ver trajeto até a Etec no Google Maps".
    link.textContent = "Ver trajeto até a Etec no Google Maps";
    // Nesta etapa, chama renderUserMarker.
    renderUserMarker();
    // Nesta etapa, chama exibirDistancia.
    exibirDistancia();
    // Nesta etapa, chama ajustarVisaoParaAmbosPontos.
    ajustarVisaoParaAmbosPontos();
}

// Define handleGeoError; recebe error e executa as etapas abaixo.
function handleGeoError(error) {
    // Define mensagem: sem valor inicial
    let mensagem;

    // Seleciona o ramo correspondente ao valor de error.code.
    switch (error.code) {
        case error.PERMISSION_DENIED:
            // Atualiza mensagem (=) com "Permissão negada. Autorize a localização nas configurações do site e clique em Tentar novamente.".
            mensagem = "Permissão negada. Autorize a localização nas configurações do site e clique em Tentar novamente.";
            // Interrompe o laço ou a seleção atual.
            break;
        case error.POSITION_UNAVAILABLE:
            // Atualiza mensagem (=) com "Informações de localização indisponíveis no momento.".
            mensagem = "Informações de localização indisponíveis no momento.";
            // Interrompe o laço ou a seleção atual.
            break;
        case error.TIMEOUT:
            // Atualiza mensagem (=) com "Tempo limite esgotado ao tentar obter a localização.".
            mensagem = "Tempo limite esgotado ao tentar obter a localização.";
            // Interrompe o laço ou a seleção atual.
            break;
        default:
            // Atualiza mensagem (=) com "Não foi possível obter sua localização atual.".
            mensagem = "Não foi possível obter sua localização atual.";
    }

    // Nesta etapa, chama updateGeoStatus com "error", mensagem.
    updateGeoStatus("error", mensagem);

    // Verifica geoMap; executa este ramo somente se a condição for verdadeira.
    if (geoMap) {
        // Nesta etapa, chama geoMap.setView com GeoConfig.negocio.coordenadas, GeoConfig.zoomInicial.
        geoMap.setView(GeoConfig.negocio.coordenadas, GeoConfig.zoomInicial);
        // Nesta etapa, chama geoMap.invalidateSize.
        geoMap.invalidateSize();
    }
}

/**
 * Cria (ou atualiza) o marcador do cliente no mapa.
 */
// Define renderUserMarker; recebe nenhum parâmetro e executa as etapas abaixo.
function renderUserMarker() {
    // Verifica !geoMap || !userCoords; executa este ramo somente se a condição for verdadeira.
    if (!geoMap || !userCoords) return;

    // Define userIcon: chama L.divIcon com { className: "geo-marcador", html: "🔵", iconSize: [34, 34], iconAnchor: [17, 17] }
    const userIcon = L.divIcon({ className: "geo-marcador", html: "🔵", iconSize: [34, 34], iconAnchor: [17, 17] });

    // Verifica userMarker; executa este ramo somente se a condição for verdadeira.
    if (userMarker) {
        // Nesta etapa, chama geoMap.removeLayer com userMarker.
        geoMap.removeLayer(userMarker);
    }

    // Atualiza userMarker (=) com chama L.marker(userCoords, { icon: userIcon }) .addTo(geoMap) .bindPopup com "<strong>Você está aqui!</strong>".
    userMarker = L.marker(userCoords, { icon: userIcon })
        .addTo(geoMap)
        .bindPopup("<strong>Você está aqui!</strong>");
}

/**
 * Fórmula de Haversine - distância em km entre duas coordenadas.
 */
// Define calcularDistanciaKm; recebe coord1, coord2 e executa as etapas abaixo.
function calcularDistanciaKm(coord1, coord2) {
    // Define R: 6371
    const R = 6371;
    // Define toRad: define uma função executada quando chamada
    const toRad = deg => deg * (Math.PI / 180);

    // Define dLat: chama toRad com coord2[0] - coord1[0]
    const dLat = toRad(coord2[0] - coord1[0]);
    // Define dLon: chama toRad com coord2[1] - coord1[1]
    const dLon = toRad(coord2[1] - coord1[1]);

    // Define a: avalia Math.sin(dLat / 2) ** 2 + Math.cos(toRad(coord1[0])) * Math.cos(toRad(coord2[0])) * Math.sin(dLon / 2) ** 2
    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(coord1[0])) * Math.cos(toRad(coord2[0])) *
        Math.sin(dLon / 2) ** 2;

    // Define c: avalia 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    // Encerra a função e devolve o resultado de avalia R * c.
    return R * c;
}

// Define exibirDistancia; recebe nenhum parâmetro e executa as etapas abaixo.
function exibirDistancia() {
    // Verifica !userCoords; executa este ramo somente se a condição for verdadeira.
    if (!userCoords) return;

    // Define distancia: chama calcularDistanciaKm com userCoords, GeoConfig.negocio.coordenadas
    const distancia = calcularDistanciaKm(userCoords, GeoConfig.negocio.coordenadas);

    // Verifica geoDistanciaText; executa este ramo somente se a condição for verdadeira.
    if (geoDistanciaText) {
        // Atualiza geoDistanciaText.textContent (=) com `Você está a aproximadamente ${distancia.toFixed(1)} km em linha reta da ${GeoConfig.negocio.nome}.`.
        geoDistanciaText.textContent =
            `Você está a aproximadamente ${distancia.toFixed(1)} km em linha reta da ${GeoConfig.negocio.nome}.`;
    }

    // Verifica geoDistanciaCard; executa este ramo somente se a condição for verdadeira.
    if (geoDistanciaCard) {
        // Atualiza geoDistanciaCard.hidden (=) com false.
        geoDistanciaCard.hidden = false;
        // Nesta etapa, atualiza as classes CSS do elemento com "hidden".
        geoDistanciaCard.classList.remove("hidden");
    }

    // Verifica !geoMap; executa este ramo somente se a condição for verdadeira.
    if (!geoMap) return;

    // Verifica routeLine; executa este ramo somente se a condição for verdadeira.
    if (routeLine) {
        // Nesta etapa, chama geoMap.removeLayer com routeLine.
        geoMap.removeLayer(routeLine);
    }

    // Linha pontilhada ligando os dois pontos
    // Atualiza routeLine (=) com chama L.polyline([userCoords, GeoConfig.negocio.coordenadas], { color: "#71808e", weight: 2, dashArray: "6, 8" }).addTo com geoMap.
    routeLine = L.polyline([userCoords, GeoConfig.negocio.coordenadas], {
        color: "#71808e",
        weight: 2,
        dashArray: "6, 8"
    }).addTo(geoMap);

    // Nesta etapa, chama setTimeout com () => { if (geoMap) { geoMap.invalidateSize(); } }, 100.
    setTimeout(() => {
        // Verifica geoMap; executa este ramo somente se a condição for verdadeira.
        if (geoMap) {
            // Nesta etapa, chama geoMap.invalidateSize.
            geoMap.invalidateSize();
        }
    }, 100);
}

/**
 * Ajusta o mapa para enquadrar cliente + unidade de referência ao mesmo tempo.
 */
// Define ajustarVisaoParaAmbosPontos; recebe nenhum parâmetro e executa as etapas abaixo.
function ajustarVisaoParaAmbosPontos() {
    // Verifica !geoMap || !userCoords; executa este ramo somente se a condição for verdadeira.
    if (!geoMap || !userCoords) return;

    // Define bounds: chama L.latLngBounds com [userCoords, GeoConfig.negocio.coordenadas]
    const bounds = L.latLngBounds([userCoords, GeoConfig.negocio.coordenadas]);
    // Nesta etapa, chama geoMap.fitBounds com bounds, { padding: [40, 40] }.
    geoMap.fitBounds(bounds, { padding: [40, 40] });
    // Nesta etapa, chama setTimeout com () => { if (geoMap) geoMap.invalidateSize(); }, 150.
    setTimeout(() => {
        // Verifica geoMap; executa este ramo somente se a condição for verdadeira.
        if (geoMap) geoMap.invalidateSize();
    }, 150);
}

// Define updateGeoStatus; recebe type, text e executa as etapas abaixo.
function updateGeoStatus(type, text) {
    // Verifica geoStatusCard; executa este ramo somente se a condição for verdadeira.
    if (geoStatusCard) {
        // Atualiza geoStatusCard.className (=) com `status-geo ${type}`.
        geoStatusCard.className = `status-geo ${type}`;
    }
    // Verifica geoStatusText; executa este ramo somente se a condição for verdadeira.
    if (geoStatusText) {
        // Atualiza geoStatusText.textContent (=) com text.
        geoStatusText.textContent = text;
    }
}

// Nesta etapa, registra uma reação ao evento com "DOMContentLoaded", () => { try { initGeoMap(); } catch (erro) { console.warn("Mapa indisponível", erro); } do.
document.addEventListener("DOMContentLoaded", () => {
    // Executa a operação protegida para tratar possíveis exceções.
    try { initGeoMap(); } catch (erro) { console.warn("Mapa indisponível", erro); }
    // Nesta etapa, localiza elemento(s) no HTML com "click", executeGeolocation.
    document.getElementById("geo-tentar").addEventListener("click", executeGeolocation);
    // Nesta etapa, chama executeGeolocation.
    executeGeolocation();
});