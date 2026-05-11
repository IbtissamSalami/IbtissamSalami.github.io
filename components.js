/* ================================================
   components.js — Composants React (JSX / Babel)
   CV Ibtissam Salami — Programmation Web 2
   ================================================ */

/* ------------------------------------------------
   COMPOSANT 1 : ProjectCard
   Affiche une expérience/projet avec :
   - titre, entreprise, période
   - liste de tâches
   - technologies utilisées
   - lien GitHub ou démo
------------------------------------------------ */
function ProjectCard({ title, company, period, tasks, current, technologies, link }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      style={{
        background: hovered ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.06)',
        border: `1px solid ${hovered ? 'rgba(196,149,106,0.6)' : 'rgba(196,149,106,0.25)'}`,
        borderRadius: '4px',
        padding: '35px 40px',
        marginBottom: '20px',
        transition: 'all 0.3s',
        position: 'relative',
        overflow: 'hidden'
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Badge "En cours" */}
      {current && (
        <span style={{
          position: 'absolute', top: '20px', right: '20px',
          background: '#c4956a', color: 'white',
          fontSize: '0.68rem', fontWeight: 600,
          padding: '4px 12px', borderRadius: '2px',
          letterSpacing: '0.1em', textTransform: 'uppercase'
        }}>En cours</span>
      )}

      {/* Période */}
      <p style={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: '#c4956a', fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px' }}>
        {period}
      </p>

      {/* Titre */}
      <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', fontWeight: 400, color: '#f7f3ee', marginBottom: '4px' }}>
        {title}
      </h3>

      {/* Entreprise */}
      <p style={{ fontSize: '0.85rem', color: 'rgba(247,243,238,0.5)', marginBottom: '20px', fontStyle: 'italic' }}>
        {company}
      </p>

      {/* Liste des tâches */}
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '22px' }}>
        {tasks.map((task, i) => (
          <li key={i} style={{ fontSize: '0.87rem', color: 'rgba(247,243,238,0.75)', paddingLeft: '18px', position: 'relative', lineHeight: '1.6' }}>
            <span style={{ position: 'absolute', left: 0, color: '#c4956a' }}>›</span>
            {task}
          </li>
        ))}
      </ul>

      {/* Technologies utilisées */}
      {technologies && technologies.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
          {technologies.map((tech, i) => (
            <span key={i} style={{
              padding: '4px 12px',
              border: '1px solid rgba(196,149,106,0.4)',
              color: '#c4956a',
              fontSize: '0.75rem',
              borderRadius: '2px',
              letterSpacing: '0.06em'
            }}>{tech}</span>
          ))}
        </div>
      )}

      {/* Lien GitHub ou démo */}
      {link && (
        <a href={link} target="_blank" style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          color: '#f7f3ee', fontSize: '0.82rem', textDecoration: 'none',
          borderBottom: '1px solid rgba(196,149,106,0.5)',
          paddingBottom: '2px', transition: 'color 0.3s'
        }}>
          <i className="fab fa-github" style={{ color: '#c4956a' }}></i>
          Voir le projet
        </a>
      )}
    </div>
  );
}

