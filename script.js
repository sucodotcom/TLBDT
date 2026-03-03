// ===============================
// 🎵 MÚSICA
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    const musica = document.getElementById("musica");
    const botaoMusica = document.getElementById("botao-musica");

    if (musica) {
        musica.volume = 0.15; // volume suave
    }

    if (botaoMusica && musica) {
        botaoMusica.addEventListener("click", () => {
            if (musica.paused) {
                musica.play();
                botaoMusica.textContent = "⏸️ Pausar música";
            } else {
                musica.pause();
                botaoMusica.textContent = "🎵 Tocar música";
            }
        });
    }

    // ===============================
    // 💌 MODAL DOS MOMENTOS
    // ===============================
    const momentos = document.querySelectorAll(".momento");
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modal-img");
    const modalTexto = document.getElementById("modal-texto");
    const fechar = document.querySelector(".fechar");

    momentos.forEach((momento) => {
        momento.addEventListener("click", () => {
            const img = momento.querySelector("img");

            if (!img || !modal) return;

            modalImg.src = img.src;
            modalTexto.textContent = img.dataset.texto || "";

            modal.classList.add("ativo");
        });
    });

    // fechar no X
    if (fechar && modal) {
        fechar.addEventListener("click", () => {
            modal.classList.remove("ativo");
        });
    }

    // fechar clicando fora
    if (modal) {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("ativo");
            }
        });
    }

    // ===============================
    // ✨ ANIMAÇÃO AO ROLAR
    // ===============================
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visivel");
                }
            });
        },
        { threshold: 0.2 }
    );

    momentos.forEach((momento) => observer.observe(momento));

    // ===============================
    // ❤️ CORAÇÕES FLUTUANDO
    // ===============================
    const containerCoracoes = document.querySelector(".coracoes");

    function criarCoracao() {
        if (!containerCoracoes) return;

        const coracao = document.createElement("div");
        coracao.classList.add("coracao");
        coracao.textContent = "💖";

        coracao.style.left = Math.random() * 100 + "vw";
        coracao.style.fontSize = 12 + Math.random() * 20 + "px";
        coracao.style.animationDuration = 4 + Math.random() * 4 + "s";

        containerCoracoes.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 8000);
    }

    setInterval(criarCoracao, 500);
});