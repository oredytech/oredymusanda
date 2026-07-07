document.addEventListener('DOMContentLoaded', function() {
    var menuButton = document.querySelector('.menu-mobile');
    var navigationPopup = document.querySelector('.navigation');
    var menuFerme = document.querySelector('.menu-ferme');

    menuButton.addEventListener('click', function() {
        navigationPopup.style.display = 'block';
        menuFerme.style.display = 'block';
        menuButton.style.display = 'none';
    });
    if (menuFerme) {
        menuFerme.addEventListener('click', function(){
            navigationPopup.style.display = 'none';
            menuFerme.style.display = 'none';
            menuButton.style.display = 'block';
        });
    }

    function showStatusMessage(message, isError) {
        var statusDiv = document.createElement('div');
        statusDiv.textContent = message;
        statusDiv.style.position = 'fixed';
        statusDiv.style.top = '20px';
        statusDiv.style.left = '50%';
        statusDiv.style.transform = 'translateX(-50%)';
        statusDiv.style.padding = '12px 18px';
        statusDiv.style.color = '#fff';
        statusDiv.style.backgroundColor = isError ? '#d9534f' : '#28a745';
        statusDiv.style.borderRadius = '5px';
        statusDiv.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
        statusDiv.style.zIndex = 9999;
        document.body.appendChild(statusDiv);
        setTimeout(function() {
            if (statusDiv.parentNode) {
                statusDiv.parentNode.removeChild(statusDiv);
            }
        }, 5000);
    }

    var form = document.querySelector('#formulaire form');
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            var name = document.getElementById('name').value.trim();
            var email = document.getElementById('email').value.trim();
            var message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                showStatusMessage('Veuillez remplir tous les champs avant d\'envoyer le message.', true);
                return;
            }

            var mailTo = 'oredymusanda@gmail.com';
            var subject = encodeURIComponent('Message depuis le formulaire de contact');
            var body = encodeURIComponent(
                'Nom : ' + name + '\n' +
                'Email : ' + email + '\n\n' +
                'Message :\n' + message
            );
            var mailtoUrl = 'mailto:' + mailTo + '?subject=' + subject + '&body=' + body;

            showStatusMessage('Votre message a été envoyé.', false);
            setTimeout(function() {
                window.location.href = mailtoUrl;
            }, 100);
        });
    }
});


