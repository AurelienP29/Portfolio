/**
 * OCEARION — PAGE CONTACT (Terminal de Communication)
 * - Bouton "Copier l'e-mail" animé avec retour accessible
 * - Validation du formulaire holographique incluant la case RGPD obligatoire
 */

(() => {
  'use strict';

  const initCopyEmail = () => {
    const copyBtn = document.getElementById('copy-email-btn');
    const emailEl = document.getElementById('direct-email-text');
    if (!copyBtn || !emailEl) return;

    const labelSpan = copyBtn.querySelector('span');
    const defaultLabel = labelSpan ? labelSpan.textContent : 'Copier l’e-mail';
    let resetTimer;

    const markCopied = () => {
      copyBtn.classList.add('is-copied');
      if (labelSpan) labelSpan.textContent = 'E-mail copié ✓';
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (labelSpan) labelSpan.textContent = defaultLabel;
      }, 2600);
    };

    copyBtn.addEventListener('click', async () => {
      const email = emailEl.textContent.trim() || 'aurelien.paillard29@gmail.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.setAttribute('readonly', '');
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        markCopied();
      } catch {
        if (labelSpan) labelSpan.textContent = email;
      }
    });
  };

  const initContactForm = () => {
    const form = document.getElementById('terminal-form');
    const feedback = document.getElementById('terminal-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const lastName = form.elements.namedItem('lastName')?.value.trim();
      const firstName = form.elements.namedItem('firstName')?.value.trim();
      const email = form.elements.namedItem('email')?.value.trim();
      const subject = form.elements.namedItem('subject')?.value.trim();
      const message = form.elements.namedItem('message')?.value.trim();
      const rgpd = form.elements.namedItem('rgpd')?.checked;

      if (!lastName || !firstName || !email || !subject || !message) {
        feedback.textContent = 'Veuillez remplir tous les champs obligatoires (Nom, Prénom, E-mail, Objet, Message).';
        feedback.className = 'terminal-feedback terminal-feedback--error';
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedback.textContent = 'Veuillez saisir une adresse e-mail valide.';
        feedback.className = 'terminal-feedback terminal-feedback--error';
        return;
      }

      if (!rgpd) {
        feedback.textContent = 'Merci de cocher la case de consentement RGPD avant d’envoyer votre message.';
        feedback.className = 'terminal-feedback terminal-feedback--error';
        return;
      }

      feedback.textContent =
        'Transmission enregistrée ! Merci pour votre message — je vous répondrai sous 48 h ouvrées. (Mode démo : connectez Formspree ou votre API pour l’envoi réel.)';
      feedback.className = 'terminal-feedback terminal-feedback--success';
      form.reset();
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initCopyEmail();
    initContactForm();
  });
})();
