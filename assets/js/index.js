// document.addEventListener("DOMContentLoaded", () => {
//   // // Sélectionne le conteneur principal
//   // const app = document.getElementById("app");

//   // // Fonction pour charger le contenu d'une page
//   // const loadPage = (pageName) => {
//   //   // Utilise la fonction fetch pour récupérer le contenu du fichier
//   //   fetch(`assets/pages/${pageName}.html`)
//   //     .then((response) => {
//   //       // Vérifie si la requête a réussi
//   //       if (!response.ok) {
//   //         throw new Error("La page n'a pas pu être chargée.");
//   //       }
//   //       // Convertit la réponse en texte
//   //       return response.text();
//   //     })
//   //     .then((html) => {
//   //       // Insère le contenu HTML dans le conteneur principal
//   //       app.innerHTML = html;
//   //     })
//   //     .catch((error) => {
//   //       // Gère les erreurs si le fichier n'est pas trouvé
//   //       console.error("Erreur lors du chargement de la page :", error);
//   //       app.innerHTML = `<p>Oups, la page n'existe pas !</p>`;
//   //     });
//   // };


// });

document.addEventListener("DOMContentLoaded", () => {
  const app = document.getElementById("app");

  const handleNavigation = (event) => {
    event.preventDefault();
    const pageName = event.target.getAttribute("href").substring(1);
    loadPage(pageName);
  };

  const attachEventListeners = () => {
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", handleNavigation);
    });

    // NOUVEAU : Gère la soumission du formulaire
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (event) => {
        event.preventDefault(); // Empêche le rechargement de la page

        const formMessage = document.getElementById("form-message");
        const formData = new FormData(contactForm); // Récupère les données du formulaire

        // Envoie les données au script PHP
        fetch("send_email.php", {
          method: "POST",
          body: formData,
        })
          .then((response) => response.json())
          .then((result) => {
            // Affiche le message de succès ou d'erreur
            formMessage.textContent = result.message;
            formMessage.className =
              result.status === "success" ? "success" : "error";
            if (result.status === "success") {
              contactForm.reset(); // Réinitialise le formulaire
            }
          })
          .catch((error) => {
            console.error("Erreur lors de l'envoi du formulaire :", error);
            formMessage.textContent =
              "Erreur technique. Veuillez réessayer plus tard.";
            formMessage.className = "error";
          });
      });
    }
  };

  const loadPage = (pageName) => {
    fetch(`assets/pages/${pageName}.html`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("La page n'a pas pu être chargée.");
        }
        return response.text();
      })
      .then((html) => {
        app.innerHTML = html;
        attachEventListeners();
      })
      .catch((error) => {
        console.error("Erreur lors du chargement de la page :", error);
        app.innerHTML = `<p>Oups, la page n'existe pas !</p>`;
      });
  };

  loadPage("projets");
});
// Étape 1 : On récupère tous les liens de la barre de navigation
const navLinks = document.querySelectorAll('.nav-link');

// Étape 2 : On parcourt chaque lien pour ajouter un écouteur d'événement 'click'
navLinks.forEach(link => {
  link.addEventListener('click', function(event) {
    // Empêche le comportement par défaut (rechargement de la page)
    event.preventDefault();

    // Étape 3 : On retire la classe 'active' de l'élément qui l'a actuellement
    // On parcourt à nouveau tous les liens et on enlève la classe 'active'
    navLinks.forEach(item => {
      item.classList.remove('active');
    });

    // Étape 4 : On ajoute la classe 'active' à l'élément sur lequel on vient de cliquer
    this.classList.add('active');

    // Pourrait être utilisé pour rediriger l'utilisateur vers une nouvelle page si nécessaire
    // window.location.href = this.href;
  });
});