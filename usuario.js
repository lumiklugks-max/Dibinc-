// =====================================================================
// Dibincá - Foto de perfil e saída da conta (usado nas páginas da loja)
// ---------------------------------------------------------------------
// - Coloca a foto do Google no ícone do topo e na aba lateral.
// - Quem entrou por e-mail/senha (sem foto) ganha um círculo com a inicial.
// - "Sair da Conta" desloga do site E do Firebase.
// =====================================================================
import { auth } from "./firebase-config.js";
import { signOut } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

const FOTO_VISITANTE = 'https://lh3.googleusercontent.com/a/default-user=s40-c';

// Cria uma imagem redonda com a inicial do nome (ex.: "L"), na cor da loja
function avatarComInicial(nome) {
    const letra = (nome || '?').trim().charAt(0).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">
        <rect width="80" height="80" rx="40" fill="#bc6c25"/>
        <text x="50%" y="54%" font-family="Segoe UI, Arial" font-size="38" font-weight="700"
              fill="#fff" text-anchor="middle" dominant-baseline="middle">${letra}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function atualizarFotoPerfil() {
    let usuario = null;
    try {
        usuario = JSON.parse(localStorage.getItem('dibinca_logged_user') || 'null');
    } catch (e) {
        usuario = null;
    }

    let foto = FOTO_VISITANTE;
    if (usuario) {
        foto = (usuario.foto && usuario.foto.trim() !== '')
            ? usuario.foto.trim()
            : avatarComInicial(usuario.nome);
    }

    document.querySelectorAll('.user-avatar-btn, .sidebar-header img').forEach(img => {
        img.src = foto;
        img.referrerPolicy = 'no-referrer'; // necessário para fotos do Google carregarem
        img.onerror = () => {
            img.onerror = null;
            img.src = usuario ? avatarComInicial(usuario.nome) : FOTO_VISITANTE;
        };
    });
}

window.atualizarFotoPerfil = atualizarFotoPerfil;

// Saída completa: limpa o site e encerra a sessão do Firebase
window.fazerLogoutGeral = async function () {
    try { await signOut(auth); } catch (e) { console.error(e); }
    localStorage.removeItem('dibinca_logged_user');
    atualizarFotoPerfil();
    window.location.href = 'index.html';
};

atualizarFotoPerfil();
window.addEventListener('DOMContentLoaded', atualizarFotoPerfil);
