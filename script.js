const requestForm = document.getElementById('requestForm');

requestForm.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!this.reportValidity()) return;

  const formData = new FormData(this);
  const message = [
    'Bonjour Kigali Student Verification, je souhaite faire une demande.',
    '',
    'Nom du parent/tuteur : ' + formData.get('parent'),
    'Téléphone / WhatsApp : ' + formData.get('phone'),
    'Nom de l’étudiant : ' + formData.get('student'),
    'Université / établissement : ' + (formData.get('university') || 'Non précisé'),
    'Type de demande : ' + formData.get('topic'),
    'Message : ' + formData.get('message'),
    '',
    'Autorisation déclarée : parent/tuteur légal d’un étudiant mineur ou consentement explicite de l’étudiant majeur.'
  ].join('\n');

  const status = document.getElementById('status');
  status.style.display = 'block';
  status.textContent = 'WhatsApp va s’ouvrir avec votre message. Vérifiez les informations, puis appuyez sur « Envoyer ». Votre demande ne sera reçue qu’après cet envoi.';

  const whatsappUrl = 'https://wa.me/250791376557?text=' + encodeURIComponent(message);
  const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

  if (!newWindow) {
    status.innerHTML = 'La fenêtre WhatsApp a été bloquée. <a href="' + whatsappUrl + '" target="_blank" rel="noopener noreferrer">Cliquez ici pour ouvrir WhatsApp</a>.';
  }
});
