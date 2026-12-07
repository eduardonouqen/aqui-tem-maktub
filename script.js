import { LeafletMap, TileLayer, Marker, DivIcon, AttributionControl } from 'leaflet';

const map = new LeafletMap('map', {attributionControl: false}).setView([-23.4181684, -51.9346706], 12);

new AttributionControl({ prefix: '<a href="https://leafletjs.com">Leaflet</a>' }).addTo(map);

new TileLayer('https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5h7z_1_afe1a0fe92217d5d08d2651f', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
}).addTo(map);

const myIcon = new DivIcon({
    className: '',
    html: '<div class="pin"><img src="./assets/brasao-maktub.webp" alt=""></div>',
    iconSize: [40, 40],
    iconAnchor: [20, 48],
    popupAnchor: [0, -48]
});

// class markerInfo {
//     constructor(latitude, longitude, titulo, endereco, cidade, estado, fotos)
//         this.latitude = latitude 
// } 

const markersList = [  
    { 
        id: 1, 
        coord: { lat: -23.4181684, lon: -51.9346706},
        titulo: "Cruzamento da Horácio Raccanello",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Piratininga",
            numero: " 874",
            bairro: "Zona 01",
            cep: "87013-100"},
        fotos: [
            "./assets/foto-maktub.jpg"]
    }, 
    {
        id: 2, 
        coord: { lat: -23.415946, lon: -51.939505},
        titulo: "Dummy Marker",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Avenida Duque de Caixias",
            numero: " 1030",
            bairro: "Zona 01",
            cep: "10101-010"},
        fotos: [
            "./assets/foto-maktub.jpg"]
    }
]

markersList.forEach(element => {
    const marker = new Marker([element.coord.lat, element.coord.lon], {icon: myIcon}).addTo(map).bindPopup(
    `
        <div class="card">
            <img class="card-img" src="${element.fotos[0]}" alt="">
            <div class="card-body">
                <h3>${element.titulo}</h3>
                <div class="card-row"><span>Endereço:</span><span>${element.endereco.rua}, ${element.endereco.numero} - ${element.endereco.bairro}, ${element.endereco.cidade} - ${element.endereco.estado}, ${element.endereco.cep}</span></div>
                <div class="card-row"><span>Colado por:</span><span>${element.responsavel}</span></div>
            </div>
        </div>
    `, {
        className: 'popup-card',
        minWidth: 300,
        maxWidth: 300
    });
    
});
