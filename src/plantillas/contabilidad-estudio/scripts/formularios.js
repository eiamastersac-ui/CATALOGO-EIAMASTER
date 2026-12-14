// @ts-nocheck

const enviar = () => new Promise((ok) => setTimeout(ok, 600));

const MENSAJES = {
  valueMissing: 'Completa este campo.',
  typeMismatch: 'Escribe un correo válido, por ejemplo nombre@empresa.pe.',
};

function marcar(campo) {
  const caja = campo.closest('.st-campo');
  caja.querySelector('.st-mal-t')?.remove();
  const bien = campo.validity.valid;
  campo.classList.toggle('st-mal', !bien);
  campo.setAttribute('aria-invalid', String(!bien));
  campo.removeAttribute('aria-describedby');
  if (bien) return true;
  const aviso = document.createElement('span');
  aviso.className = 'st-mal-t';
  aviso.id = `${campo.name}-aviso-${Math.round(performance.now())}`;
  aviso.textContent =
    campo.type === 'checkbox'
      ? 'Marca la casilla para continuar.'
      : campo.validity.typeMismatch
        ? MENSAJES.typeMismatch
        : MENSAJES.valueMissing;
  campo.setAttribute('aria-describedby', aviso.id);
  caja.append(aviso);
  return false;
}

for (const form of document.querySelectorAll('[data-formulario]')) {
  const respuesta = form.querySelector('.st-respuesta');
  const campos = [...form.querySelectorAll('input:not([type=submit]),select,textarea')];
  for (const c of campos) c.addEventListener('input', () => c.classList.contains('st-mal') && marcar(c));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const malos = campos.filter((c) => !marcar(c));
    form.classList.toggle('is-mal', malos.length > 0);
    form.classList.remove('is-ok');
    respuesta.hidden = false;
    if (malos.length) {
      respuesta.textContent = 'Revisa los campos marcados.';
      malos[0].focus();
      return;
    }
    const boton = form.querySelector('.st-enviar');
    boton.disabled = true;
    form.classList.add('is-enviando');
    respuesta.textContent = 'Enviando…';
    await enviar(new FormData(form));
    boton.disabled = false;
    form.classList.remove('is-enviando');
    form.classList.add('is-ok');
    respuesta.textContent = form.dataset.gracias;
    form.reset();
    form.dispatchEvent(new CustomEvent('st:enviado', { bubbles: true }));
  });
}
