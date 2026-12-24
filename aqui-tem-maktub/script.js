import { LeafletMap, TileLayer, Marker, DivIcon, AttributionControl, Popup } from 'leaflet';

const map = new LeafletMap('map',
    { attributionControl: false }).setView([-15.4181684, -53.9346706], 3);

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

const myTmpIcon = new DivIcon({
    className: '',
    html: '<div class="pin"><img src="./assets/tmp-icon.webp" alt=""></div>',
    iconSize: [40, 40],
    iconAnchor: [20, 48],
    popupAnchor: [0, -48]
});

const markersList = [
    {
        id: 0, // Usado internamente para diferenciar marcadores de teste
        coord: { lat: 0, lon: 0 }, // *Obrigatorio*
        titulo: "Teste",          // *Obrigatorio*
        responsavel: "Teste",     // *Obrigatorio*
        endereco: {
            cidade: "Teste",      // *Obrigatorio*
            estado: "Teste",      // *Obrigatorio*
            pais: "Teste",        // *Obrigatorio*
            rua: "Teste",         // *Obrigatorio*
            numero: "Teste",
            bairro: "Teste",
            cep: "Teste"
        },
        fotos: [                  // *Obrigatorio* ao menos 1 foto
            "./assets/foto-maktub.jpg"]
    },
    {
        id: 1,
        coord: { lat: -23.4180736, lon: -51.934791 },
        titulo: "Frente ao Nobel",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Piratininga",
            numero: "879",
            bairro: "Zona 09",
            cep: "87030-070"
        },
        fotos: [
            "https://i.postimg.cc/YqXSm5JW/Whats-App-Image-2026-2-07-at-15-41-00.jpg"]
    },
    {
        id: 2,
        coord: { lat: -15.7984208, lon: -47.8665614 },
        titulo: "Congresso Nacional",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Brasília",
            estado: "Distrito Federal",
            pais: "Brasil",
            rua: "Praça dos 3 Poderes",
            numero: "",
            bairro: "",
            cep: "70160-900"
        },
        fotos: [
            "https://i.postimg.cc/YMP7BPSD/Whats-App-Image-2026-12-05-at-14-59-17.jpg"]
    },
    {
        id: 3,
        coord: { lat: -20.4498233, lon: -54.5559223 },
        titulo: "CNOD 2026 - Campo Grande",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Campo Grande",
            estado: "Mato Grosso do Sul",
            pais: "Brasil",
            rua: "Av. Waldir dos Santos Pereira",
            numero: "",
            bairro: "Parque dos Poderes",
            cep: "79031-330"
        },
        fotos: [
            "https://i.postimg.cc/2jQYDQ0X/Whats-App-Image-2026-12-07-at-15-25-20.jpg"]
    },
    {
        id: 4,
        coord: { lat: -23.9121814, lon: -51.1842687 },
        titulo: "MAPY - Restaurante e Cafe",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Mauá da Serra",
            estado: "Paraná",
            pais: "Brasil",
            rua: "BR-376",
            numero: "296",
            bairro: "Serra do Cadeado",
            cep: "86828-000"
        },
        fotos: [
            "https://i.postimg.cc/DZcxCwc6/Whats-App-Image-2026-11-20-at-06-26-23.jpg"]
    },
    {
        id: 5,
        coord: { lat: -23.4172144, lon: -51.9347097 },
        titulo: "Cruzamento da João Paulino",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Av. João Paulino Vieira Filho",
            numero: "190",
            bairro: "Centro",
            cep: "87020-015"
        },
        fotos: [
            "https://i.postimg.cc/RVWkX2WR/Whats-App-Image-2026-12-07-at-15-41-00.jpg"]
    },
    {
        id: 6,
        coord: { lat: -25.55094629, lon: -54.57492828 },
        titulo: "Pousada Evelina",
        responsavel: "Cascatinha",
        endereco: {
            cidade: "Foz do Iguaçu",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Irlan Kalichewski",
            numero: "171",
            bairro: "Yolanda",
            cep: "85853-190"
        },
        fotos: [
            "https://i.postimg.cc/X7qV8dRK/adesivo-pousada-evelina.jpg"]
    },
    {
        id: 7,
        coord: { lat: -24.79237896, lon: -53.28881979 },
        titulo: "Restaurante Peroza",
        responsavel: "Cascatinha",
        endereco: {
            cidade: "Corbélia",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Hortência",
            numero: "1468",
            bairro: "Centro",
            cep: "85420-000"
        },
        fotos: [
            "https://i.postimg.cc/tgjQLxMS/adesivo-peroza-restaurante.jpg"]
    },
    {
        id: 8,
        coord: { lat: -23.91413738, lon: -51.97863579 },
        titulo: "Placa de Fenix",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Fenix",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Pedro Livon",
            numero: "156",
            bairro: "Centro",
            cep: "86950-000"
        },
        fotos: [
            "https://i.postimg.cc/kGDkxF25/Whats-App-Image-2026-12-13-at-17-50-09.jpg"]
    },
    {
        id: 9,
        coord: { lat: -23.40730002, lon: -51.94173396 },
        titulo: "Master",
        responsavel: "Murilo Menchon",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Av. Mario Clapier Urbinati",
            numero: "280",
            bairro: "Zona 07",
            cep: "87020-260"
        },
        fotos: [
            "https://i.postimg.cc/qRqmYB42/Whats-App-Image-2026-12-13-at-17-49-13.jpg"]
    },
    {
        id: 10,
        coord: { lat: -25.44737962, lon: -49.23289061 },
        titulo: "Setor de Ciências Biológicas UFPR",
        responsavel: "Caio Davaus",
        endereco: {
            cidade: "Curitiba",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Av. Cel. Francisco H. dos Santos",
            numero: "100",
            bairro: "Jardim das Américas",
            cep: "81531-980"
        },
        fotos: [
            "https://i.postimg.cc/s2mjmmgS/IMG-5112.jpg"]
    },
    {
        id: 11,
        coord: { lat: -23.41108179, lon: -51.94387071 },
        titulo: "Teto do Banheiro do Container",
        responsavel: "Riacho",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Paranaguá",
            numero: "137",
            bairro: "Zona 07",
            cep: "87020-190"
        },
        fotos: [
            "https://i.postimg.cc/6pLt6cRj/1000263194.jpg"]
    },
    {
        id: 12,
        coord: { lat: -23.44284414517145, lon: -51.93287730216981 },
        titulo: "Piratas da Madrugada",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Av. Cerro Azul",
            numero: "1780",
            bairro: "Zona 02",
            cep: "87010-500"
        },
        fotos: [
            "https://i.postimg.cc/bdffpSwW/1000263188.jpg"]
    },
    {
        id: 13,
        coord: { lat: -23.37572155, lon: -51.95204662 },
        titulo: "Casa do Marçal",
        responsavel: "Rafael Marçal",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Pioneiro Richard Derner",
            numero: "360",
            bairro: "Jardim Monte Rei",
            cep: "87010-500"
        },
        fotos: [
            "https://i.postimg.cc/ZRyMr0Mg/1000328397.jpg"]
    },
    {
        id: 14,
        coord: { lat: 34.1999061, lon: -90.5746256 },
        titulo: "Ground Zero Blues Club",
        responsavel: "Tio Thiago",
        endereco: {
            cidade: "Clarksdale",
            estado: "Mississippi",
            pais: "Estados Unidos",
            rua: "Delta Ave",
            numero: "387",
            bairro: "Downtown",
            cep: "38614"
        },
        fotos: [
            "https://i.postimg.cc/tg7cznGd/Whats-App-Image-2026-12-14-at-06-21-40.jpg"]
    },
    {
        id: 15,
        coord: { lat: -23.41984013, lon: -51.93165741 },
        titulo: "Poste dos Fundos Avenida Center",
        responsavel: "Riacho",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Av. Mauá",
            numero: "3058",
            bairro: "Centro",
            cep: "87020-035"
        },
        fotos: [
            "https://i.postimg.cc/Ss0jLmL6/1000263189.jpg"]
    },
    {
        id: 16,
        coord: { lat: -23.41819736, lon: -51.93454149 },
        titulo: "Cruzameno da Horácio Racanello",
        responsavel: "Murilo Menchon",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Av. Advogado Horácio Racanello",
            numero: "5480",
            bairro: "Zona 07",
            cep: "87013-040"
        },
        fotos: [
            "https://i.postimg.cc/2y0ztYW7/1000263193.jpg"]
    },
    {
        id: 17,
        coord: { lat: -23.4485562, lon: -51.9507719 },
        titulo: "Oficina Mott Café",
        responsavel: "Tio Thiago",
        endereco: {
            cidade: "Maringá",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Av. Arquiteto Nildo Ribeiro da Rocha",
            numero: "4164",
            bairro: "Higienópolis",
            cep: "87060-390"
        },
        fotos: [
            "https://i.postimg.cc/y8rp68cc/Whats-App-Image-2026-12-15-at-21-59-00.jpg"]
    },
    {
        id: 18,
        coord: { lat: -24.0290047, lon: -52.01056 },
        titulo: "Placa de Barbosa Ferraz",
        responsavel: "Eduardo França",
        endereco: {
            cidade: "Barbosa Ferraz",
            estado: "Paraná",
            pais: "Brasil",
            rua: "Rua Marechal Deodoro da Fonseca",
            numero: "750",
            bairro: "Centro",
            cep: "86960-000"
        },
        fotos: [
            "https://i.postimg.cc/bv3ZLWCx/Whats-App-Image-2026-12-23-at-21-13-26.jpg"]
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

    new Marker([element.coord.lat, element.coord.lon], { icon: myIcon }).addTo(map).bindPopup(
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

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxpu2dPfCaIltudseQNwDWf4hFeagKCQEbA84BJA41u9h5LOXOStyaS3zp00CkNcpaU/exec";

const form = document.getElementById("form");
const button = document.getElementById("button-submit-form");

let enviando = false;

function setLoading(ativo) {
    enviando = ativo;
    button.disabled = ativo;
    button.classList.toggle("loading", ativo);
    button.setAttribute("aria-busy", ativo);
}

const modalSucesso = document.getElementById("modal-sucesso");

function abrirSucesso() {
    modalSucesso.classList.add("open");
}

function fecharSucesso() {
    modalSucesso.classList.remove("open");
}

function readFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(
            reader.result.split(",")[1]
        );

        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    event.preventDefault();
    if (enviando) return;

    const file = document.getElementById("file-input").files[0];

    // Checagem de informações
    // Arquivo
    if (!file) { return };
    if (file.size > 10 * 1024 * 1024) { return; }

    // Verificar tamanho do nome do responsavel, titulo do adesivo e numero 

    // Verifica se a latitude e longitude
    // if (!validate(tmpMarker.getLatLng.lat, tmpMarker.getLatLng.lng)) {
    //     console.error("Latitude ou Longitude inválido.");
    //     return;
    // }

    setLoading(true);

    try {
        const nonce = crypto.randomUUID();
        const payload = {
            nonce,
            campos: {
                pessoa: document.getElementById("input-nome").value.trim(),
                titulo: document.getElementById("input-titulo").value.trim(),
                numero: document.getElementById("input-numero").value.trim(),
            },
            coord: {
                lat: tmpMarker.getLatLng().lat,
                lng: tmpMarker.getLatLng().lng,
            },
            image: {
                name: file.name,
                type: file.type,
                data: await readFile(file)
            }
        };
        console.log("payload created: ", payload);

        const sendForm = document.createElement("form");

        sendForm.method = "POST";
        sendForm.action = SCRIPT_URL;
        sendForm.target = "submission-frame";

        const input = document.createElement("input");

        input.type = "hidden";
        input.name = "payload";
        input.value = JSON.stringify(payload);

        sendForm.appendChild(input);
        document.body.appendChild(sendForm);

        const currentNonce = payload.nonce;

        // Para receber resposta do servidor
        const handler = (event) => {
            const response = event.data;
            if (!response || response.nonce !== currentNonce) { return; }

            window.removeEventListener("message", handler);
            clearTimeout(timeoutId);
            setLoading(false);

            if (response.success) {
                fecharModal();
                tmpMarker.removeFrom(map);
                resetFormulario();
                abrirSucesso();
            } else {
                alert("Erro: " + response.message);
            }
        };
        window.addEventListener("message", handler);

        const timeoutId = setTimeout(() => {
            window.removeEventListener("message", handler);
            setLoading(false);
            alert("O servidor demorou para responder. Tente novamente.");
        }, 30000);

        sendForm.submit();
        sendForm.remove();

    } catch (error) {
        console.log("Não foi possível processar pedido: " + error);
        button.disabled = false;
    }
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

var tmpMarker = new Marker([0, 0], { icon: myTmpIcon }).bindPopup(
    `
    <div class="card">
        <div class="card-body-tmp">
            <div class="btn-enviar-adesivo btn-abrir-form">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-width="1.5" class="solar solar-add-bold">
                    <path d="M12.0205 3.25C12.4347 3.25005 12.7705 3.58582 12.7705 4V11.25H20C20.4142 11.25 20.75 11.5858 20.75 12C20.75 12.4142 20.4142 12.75 20 12.75H12.7705V20C12.7705 20.4142 12.4347 20.75 12.0205 20.75C11.6063 20.75 11.2705 20.4142 11.2705 20V12.75H4C3.58579 12.75 3.25 12.4142 3.25 12C3.25 11.5858 3.58579 11.25 4 11.25H11.2705V4C11.2705 3.58579 11.6063 3.25 12.0205 3.25Z" fill="currentColor"></path>
                </svg>
                <p>Adicionar adesivo</p>
            </div>
        </div>
    </div>
`, {
    className: 'popup-card-tmp popup-tmp',
    minWidth: 300,
    maxWidth: 300
});

function resetFormulario() {
    document.getElementById("input-nome").value = "";
    document.getElementById("input-titulo").value = "";
    document.getElementById("input-numero").value = "";
    document.getElementById("input-lat").value = tmpMarker.getLatLng().lat;
    document.getElementById("input-long").value = tmpMarker.getLatLng().lng;
    document.getElementById("file-input").value = "";
    atualizarUpload();
}

function onMapClick(e) {
    console.log(e);


    tmpMarker.removeFrom(map);
    tmpMarker.setLatLng([e.latlng.lat, e.latlng.lng]);

    resetFormulario();

    tmpMarker.addTo(map);
}

map.on('click', onMapClick);


const modalForm = document.getElementById('modal-form');

function abrirModal() {
    modalForm.classList.add('open');
}

function fecharModal() {
    modalForm.classList.remove('open');
}

document.addEventListener('click', e => {
    if (e.target.closest('.btn-abrir-form')) {
        abrirModal();
    }
});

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

fileInput.addEventListener('change', () => {
    const MAX_SIZE = 10 * 1024 * 1024;

    fileInput.addEventListener('change', () => {
        const file = fileInput.files[0];

        if (file && file.size > MAX_SIZE) {
            fileInput.value = "";
            fileInput.setCustomValidity('A imagem deve ter no máximo 10 MB.');
            fileInput.reportValidity();
            atualizarUpload();
            return;
        }

        fileInput.setCustomValidity('');
        atualizarUpload();
    });
});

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

document.getElementById("btn-fechar-sucesso").addEventListener("click", fecharSucesso);
document.getElementById("btn-ok-sucesso").addEventListener("click", fecharSucesso);

modalSucesso.addEventListener("click", e => {
    if (e.target === modalSucesso) fecharSucesso();
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") fecharSucesso();
});

function isMobile() {
    if (navigator.userAgentData && typeof navigator.userAgentData.mobile === 'boolean') {
        return navigator.userAgentData.mobile;
    }
    const ua = navigator.userAgent;
    const iPadOS = /Macintosh/i.test(ua) && navigator.maxTouchPoints > 1;
    return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || iPadOS;
}

function videoFallback(container) {
    const { webm, mp4 } = container.dataset;

    const video = document.createElement('video');
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    if (webm) {
        const s = document.createElement('source');
        s.src = webm;
        s.type = 'video/webm';
        video.appendChild(s);
    }
    if (mp4) {
        const s = document.createElement('source');
        s.src = mp4;
        s.type = 'video/mp4';
        video.appendChild(s);
    }

    container.replaceChildren(video);
    video.play().catch(() => { });
}

function iniciarTutorialJxl(container) {
    if (isMobile()) {
        videoFallback(container);
        return;
    }

    const img = new Image();
    img.alt = container.dataset.alt || '';

    img.addEventListener('load', () => {
        if (img.naturalWidth > 0) container.replaceChildren(img);
        else videoFallback(container);
    });
    img.addEventListener('error', () => videoFallback(container));

    img.src = container.dataset.jxl;
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-jxl]').forEach(iniciarTutorialJxl);
});

const modalTutorial = document.getElementById('modal-tutorial');

function fecharTutorial() {
    modalTutorial.classList.remove('open');
    modalTutorial.querySelector('video')?.pause();
}

document.getElementById('btn-fechar-tutorial').addEventListener('click', fecharTutorial);
document.getElementById('btn-ok-tutorial').addEventListener('click', fecharTutorial);

modalTutorial.addEventListener('click', e => {
    if (e.target === modalTutorial) fecharTutorial();
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') fecharTutorial();
});