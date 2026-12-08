import { LeafletMap, TileLayer, Marker, DivIcon, AttributionControl, Popup } from 'leaflet';

const map = new LeafletMap( 'map', 
    {attributionControl: false}).setView([-15.4181684, -51.9346706], 5);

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

const markersList = [  
    { 
        id: 0, // Usado internamente para diferenciar marcadores de teste
        coord: { lat: 0, lon: 0}, // *Obrigatorio*
        titulo: "Teste",          // *Obrigatorio*
        responsavel: "Teste",     // *Obrigatorio*
        endereco: {
            cidade: "Teste",      // *Obrigatorio*
            estado: "Teste",      // *Obrigatorio*
            pais: "Teste",        // *Obrigatorio*
            rua: "Teste",         // *Obrigatorio*
            numero: "Teste",
            bairro: "Teste",
            cep: "Teste"},
        fotos: [                  // *Obrigatorio* ao menos 1 foto
            "./assets/foto-maktub.jpg"]
    }, 
    { 
        id: 1, 
        coord: { lat: -23.4180736, lon: -51.934791},
        titulo: "Frente ao Nobel",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Piratininga",
            numero: "879",
            bairro: "Zona 09",
            cep: "87030-070"},
        fotos: [
            "https://i.postimg.cc/YqXSm5JW/Whats-App-Image-2026-2-07-at-15-41-00.jpg"]
    }, 
    {
        id: 2, 
        coord: { lat: -15.7984208, lon: -47.8665614},
        titulo: "Congresso Nacional",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Brasília",
            estado: "Distrito Federal",
            pais: "Brasil",
            rua: "Praça dos 3 Poderes",
            numero: "",
            bairro: "",
            cep: "70160-900"},
        fotos: [
            "https://i.postimg.cc/YMP7BPSD/Whats-App-Image-2026-12-05-at-14-59-17.jpg"]
    },
    {
        id: 3, 
        coord: { lat: -20.4498233, lon: -54.5559223},
        titulo: "CNOD 2026 - Campo Grande",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Campo Grande",
            estado: "Mato Grosso do Sul",
            pais: "Brasil",
            rua: "Av. Waldir dos Santos Pereira",
            numero: "",
            bairro: "Parque dos Poderes",
            cep: "79031-330"},
        fotos: [
            "https://i.postimg.cc/2jQYDQ0X/Whats-App-Image-2026-12-07-at-15-25-20.jpg"]
    },
    {
        id: 4, 
        coord: { lat: -23.9121814, lon: -51.1842687},
        titulo: "MAPY - Restaurante e Cafe",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Mauá da Serra",
            estado: "Paraná",
            pais: "Brasil",
            rua: "BR-376",
            numero: "296",
            bairro: "Serra do Cadeado",
            cep: "86828-000"},
        fotos: [
            "https://i.postimg.cc/DZcxCwc6/Whats-App-Image-2026-11-20-at-06-26-23.jpg"]
    },
    { 
        id: 5, 
        coord: { lat: -23.4172144, lon: -51.9347097},
        titulo: "Cruzamento da João Paulino",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Av. João Paulino Vieira Filho",
            numero: "190",
            bairro: "Centro",
            cep: "87020-015"},
        fotos: [
            "https://i.postimg.cc/RVWkX2WR/Whats-App-Image-2026-12-07-at-15-41-00.jpg"]
    },
]

function formataSeHouver(str, prefix, suffix) {
    if (str != "") {
        return `${prefix}${str}${suffix}`;
    }
    return "";
}

function formatarEndereco(endereco) {
    return `${endereco.rua}${formataSeHouver(endereco.numero, ", ", "")}${formataSeHouver(endereco.bairro, " - ", "")}${formataSeHouver(endereco.cidade, ", ", "")}${formataSeHouver(endereco.estado, ", ", "")}${formataSeHouver(endereco.cep, ", ", "")}`;
}

