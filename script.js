document.addEventListener("DOMContentLoaded", () => {
    const botaoEntrar = document.getElementById("entrar");
    const btnTexto = document.querySelector(".btn-text");
  
    // Verifica se o GSAP carregou na memória. Se não carregou, ignora as animações dele para não travar o clique.
    if (typeof gsap !== "undefined") {
      // 1. Animação de Entrada com GSAP
      gsap.to("form input, #entrar", {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
      });
  
      // 2. Efeito de Pulsação no Hover com GSAP
      const pulsacao = gsap.to(botaoEntrar, {
        scale: 1.05,
        duration: 0.6,
        yoyo: true,
        repeat: -1,
        ease: "power1.inOut",
        paused: true
      });
  
      botaoEntrar.addEventListener("mouseenter", () => {
        if (!botaoEntrar.classList.contains("loading")) {
          pulsacao.play();
        }
      });
  
      botaoEntrar.addEventListener("mouseleave", () => {
        pulsacao.pause();
        gsap.to(botaoEntrar, { scale: 1, duration: 0.3 });
      });
    } else {
      console.warn("Aviso: GSAP não pôde ser carregado externamente. Rodando em modo de segurança básico.");
    }
  
    // 3. Animação de Carregamento ao Clicar (Sempre vai rodar!)
    if (botaoEntrar && btnTexto) {
      botaoEntrar.addEventListener("click", (event) => {
        event.preventDefault(); // Evita recarregar a tela
  
        // Ativa o estado visual de carregamento
        botaoEntrar.classList.add("loading");
        btnTexto.innerText = "Carregando...";
  
        // Simula o tempo de espera de 3 segundos
        setTimeout(() => {
          botaoEntrar.classList.remove("loading");
          btnTexto.innerText = "Entrar";
        }, 3000);
      });
    }
  });