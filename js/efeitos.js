/* ==========================================================
   Nós e o Céu - Efeitos com jQuery (2ª entrega)
   1) Rolagem suave nos links internos do menu
   2) Seções que aparecem com fade-in ao entrar na tela
   ========================================================== */
$(function () {

  /* ---------- 1) Rolagem suave ---------- */
  $('a[href^="#"]').on('click', function (evento) {
    const destino = $(this.getAttribute('href'));
    if (destino.length === 0) return;   // link sem destino: deixa o navegador agir
    evento.preventDefault();

    // Fecha o menu "hambúrguer" do celular, se estiver aberto
    const menu = document.getElementById('menuPrincipal');
    if (menu && menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();

    // Anima a rolagem até a seção (descontando a altura do menu fixo)
    $('html, body').animate({ scrollTop: destino.offset().top - 70 }, 600);
  });

  /* ---------- 2) Fade-in das seções ---------- */
  const blocos = $('.painel, .sem-caixa').css('opacity', 0);   // começam invisíveis

  function revelar() {
    const limite = $(window).scrollTop() + $(window).height() - 60;
    blocos.each(function () {
      const bloco = $(this);
      // Se o bloco já entrou na tela e ainda não apareceu, anima a opacidade até 1
      if (!bloco.data('visto') && bloco.offset().top < limite) {
        bloco.data('visto', true).animate({ opacity: 1 }, 700);
      }
    });
  }

  $(window).on('scroll resize', revelar);
  revelar();
});
