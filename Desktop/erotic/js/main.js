document.addEventListener('DOMContentLoaded', function(){
  const year = new Date().getFullYear();
  const yEl = document.getElementById('year');
  if(yEl) yEl.textContent = year;

  const cta = document.getElementById('cta-btn');
  cta && cta.addEventListener('click', function(){
    // Link padrão Kiwify - substitua pelo link do seu produto
    // Exemplo de link Kiwify: https://kiwify.com.br/product/SEU_ID_AQUI
    const checkoutUrl = 'https://kiwify.com.br/product/SEU_ID_AQUI';
    // Redireciona para o checkout em nova aba
    window.open(checkoutUrl, '_blank');
  });
});
