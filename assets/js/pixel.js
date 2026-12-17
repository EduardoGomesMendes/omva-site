/*
  Pixel da Meta, só nas páginas de captação (/comecar/). Nada é carregado antes do "Aceitar".
  Não enviamos nome nem respostas do formulário: só a visita (PageView) e o clique para o WhatsApp (Lead).
*/
(function () {
  var ID = '1717701420148638';
  var CHAVE = 'omva-cookies';
  var ligado = false;

  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) { /* sem armazenamento: vale só nesta visita */ } }

  function ligar() {
    if (ligado) return;
    ligado = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
    (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('set', 'autoConfig', false, ID); // sem coleta automática de botões e campos
    fbq('init', ID);
    fbq('track', 'PageView');
  }

  function aviso() {
    if (document.getElementById('aviso-cookies')) return;
    var caixa = document.createElement('div');
    caixa.id = 'aviso-cookies';
    caixa.setAttribute('role', 'region');
    caixa.setAttribute('aria-label', 'Aviso de cookies');
    caixa.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:50;max-width:560px;margin:0 auto;padding:16px;background:var(--surface);border:1px solid var(--border);border-radius:16px;box-shadow:0 8px 30px rgba(28,25,23,.18)';
    caixa.innerHTML = '<p style="margin:0 0 12px;font-size:14px">Podemos usar cookies da Meta para medir o resultado dos nossos anúncios? A página funciona do mesmo jeito se você recusar. <a href="/privacidade/#cookies">Saiba mais</a></p>' +
      '<div style="display:flex;gap:8px"><button type="button" class="botao botao--secundario botao--compacto" data-v="nao" style="flex:1;justify-content:center">Recusar</button>' +
      '<button type="button" class="botao botao--principal botao--compacto" data-v="sim" style="flex:1;justify-content:center">Aceitar</button></div>';
    caixa.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-v]');
      if (!b) return;
      var antes = ligado;
      gravar(b.getAttribute('data-v'));
      caixa.remove();
      if (b.getAttribute('data-v') === 'sim') { if (window.fbq) fbq('consent', 'grant'); ligar(); }
      else if (antes && window.fbq) fbq('consent', 'revoke');
    });
    document.body.appendChild(caixa);
  }

  // Chamado pelo formulário: registra o Lead e segue para o WhatsApp.
  window.omvaLead = function (codigo, seguir) {
    if (ligado && ler() !== 'nao' && window.fbq) {
      fbq('track', 'Lead', { content_name: codigo });
      setTimeout(seguir, 300);
    } else seguir();
  };

  var botao = document.getElementById('preferencias-cookies');
  if (botao) botao.addEventListener('click', function (ev) { ev.preventDefault(); aviso(); });

  if (navigator.doNotTrack === '1') return;
  if (ler() === 'sim') ligar();
  else if (ler() !== 'nao') aviso();
})();
