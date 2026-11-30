// 1. Barra de progresso de leitura e botão "Voltar ao topo"
window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progresso = (scrollTop / scrollHeight) * 100;

    document.getElementById('progress-bar').style.width = progresso + '%';

    const btnTopo = document.getElementById('btn-topo');
    if (scrollTop > 250) {
        btnTopo.classList.add('show');
    } else {
        btnTopo.classList.remove('show');
    }
});

function voltarAoTopo() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. Animação de entrada suave das seções (IntersectionObserver)
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(section => {
    observer.observe(section);
});

// 3. Expandir ou recolher os cartões dos Pilares
function toggleCard(cardElement) {
    cardElement.classList.toggle('active');
}

// 4. Filtrar linhas da tabela de metas
function filtrarTabela(categoria, botaoClicado) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    botaoClicado.classList.add('active');

    const linhas = document.querySelectorAll('#tabela-corpo tr');
    linhas.forEach(linha => {
        if (categoria === 'todos' || linha.getAttribute('data-categoria') === categoria) {
            linha.style.display = '';
        } else {
            linha.style.display = 'none';
        }
    });
}

// 5. Contador de caracteres e validação do formulário
const inputMensagem = document.getElementById('mensagem');
const contador = document.getElementById('contador');

inputMensagem.addEventListener('input', () => {
    contador.textContent = inputMensagem.value.length;
});

const form = document.getElementById('form-contato');
form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');

    let valido = true;

    // Validação do nome
    if (nome.value.trim().length < 3) {
        nome.parentElement.classList.add('invalid');
        valido = false;
    } else {
        nome.parentElement.classList.remove('invalid');
    }

    // Validação do e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        email.parentElement.classList.add('invalid');
        valido = false;
    } else {
        email.parentElement.classList.remove('invalid');
    }

    // Validação da mensagem
    if (mensagem.value.trim().length < 10) {
        mensagem.parentElement.classList.add('invalid');
        valido = false;
    } else {
        mensagem.parentElement.classList.remove('invalid');
    }

    // Exibe mensagem de sucesso se tudo estiver correto
    if (valido) {
        document.getElementById('nome-usuario').textContent = nome.value.trim();
        form.classList.add('hidden');
        document.getElementById('mensagem-sucesso').classList.remove('hidden');
    }
});

function resetarFormulario() {
    form.reset();
    contador.textContent = '0';
    form.classList.remove('hidden');
    document.getElementById('mensagem-sucesso').classList.add('hidden');
}