/* ------------------------------------------------
   COMPOSANT 2 : ContactForm
   Formulaire de contact avec validation React + jQuery
------------------------------------------------ */
function ContactForm() {
  const [formData, setFormData] = React.useState({ nom: '', email: '', message: '' });
  const [errors, setErrors]     = React.useState({});
  const [sent, setSent]         = React.useState(false);

  // Validation des champs
  const validate = () => {
    const errs = {};
    if (!formData.nom.trim()) errs.nom = 'Le nom est requis.';
    if (!formData.email.trim()) {
      errs.email = "L'email est requis.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Format email invalide.';
    }
    if (!formData.message.trim()) errs.message = 'Le message est requis.';
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
    } else {
      setErrors({});
      setSent(true);
    }
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '14px 18px',
    border: `1px solid ${errors[field] ? '#e94560' : '#e8ddd0'}`,
    borderRadius: '3px',
    fontFamily: 'DM Sans, sans-serif',
    fontSize: '0.88rem',
    background: '#faf8f5',
    color: '#2c1f17',
    outline: 'none',
    transition: 'border-color 0.3s',
    marginBottom: '5px'
  });

  // Message de succès après envoi
  if (sent) return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <div style={{ fontSize: '3rem', marginBottom: '20px' }}>✉️</div>
      <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2rem', color: '#3d2b1f', marginBottom: '10px' }}>
        Message envoyé !
      </h3>
      <p style={{ color: '#7a6458' }}>Merci pour votre message. Je vous répondrai dans les plus brefs délais.</p>
    </div>
  );

  return (
    <div style={{ maxWidth: '580px' }}>
      {/* Champ Nom */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Votre nom complet"
          value={formData.nom}
          onChange={e => setFormData({...formData, nom: e.target.value})}
          style={inputStyle('nom')}
        />
        {errors.nom && <p style={{ color: '#e94560', fontSize: '0.78rem', marginBottom: '5px' }}>{errors.nom}</p>}
      </div>

      {/* Champ Email */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="email"
          placeholder="Votre adresse email"
          value={formData.email}
          onChange={e => setFormData({...formData, email: e.target.value})}
          style={inputStyle('email')}
        />
        {errors.email && <p style={{ color: '#e94560', fontSize: '0.78rem', marginBottom: '5px' }}>{errors.email}</p>}
      </div>

      {/* Champ Message */}
      <div style={{ marginBottom: '28px' }}>
        <textarea
          placeholder="Votre message..."
          rows={5}
          value={formData.message}
          onChange={e => setFormData({...formData, message: e.target.value})}
          style={{...inputStyle('message'), resize: 'vertical'}}
        />
        {errors.message && <p style={{ color: '#e94560', fontSize: '0.78rem' }}>{errors.message}</p>}
      </div>

      {/* Bouton Envoyer */}
      <button
        onClick={handleSubmit}
        style={{
          background: '#3d2b1f',
          color: '#f7f3ee',
          border: 'none',
          padding: '15px 45px',
          fontSize: '0.85rem',
          fontFamily: 'DM Sans, sans-serif',
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          borderRadius: '3px',
          transition: 'all 0.3s'
        }}
        onMouseEnter={e => e.target.style.background = '#c4956a'}
        onMouseLeave={e => e.target.style.background = '#3d2b1f'}
      >
        Envoyer le message
      </button>
    </div>
  );
}

/* ------------------------------------------------
   COMPOSANT 3 : SkillBar
   Barre de compétence (composant réutilisable)
------------------------------------------------ */
function SkillBar({ name, level }) {
  return (
    <div className="skill-item">
      <div className="skill-label">
        <span className="skill-name">{name}</span>
        <span className="skill-pct">{level}%</span>
      </div>
      <div className="skill-bar">
        <div className="skill-fill" data-level={level}></div>
      </div>
    </div>
  );
}

/* ------------------------------------------------
   DONNÉES : Expériences & Projets
------------------------------------------------ */
const experiencesData = [
  {
    title: "Animatrice Commerciale",
    company: "Marjane",
    period: "07.12.2024 — En cours",
    current: true,
    tasks: [
      "Animation et promotion de produits pour différentes sociétés",
      "Présentation, démonstration et conseil client",
      "Respect des objectifs commerciaux et de l'image de marque"
    ],
    technologies: ["Communication", "Marketing", "Vente directe", "Relation client"],
    link: null
  },
  {
    title: "Assistante Administrative",
    company: "Centre de Formation Passerelle CFO",
    period: "02.08.2024 — 15.10.2024",
    current: false,
    tasks: [
      "Gestion des inscriptions et des dossiers stagiaires",
      "Organisation des plannings et réservation des salles",
      "Accueil physique/téléphonique et communication interne",
      "Soutien administratif et logistique aux formateurs"
    ],
    technologies: ["Bureautique", "Excel", "Word", "Gestion administrative"],
    link: null
  },
  {
    title: "Assistante Gérante",
    company: "Al Jahid Librairie",
    period: "10.08.2021 — 25.08.2022",
    current: false,
    tasks: [
      "Gestion de caisse et inventaire",
      "Achat auprès des fournisseurs",
      "Organisation des fournitures scolaires et bureautiques"
    ],
    technologies: ["Gestion de stock", "Comptabilité", "Relation fournisseurs"],
    link: null
  },
  {
    title: "CV Personnel Interactif",
    company: "Projet Web 2 — L2 Informatique",
    period: "2026",
    current: false,
    tasks: [
      "Conception et développement d'un CV personnel interactif",
      "Intégration de HTML5, CSS3, jQuery et ReactJS",
      "Déploiement sur GitHub Pages"
    ],
    technologies: ["HTML5", "CSS3", "jQuery", "ReactJS", "GitHub Pages"],
    link: "https://github.com/IbtissamSalami/IbtissamSalami.github.io"
  }
];

/* ------------------------------------------------
   RENDU React — Montage des composants dans le DOM
------------------------------------------------ */

// Expériences → utilise ProjectCard
const expRoot = ReactDOM.createRoot(document.getElementById('react-experiences'));
expRoot.render(
  <div>
    {experiencesData.map((exp, i) => (
      <ProjectCard key={i} {...exp} />
    ))}
  </div>
);

// Formulaire Contact → utilise ContactForm
const contactRoot = ReactDOM.createRoot(document.getElementById('react-contact'));
contactRoot.render(<ContactForm />);
