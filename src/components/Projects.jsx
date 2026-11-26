import { useState } from "react";
function Projects() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="projects" className="section container">
      <h2>Projets</h2>
      <div className="grid projects-grid">
        <article className="card project">
          <img
            src="projet_1_screen.webp"
            alt="Capture du projet 1"
            onClick={() => setSelectedImage("projet_1_screen.webp")}
            style={{ cursor: "zoom-in" }}
          />
          <h3>Projet 1</h3>
          <p>
            <p>
              Création d'un Kanban sur Notion pour organiser les tâches d'un
              projet web (back office, pages, fonctionnalités), avec un suivi
              clair de l'avancement du développement.
            </p>
          </p>
          <div className="project-links">
            <a
              href="https://aeolian-gum-c7c.notion.site/Kanban-Technique-QWENTA-3c26d443162c80a9bee1ff193c323ab7"
              target="_blank"
              rel="noopener noreferrer"
            >
              Voir sur Notion
            </a>
          </div>
        </article>

        <article className="card project">
          <img
            src="projet_js_screen.webp"
            alt="Capture du projet 2"
            onClick={() => setSelectedImage("projet_js_screen.webp")}
            style={{ cursor: "zoom-in" }}
          />
          <h3>Projet 2</h3>
          <p>
            Ce projet est le premier projet JS que j'ai réalisé, permettant de
            mettre en pratique les concepts de base du langage.
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Jej-8574/Projet-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              Code GitHub
            </a>
            <a
              href="https://jej-8574.github.io/Projet-6/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Démo
            </a>
          </div>
        </article>

        <article className="card project">
          <img
            src="projet10_screen.webp"
            alt="Capture du projet 10"
            onClick={() => setSelectedImage("projet10_screen.webp")}
            style={{ cursor: "zoom-in" }}
          />
          <h3>Projet 3</h3>
          <p>
            Création du système de connexion et du tableau de bord utilisateur
            d'une banque en ligne, en React avec Redux, incluant la gestion des
            erreurs, la déconnexion et la modification du profil, en suivant des
            bonnes pratiques d'optimisation (images, composants réutilisables).
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Jej-8574/ArgentBankP10"
              target="_blank"
              rel="noopener noreferrer"
            >
              Code GitHub
            </a>
            <a
              href="https://jej-8574.github.io/ArgentBankP10/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Démo
            </a>
          </div>
        </article>

        <article className="card project">
          <img
            src="projet7_img.webp"
            alt="Capture du projet 7"
            onClick={() => setSelectedImage("projet7_img.webp")}
            style={{ cursor: "zoom-in" }}
          />
          <h3>Projet 4</h3>
          <p>
            Création du front-end d'un site de location d'appartements entre
            particuliers en React, à partir de maquettes Figma, avec une galerie
            photo et des menus déroulants faits sur mesure, sans back-end
            (données en JSON).
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Jej-8574/Projet-7"
              target="_blank"
              rel="noopener noreferrer"
            >
              Code GitHub
            </a>
            <a
              href="https://jej-8574.github.io/Projet-7/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Démo
            </a>
          </div>
        </article>
        <article className="card project">
          <img
            src="projet_pro_screen.webp"
            alt="Capture de mon projet personnel"
            onClick={() => setSelectedImage("projet_pro_screen.webp")}
            style={{ cursor: "zoom-in" }}
          />
          <h3>Projet perso</h3>
          <p>
            Site personnel créé pour les joueurs de Warframe, permettant de
            consulter et composer des "builds" (configurations d'équipement)
            pour les différentes Warframes (personnages du jeu).
          </p>
          <div className="project-links">
            <a
              href="https://github.com/Jej-8574/build-frames"
              target="_blank"
              rel="noopener noreferrer"
            >
              Code GitHub
            </a>
            <a
              href="https://jej-8574.github.io/build-frames/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Démo
            </a>
          </div>
        </article>
      </div>

      {selectedImage && (
        <div
          className="lightbox-overlay"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Aperçu agrandi"
            className="lightbox-image"
          />
          <button
            className="lightbox-close"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>
        </div>
      )}
    </section>
  );
}

export default Projects;