markersList.forEach(element => {
    if (element.id <= 0) { return; }

    // const popup = new Popup(`
    //     <div class="card">
    //         <div class="card-img-wrap">
    //             <img class="card-img" src="${element.fotos[0]}" alt="">
    //             <button type="button" class="btn-expandir" title="Expandir foto" aria-label="Expandir foto">⛶</button>
    //         </div>
    //         <div class="card-body">
    //             <h3>${element.titulo}</h3>
    //             <div class="card-row"><span>Endereço:</span><span>${formatarEndereco(element.endereco)}</span></div>
    //             <div class="card-row"><span>Colado por:</span><span>${element.responsavel}</span></div>
    //         </div>
    //     </div>
    // `, {
    //     className: 'popup-card',
    //     minWidth: 300,
    //     maxWidth: 300
    // })

    new Marker([element.coord.lat, element.coord.lon], {icon: myIcon}).addTo(map).bindPopup(
    `
        <div class="card">
            <div class="card-img-wrap">
                <img class="card-img" src="${element.fotos[0]}" alt="">
                <button type="button" class="btn-expandir" title="Expandir foto" aria-label="Expandir foto">⛶</button>
            </div>
            <div class="card-body">
                <h3>${element.titulo}</h3>
                <div class="card-row"><span>Endereço:</span><span>${formatarEndereco(element.endereco)}</span></div>
                <div class="card-row"><span>Colado por:</span><span>${element.responsavel}</span></div>
            </div>
        </div>
    `, {
        className: 'popup-card',
        minWidth: 300,
        maxWidth: 300
    });
});

const viewer = document.createElement('div');
viewer.className = 'img-viewer';
viewer.innerHTML = '<button type="button" class="img-viewer-close" aria-label="Fechar">&times;</button><img alt="">';
document.body.appendChild(viewer);

const viewerImg = viewer.querySelector('img');

function abrirViewer(src) {
    viewerImg.src = src;
    viewer.classList.add('open');
}

function fecharViewer() {
    viewer.classList.remove('open');
    viewerImg.src = '';
}

viewer.addEventListener('click', fecharViewer);
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') fecharViewer();
});

document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-expandir');
    if (btn) {
        e.stopPropagation();
        abrirViewer(btn.closest('.card').querySelector('.card-img').src);
    }
});

var TmpMarker = new Marker([0, 0], {icon: myIcon}).bindPopup(
`
    <div class="card">
        <div class="card-img-wrap">
            <img class="card-img" src="./assets/brasao-maktub.webp" alt="">
            <button type="button" class="btn-expandir" title="Expandir foto" aria-label="Expandir foto">⛶</button>
        </div>
        <div class="card-body">
            <h3>ADICIONE SEU MARCADOR</h3>
            <div class="card-row"><span>Endereço:</span><span>ENDERECO</span></div>
            <div class="card-row"><span>Colado por:</span><span>VOCE</span></div>
        </div>
    </div>
`, {
    className: 'popup-card',
    minWidth: 300,
    maxWidth: 300
});

function onMapClick(e) {
    console.log(e);
    

    TmpMarker.removeFrom(map);
    TmpMarker.setLatLng([e.latlng.lat, e.latlng.lng]);
    TmpMarker.addTo(map);
}

map.on('click', onMapClick);


const modalForm = document.getElementById('modal-form');

function abrirModal() {
    modalForm.classList.add('open');
}

function fecharModal() {
    modalForm.classList.remove('open');
}

document.getElementById('btn-abrir-form').addEventListener('click', abrirModal);
document.getElementById('btn-fechar-form').addEventListener('click', fecharModal);

modalForm.addEventListener('click', e => {
    if (e.target === modalForm) fecharModal();
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') fecharModal();
});

const fileInput = document.getElementById('file-input');
const uploadLabel = document.getElementById('upload-label');
const uploadText = uploadLabel.querySelector('.upload-text');
const TEXTO_PADRAO = 'Envie sua imagem';

function atualizarUpload() {
    const file = fileInput.files[0];
    if (file) {
        uploadText.textContent = file.name;
        uploadText.title = file.name;
        uploadLabel.classList.add('has-file');
    } else {
        uploadText.textContent = TEXTO_PADRAO;
        uploadText.title = '';
        uploadLabel.classList.remove('has-file');
    }
}

fileInput.addEventListener('change', atualizarUpload);

fileInput.form.addEventListener('reset', () => setTimeout(atualizarUpload));

