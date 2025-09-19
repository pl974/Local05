import { jsPDF } from 'jspdf';

// Types pour les documents
export interface DocumentTemplate {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'general' | 'pricing' | 'educational' | 'marketing';
}

// Couleurs Le Local 05 (format RGB pour jsPDF)
const colors = {
  primary: [2, 132, 199],      // #0284c7
  creative: [34, 197, 94],     // #22c55e
  dynamic: [236, 72, 153],     // #ec4899
  solar: [234, 179, 8],        // #eab308
  vitality: [249, 115, 22],    // #f97316
  white: [255, 255, 255],
  black: [0, 0, 0],
  gray: {
    900: [17, 24, 39],         // #111827
    800: [31, 41, 55],         // #1f2937
    700: [55, 65, 81],         // #374151
    600: [75, 85, 99],         // #4b5563
    500: [107, 114, 128],      // #6b7280
    400: [156, 163, 175],      // #9ca3af
    300: [209, 213, 219],      // #d1d5db
    200: [229, 231, 235],      // #e5e7eb
    100: [243, 244, 246],      // #f3f4f6
    50: [249, 250, 251]        // #f9fafb
  }
};

// Fonctions utilitaires pour le design

// Marges de sécurité pour éviter les coupures
const MARGIN_BOTTOM = 40; // Espace réservé pour le footer
const PAGE_HEIGHT = 297; // A4 height in mm
const SAFE_ZONE_HEIGHT = PAGE_HEIGHT - MARGIN_BOTTOM;

function setColor(pdf: jsPDF, colorArray: number[], type: 'fill' | 'text' | 'draw' = 'text') {
  if (type === 'fill') {
    pdf.setFillColor(colorArray[0], colorArray[1], colorArray[2]);
  } else if (type === 'text') {
    pdf.setTextColor(colorArray[0], colorArray[1], colorArray[2]);
  } else if (type === 'draw') {
    pdf.setDrawColor(colorArray[0], colorArray[1], colorArray[2]);
  }
}

// Fonction pour vérifier si on a assez d'espace avant d'ajouter du contenu
function checkPageSpace(pdf: jsPDF, currentY: number, requiredHeight: number): number {
  if (currentY + requiredHeight > SAFE_ZONE_HEIGHT) {
    pdf.addPage();
    return 20; // Nouvelle position Y au début de la page
  }
  return currentY;
}

// Fonction pour ajouter un footer sécurisé (désactivée)
function addSafeFooter(pdf: jsPDF) {
  // Footer supprimé car il se superpose avec les autres éléments
  // addModernFooter(pdf);
}

function addWrappedText(pdf: jsPDF, text: string, x: number, y: number, maxWidth: number, lineHeight: number = 6, align: 'left' | 'center' | 'right' = 'left') {
  const lines = pdf.splitTextToSize(text, maxWidth);
  let currentY = y;

  lines.forEach((line: string) => {
    if (align === 'center') {
      pdf.text(line, x + maxWidth / 2, currentY, { align: 'center' });
    } else if (align === 'right') {
      pdf.text(line, x + maxWidth, currentY, { align: 'right' });
    } else {
      pdf.text(line, x, currentY);
    }
    currentY += lineHeight;
  });

  return currentY;
}

function addModernHeader(pdf: jsPDF, title: string, subtitle?: string) {
  const pageWidth = pdf.internal.pageSize.width;

  // Bannière colorée en haut
  setColor(pdf, colors.primary, 'fill');
  pdf.rect(0, 0, pageWidth, 40, 'F');

  // Dégradé simulé avec des rectangles
  setColor(pdf, colors.creative, 'fill');
  pdf.rect(pageWidth * 0.7, 0, pageWidth * 0.3, 40, 'F');

  // Logo/Icône simulé
  setColor(pdf, colors.white, 'fill');
  pdf.rect(20, 8, 24, 24, 'F');
  setColor(pdf, colors.primary, 'fill');
  pdf.rect(22, 10, 20, 20, 'F');

  // Texte du logo
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  setColor(pdf, colors.white, 'text');
  pdf.text('05', 32, 22, { align: 'center' });

  // Titre principal
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  setColor(pdf, colors.white, 'text');
  pdf.text('Le Local 05', 50, 18);

  // Sous-titre
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(12);
  pdf.text('Tiers-lieu innovant au cœur du Buëch', 50, 28);

  // Titre du document
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(24);
  setColor(pdf, colors.gray[900], 'text');
  pdf.text(title, 20, 65);

  if (subtitle) {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(14);
    setColor(pdf, colors.gray[600], 'text');
    pdf.text(subtitle, 20, 75);
    return 90;
  }

  return 80;
}

function addModernFooter(pdf: jsPDF) {
  const pageHeight = pdf.internal.pageSize.height;
  const pageWidth = pdf.internal.pageSize.width;

  // Ligne décorative
  setColor(pdf, colors.primary, 'fill');
  pdf.rect(0, pageHeight - 30, pageWidth, 2, 'F');

  // Informations de contact - section gauche
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  setColor(pdf, colors.gray[700], 'text');
  pdf.text('Le Local 05', 20, pageHeight - 20);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  setColor(pdf, colors.gray[600], 'text');
  pdf.text('Au cœur du Buëch, Hautes-Alpes', 20, pageHeight - 15);
  pdf.text('contact@lelocal05.fr • 04 XX XX XX XX', 20, pageHeight - 10);

  // Section droite
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  setColor(pdf, colors.gray[500], 'text');
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  pdf.text(`Document généré le ${currentDate}`, pageWidth - 20, pageHeight - 15, { align: 'right' });
  pdf.text('www.lelocal05.fr', pageWidth - 20, pageHeight - 10, { align: 'right' });
}

function addSectionTitle(pdf: jsPDF, title: string, y: number, color: number[] = colors.primary) {
  const pageWidth = pdf.internal.pageSize.width;

  // Bandeau coloré
  setColor(pdf, color, 'fill');
  pdf.rect(20, y - 5, pageWidth - 40, 12, 'F');

  // Titre en blanc
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.white, 'text');
  pdf.text(title, 25, y + 3);

  return y + 20;
}

function addInfoBox(pdf: jsPDF, title: string, content: string, x: number, y: number, width: number, color: number[] = colors.gray[100]) {
  // Fond coloré
  setColor(pdf, color, 'fill');
  pdf.rect(x, y, width, 25, 'F');

  // Bordure
  setColor(pdf, colors.gray[300], 'draw');
  pdf.rect(x, y, width, 25, 'S');

  // Titre
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11);
  setColor(pdf, colors.gray[800], 'text');
  pdf.text(title, x + 5, y + 8);

  // Contenu
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  setColor(pdf, colors.gray[700], 'text');
  addWrappedText(pdf, content, x + 5, y + 14, width - 10, 4);

  return y + 30;
}

// 1. Brochure générale de présentation - VERSION PREMIUM
export function generateGeneralBrochure(): jsPDF {
  const pdf = new jsPDF();
  let yPos = addModernHeader(pdf, 'Brochure Générale', 'Découvrez le tiers-lieu rural le plus innovant des Hautes-Alpes');

  // Citation d'accroche avec fond coloré
  setColor(pdf, colors.creative, 'fill');
  pdf.rect(20, yPos, 170, 25, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(16);
  setColor(pdf, colors.white, 'text');
  addWrappedText(pdf, '"Créez, Partagez, Innovez au cœur du Buëch"', 25, yPos + 8, 160, 6, 'center');

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  addWrappedText(pdf, 'Notre vision : démocratiser l\'accès aux nouvelles technologies en milieu rural', 25, yPos + 18, 160, 5, 'center');
  yPos += 35;

  // Section "Qui sommes-nous ?"
  yPos = addSectionTitle(pdf, '>> QUI SOMMES-NOUS ?', yPos, colors.primary);

  const presentation = `Le Local 05 est né en 2024 d'une ambition forte : créer un espace polyvalent et innovant en plein cœur du Buëch. Notre tiers-lieu répond aux besoins identifiés sur notre territoire rural : offrir un espace de travail moderne pour lutter contre l'isolement, proposer un accès aux nouvelles technologies de fabrication, et favoriser la transmission de savoirs entre générations.

Avec 25 membres actifs et plus de 10 événements soutenus depuis notre ouverture, nous sommes devenus un véritable catalyseur d'innovation locale.`;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  setColor(pdf, colors.gray[700], 'text');
  yPos = addWrappedText(pdf, presentation, 25, yPos, 160, 5.5) + 10;

  // Nos chiffres clés - Encadrés colorés
  yPos = addSectionTitle(pdf, '* NOS CHIFFRES CLES', yPos, colors.solar);

  const stats = [
    { number: '25+', label: 'Membres actifs', color: colors.primary },
    { number: '10', label: 'Imprimantes 3D', color: colors.creative },
    { number: '40€', label: 'Adhésion/an', color: colors.dynamic },
    { number: '100%', label: 'Satisfaction', color: colors.vitality }
  ];

  let xPos = 25;
  stats.forEach((stat, index) => {
    setColor(pdf, stat.color, 'fill');
    pdf.rect(xPos, yPos, 35, 20, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(16);
    setColor(pdf, colors.white, 'text');
    pdf.text(stat.number, xPos + 17.5, yPos + 8, { align: 'center' });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    pdf.text(stat.label, xPos + 17.5, yPos + 15, { align: 'center' });

    xPos += 40;
  });
  yPos += 30;

  // Nos services détaillés
  yPos = addSectionTitle(pdf, '+ NOS SERVICES', yPos, colors.creative);

  const services = [
    {
      name: 'COWORKING',
      description: 'Espace de travail moderne de 8 places avec connexion fibre, café/thé gratuits et prêt de matériel informatique.',
      details: 'Ouvert 8h-17h • Accès membres 24h/7j • Écrans disponibles • Rangement personnel',
      price: 'À partir de 8€/demi-journée',
      color: colors.primary
    },
    {
      name: 'FABLAB',
      description: 'Laboratoire de fabrication numérique équipé des dernières technologies.',
      details: '10 imprimantes 3D (9 S1 Mini + 1 X1 Carbon 4 couleurs) • 2 graveurs laser 20W • Formation incluse',
      price: 'À partir de 1€/heure + matière',
      color: colors.creative
    },
    {
      name: 'IMPRESSION PRO',
      description: 'Service d\'impression haute qualité avec l\'EPSON 16600 jusqu\'au format A3.',
      details: 'Qualité artistique • Reproductions d\'art • Supports entrepreneurs • Flyers événements',
      price: 'À partir de 5cts/page A4',
      color: colors.dynamic
    },
    {
      name: 'SÉRIGRAPHIE',
      description: 'Atelier textile avec équipement X-Tool et peintures écologiques.',
      details: 'Technique pochoir • Série de 30+ pièces • T-shirts fournis • Séchoir électrique',
      price: 'À partir de 30€/demi-journée',
      color: colors.vitality
    }
  ];

  services.forEach(service => {
    // Vérifier l'espace nécessaire pour le service (environ 35-40mm)
    yPos = checkPageSpace(pdf, yPos, 40);

    // En-tête du service
    setColor(pdf, service.color, 'fill');
    pdf.rect(25, yPos, 160, 12, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    setColor(pdf, colors.white, 'text');
    pdf.text(service.name, 30, yPos + 8);

    // Prix en haut à droite
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    pdf.text(service.price, 180, yPos + 8, { align: 'right' });

    yPos += 15;

    // Description
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    setColor(pdf, colors.gray[800], 'text');
    yPos = addWrappedText(pdf, service.description, 30, yPos, 155, 5) + 3;

    // Détails techniques
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[600], 'text');
    yPos = addWrappedText(pdf, service.details, 30, yPos, 155, 4.5) + 8;
  });

  // Vérifier l'espace nécessaire pour la section impact (environ 60mm)
  yPos = checkPageSpace(pdf, yPos, 60);

  // Section Impact territorial
  yPos = addSectionTitle(pdf, '# NOTRE IMPACT TERRITORIAL', yPos, colors.dynamic);

  const impacts = [
    'Soutien à l\'entrepreneuriat : 5 jeunes entrepreneurs accompagnés',
    'Valorisation artistique : 6 artistes locaux soutenus',
    'Éducation numérique : Interventions dans 5 établissements scolaires',
    'Événements culturels : Partenariats ArgFest, Fête de la caisse à savon...',
    'Innovation sociale : Création du jeu "Ludicomte" avec la crèche locale'
  ];

  impacts.forEach(impact => {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    setColor(pdf, colors.gray[700], 'text');
    pdf.text('✓', 30, yPos);
    yPos = addWrappedText(pdf, impact, 40, yPos, 145, 6) + 2;
  });

  yPos += 10;

  // Section Adhésion
  yPos = addSectionTitle(pdf, '@ DEVENIR MEMBRE', yPos, colors.solar);

  // Box adhésion
  setColor(pdf, colors.solar, 'fill');
  pdf.rect(25, yPos, 160, 35, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  setColor(pdf, colors.white, 'text');
  pdf.text('40€ / AN', 105, yPos + 12, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  const avantages = [
    '✓ Formation sur une machine offerte',
    '✓ Objet 3D personnalisé inclus',
    '✓ Accès à tous les équipements',
    '✓ Adhésion famille (enfants inclus)'
  ];

  let yAvantage = yPos + 18;
  avantages.forEach(avantage => {
    pdf.text(avantage, 30, yAvantage);
    yAvantage += 4.5;
  });

  yPos += 45;

  // Informations pratiques
  yPos = addSectionTitle(pdf, '! INFORMATIONS PRATIQUES', yPos, colors.vitality);

  const infos = [
    {
      title: 'HORAIRES',
      content: 'Coworking : 8h-17h tous les jours\nAccès membres permanents : 24h/7j avec clé'
    },
    {
      title: 'LOCALISATION',
      content: 'Au cœur du Buëch\nHautes-Alpes (05)\nAccès facile et parking gratuit'
    },
    {
      title: 'CONTACT',
      content: 'Email : contact@lelocal05.fr\nTéléphone : 04 XX XX XX XX\nSite web : www.lelocal05.fr'
    }
  ];

  let xInfo = 25;
  infos.forEach(info => {
    addInfoBox(pdf, info.title, info.content, xInfo, yPos, 50);
    xInfo += 55;
  });

  yPos += 35;

  // Call to action final
  setColor(pdf, colors.primary, 'fill');
  pdf.rect(25, yPos, 160, 20, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.white, 'text');
  pdf.text('Rejoignez-nous dès aujourd\'hui !', 105, yPos + 8, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.text('Contactez-nous pour une visite gratuite et découvrez votre futur espace de travail.', 105, yPos + 15, { align: 'center' });

  // Footer supprimé pour éviter les superpositions
  // addSafeFooter(pdf);
  return pdf;
}

// 2. Grille tarifaire PREMIUM - Version complète et détaillée
export function generatePricingSheet(): jsPDF {
  const pdf = new jsPDF();
  let yPos = addModernHeader(pdf, 'Grille Tarifaire Complète', 'Tous nos tarifs transparents et accessibles');

  // Introduction tarifaire
  setColor(pdf, colors.gray[50], 'fill');
  pdf.rect(20, yPos, 170, 20, 'F');
  setColor(pdf, colors.gray[300], 'draw');
  pdf.rect(20, yPos, 170, 20, 'S');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  setColor(pdf, colors.primary, 'text');
  pdf.text('! Adhésion obligatoire : 40€/an', 25, yPos + 8);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  setColor(pdf, colors.gray[600], 'text');
  pdf.text('Inclut : formation machine + objet 3D offert + accès famille', 25, yPos + 15);
  yPos += 30;

  // 1. COWORKING - Section premium
  yPos = addSectionTitle(pdf, '>> COWORKING - ESPACE DE TRAVAIL MODERNE', yPos, colors.primary);

  // Description détaillée du service
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  setColor(pdf, colors.gray[700], 'text');
  const coworkingDesc = 'Notre espace coworking offre un environnement de travail professionnel et convivial. Conçu pour les télétravailleurs, entrepreneurs et étudiants, il combine productivité et bien-être.';
  yPos = addWrappedText(pdf, coworkingDesc, 25, yPos, 160, 6) + 10;

  // Caractéristiques détaillées
  yPos = addSectionTitle(pdf, 'CARACTERISTIQUES DE L\'ESPACE', yPos, colors.primary);

  const caracteristiques = [
    '• 8 postes de travail ergonomiques avec éclairage LED',
    '• Connexion fibre très haut débit (1 Gbit/s)',
    '• Écrans externes 24" disponibles sur demande',
    '• Espace détente avec café et thé à volonté',
    '• Rangements personnels sécurisés pour abonnements',
    '• Salle de réunion modulable (réservation)',
    '• Imprimante/scanner en libre accès',
    '• Climatisation et chauffage automatiques'
  ];

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  setColor(pdf, colors.gray[700], 'text');
  caracteristiques.forEach(item => {
    pdf.text(item, 25, yPos);
    yPos += 6;
  });
  yPos += 10;

  // Tableau tarifaire coworking
  const coworkingTarifs = [
    { service: 'Demi-journée (4h)', price: '8€', detail: 'Idéal pour rendez-vous clients, réunions ponctuelles' },
    { service: 'Journée complète (8h)', price: '12€', detail: 'Télétravail optimal, projets concentrés' },
    { service: 'Abonnement mensuel', price: '120€', detail: 'Accès illimité + rangement personnel sécurisé' },
    { service: 'Accès membre permanent', price: 'Inclus', detail: 'Clé d\'accès 24h/7j + réservation prioritaire' },
    { service: 'Domiciliation postale', price: '25€/mois', detail: 'Adresse professionnelle + réexpédition courrier' },
    { service: 'Salle de réunion', price: '15€/h', detail: 'Jusqu\'\u00e0 6 personnes, écran et vidéoprojecteur' }
  ];

  coworkingTarifs.forEach((tarif, index) => {
    // Vérifier l'espace nécessaire pour chaque ligne du tableau (12mm)
    yPos = checkPageSpace(pdf, yPos, 12);

    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 12, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    setColor(pdf, colors.gray[800], 'text');
    pdf.text(tarif.service, 30, yPos + 5);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    setColor(pdf, colors.primary, 'text');
    pdf.text(tarif.price, 180, yPos + 5, { align: 'right' });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[600], 'text');
    pdf.text(tarif.detail, 30, yPos + 9);

    yPos += 12;
  });

  yPos += 15;

  // ===== NOUVELLE PAGE POUR FABLAB =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Grille Tarifaire - FabLab', 'Fabrication numérique et technologies avancées');

  // 2. FABLAB - Section détaillée
  yPos = addSectionTitle(pdf, '+ FABLAB - FABRICATION NUMERIQUE', yPos, colors.creative);

  // Sous-section Impression 3D
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  setColor(pdf, colors.creative, 'text');
  pdf.text('Impression 3D', 25, yPos);
  yPos += 8;

  const impression3DTarifs = [
    { service: 'S1 Mini (standard)', specs: 'Volume : 18×18×18cm', price: '1,00€/h', material: '+ filament' },
    { service: 'X1 Carbon (semi-pro)', specs: 'Volume : 25×25×25cm + AMS 4 couleurs', price: '1,50€/h', material: '+ filament' },
    { service: 'Filament PLA standard', specs: 'Bobine 1kg', price: '15€', material: 'ou 1,20€/100g' },
    { service: 'Filament spécialisé', specs: 'PETG, ABS, TPU', price: '20-25€', material: 'ou 1,50€/100g' }
  ];

  impression3DTarifs.forEach((tarif, index) => {
    // Vérifier l'espace nécessaire pour chaque ligne du tableau (15mm)
    yPos = checkPageSpace(pdf, yPos, 15);

    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 15, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.gray[800], 'text');
    pdf.text(tarif.service, 30, yPos + 5);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[600], 'text');
    pdf.text(tarif.specs, 30, yPos + 9);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.creative, 'text');
    pdf.text(tarif.price, 150, yPos + 5);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    setColor(pdf, colors.gray[500], 'text');
    pdf.text(tarif.material, 150, yPos + 10);

    yPos += 15;
  });

  yPos += 15;

  // ===== NOUVELLE PAGE POUR GRAVURE LASER =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Grille Tarifaire - Gravure Laser', 'Découpe et gravure de précision');

  // Sous-section Gravure Laser
  yPos = addSectionTitle(pdf, 'GRAVURE & DECOUPE LASER', yPos, colors.creative);

  const laserTarifs = [
    { service: 'Gravure laser X-Tool D1 Pro', specs: '20W - Surface 40×40cm', price: '7€/h', material: 'Matériau inclus' },
    { service: 'Découpe bois', specs: 'Épaisseur max 4-5mm', price: '7€/h', material: 'Bois fourni' },
    { service: 'Gravure personnalisée', specs: 'Objets clients', price: '7€/h', material: 'Support client' }
  ];

  laserTarifs.forEach((tarif, index) => {
    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 12, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.gray[800], 'text');
    pdf.text(tarif.service, 30, yPos + 4);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[600], 'text');
    pdf.text(tarif.specs, 30, yPos + 8);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.creative, 'text');
    pdf.text(tarif.price, 180, yPos + 6, { align: 'right' });

    yPos += 12;
  });

  // ===== NOUVELLE PAGE POUR SÉRIGRAPHIE =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Grille Tarifaire - Sérigraphie', 'Impression textile en série');

  // 3. SÉRIGRAPHIE - Section complète
  yPos = addSectionTitle(pdf, '* SERIGRAPHIE - IMPRESSION TEXTILE', yPos, colors.dynamic);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  setColor(pdf, colors.gray[700], 'text');
  const serigraphieDesc = 'Technique pochoir avec équipement X-Tool, peintures écologiques et séchoir électrique. Idéal pour séries de 30+ pièces.';
  yPos = addWrappedText(pdf, serigraphieDesc, 25, yPos, 160, 5) + 8;

  const serigraphieTarifs = [
    { service: 'Location atelier demi-journée', specs: 'Équipement complet + formation', price: '30€', detail: '4h d\'utilisation' },
    { service: 'Location atelier journée', specs: 'Équipement complet + formation', price: '50€', detail: '8h d\'utilisation' },
    { service: 'T-shirt blanc fourni', specs: '100% coton, tailles S à XXL', price: '4€/unité', detail: 'Qualité premium' },
    { service: 'Toile préparée (Janette)', specs: 'Motif transféré sur cadre', price: '40€', detail: 'Réutilisable' },
    { service: 'Peinture textile écologique', specs: 'Pot 250ml ou à l\'impression', price: '5€ pot', detail: '0,50€/impression' }
  ];

  serigraphieTarifs.forEach((tarif, index) => {
    // Vérifier l'espace nécessaire pour chaque ligne du tableau (15mm)
    yPos = checkPageSpace(pdf, yPos, 15);

    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 15, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.gray[800], 'text');
    pdf.text(tarif.service, 30, yPos + 5);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[600], 'text');
    pdf.text(tarif.specs, 30, yPos + 9);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.dynamic, 'text');
    pdf.text(tarif.price, 150, yPos + 5);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    setColor(pdf, colors.gray[500], 'text');
    pdf.text(tarif.detail, 150, yPos + 10);

    yPos += 15;
  });

  yPos += 15;

  // ===== NOUVELLE PAGE POUR IMPRESSION PROFESSIONNELLE =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Grille Tarifaire - Impression', 'Services d\'impression haute qualité');

  // 4. IMPRESSION PROFESSIONNELLE
  yPos = addSectionTitle(pdf, '# IMPRESSION PROFESSIONNELLE', yPos, colors.vitality);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  setColor(pdf, colors.gray[700], 'text');
  const impressionDesc = 'EPSON 16600 avec réservoirs rechargeables. Qualité artistique jusqu\'au format A3. Parfait pour reproductions d\'art et supports entrepreneurs.';
  yPos = addWrappedText(pdf, impressionDesc, 25, yPos, 160, 5) + 8;

  const impressionTarifs = [
    { service: 'A4 Noir & Blanc', specs: 'Qualité standard', price: '0,05€', detail: 'Économique' },
    { service: 'A4 Couleur', specs: 'Qualité standard', price: '0,10€', detail: 'Usage courant' },
    { service: 'A3 Couleur', specs: 'Qualité standard', price: '0,20€', detail: 'Affiches, plans' },
    { service: 'A4 Haute Qualité', specs: 'Qualité artistique', price: '0,30€', detail: 'Reproductions art' },
    { service: 'A3 Haute Qualité', specs: 'Qualité artistique', price: '0,60€', detail: 'Œuvres grand format' }
  ];

  impressionTarifs.forEach((tarif, index) => {
    // Vérifier l'espace nécessaire pour chaque ligne du tableau (12mm)
    yPos = checkPageSpace(pdf, yPos, 12);

    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 12, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.gray[800], 'text');
    pdf.text(tarif.service, 30, yPos + 4);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[600], 'text');
    pdf.text(tarif.specs, 30, yPos + 8);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.vitality, 'text');
    pdf.text(tarif.price, 150, yPos + 4);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8);
    setColor(pdf, colors.gray[500], 'text');
    pdf.text(tarif.detail, 150, yPos + 8);

    yPos += 12;
  });

  yPos += 20;

  // ===== NOUVELLE PAGE POUR CONDITIONS =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Conditions & Avantages', 'Modalités et bénéfices de l\'adhésion');

  // Section Conditions et avantages
  yPos = addSectionTitle(pdf, '& CONDITIONS & AVANTAGES', yPos, colors.solar);

  const conditions = [
    '✓ Adhésion annuelle obligatoire : 40€ (famille incluse)',
    '✓ Formation gratuite sur toutes les machines',
    '✓ Objet 3D personnalisé offert à l\'adhésion',
    '✓ Tarifs dégressifs pour les séries importantes',
    '✓ Accompagnement technique inclus',
    '✓ Accès prioritaire pour les membres permanents',
    '✓ Réductions événements et ateliers spéciaux'
  ];

  conditions.forEach(condition => {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    setColor(pdf, colors.gray[700], 'text');
    yPos = addWrappedText(pdf, condition, 25, yPos, 160, 6) + 2;
  });

  yPos += 10;

  // Call to action
  setColor(pdf, colors.primary, 'fill');
  pdf.rect(25, yPos, 160, 20, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.white, 'text');
  pdf.text('Devis personnalisé sur demande', 105, yPos + 8, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.text('Contactez-nous pour des projets spéciaux ou des volumes importants', 105, yPos + 15, { align: 'center' });

  // Footer supprimé pour éviter les superpositions
  // addSafeFooter(pdf);
  return pdf;
}

// 3. Flyer événementiel PREMIUM
export function generateEventFlyer(): jsPDF {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.width;

  // En-tête spectaculaire avec dégradé
  setColor(pdf, colors.primary, 'fill');
  pdf.rect(0, 0, pageWidth, 80, 'F');

  // Dégradé simulé
  setColor(pdf, colors.creative, 'fill');
  pdf.rect(0, 40, pageWidth, 40, 'F');

  setColor(pdf, colors.dynamic, 'fill');
  pdf.rect(0, 60, pageWidth, 20, 'F');

  // Titre événement
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(32);
  setColor(pdf, colors.white, 'text');
  pdf.text('JOURNÉE', 105, 20, { align: 'center' });
  pdf.text('PORTES OUVERTES', 105, 35, { align: 'center' });

  // Logo stylisé
  setColor(pdf, colors.white, 'fill');
  pdf.circle(105, 55, 15, 'F');
  setColor(pdf, colors.primary, 'fill');
  pdf.circle(105, 55, 12, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.white, 'text');
  pdf.text('05', 105, 58, { align: 'center' });

  // Date et heure en évidence
  setColor(pdf, colors.solar, 'fill');
  pdf.rect(20, 90, 170, 25, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(20);
  setColor(pdf, colors.gray[900], 'text');
  pdf.text('SAMEDI 15 MARS 2025', 105, 100, { align: 'center' });
  pdf.setFontSize(16);
  pdf.text('14h00 - 18h00', 105, 110, { align: 'center' });

  let yPos = 125;

  // Section "Découvrez"
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  setColor(pdf, colors.primary, 'text');
  pdf.text('DECOUVREZ EN EXCLUSIVITE', 105, yPos, { align: 'center' });
  yPos += 15;

  // Programme en colonnes
  const programmeLeft = [
    '> Visite guidee complete',
    '+ Demonstrations impression 3D',
    '* Atelier serigraphie express',
    '# Initiation gravure laser'
  ];

  const programmeRight = [
    '& Presentation coworking',
    '= Rencontre avec les membres',
    '~ Cafe & networking',
    '! Cadeaux & surprises'
  ];

  let yLeft = yPos;
  let yRight = yPos;

  programmeLeft.forEach(item => {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    setColor(pdf, colors.creative, 'text');
    pdf.text(item, 25, yLeft);
    yLeft += 10;
  });

  programmeRight.forEach(item => {
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    setColor(pdf, colors.dynamic, 'text');
    pdf.text(item, 115, yRight);
    yRight += 10;
  });

  yPos += 50;

  // Offre spéciale
  setColor(pdf, colors.vitality, 'fill');
  pdf.rect(20, yPos, 170, 30, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(16);
  setColor(pdf, colors.white, 'text');
  pdf.text('*** OFFRE EXCEPTIONNELLE ***', 105, yPos + 10, { align: 'center' });

  pdf.setFontSize(14);
  pdf.text('ADHÉSION GRATUITE', 105, yPos + 18, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  pdf.text('pour toute inscription le jour même !', 105, yPos + 25, { align: 'center' });

  yPos += 40;

  // Informations pratiques
  setColor(pdf, colors.gray[100], 'fill');
  pdf.rect(20, yPos, 170, 35, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.gray[800], 'text');
  pdf.text('>> INFORMATIONS PRATIQUES', 105, yPos + 10, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  setColor(pdf, colors.gray[700], 'text');
  pdf.text('Le Local 05 • Au cœur du Buëch, Hautes-Alpes', 105, yPos + 18, { align: 'center' });
  pdf.text('Entrée libre • Parking gratuit • Accessible à tous', 105, yPos + 25, { align: 'center' });
  pdf.text('Renseignements : contact@lelocal05.fr • 04 XX XX XX XX', 105, yPos + 32, { align: 'center' });

  yPos += 45;

  // Call to action final
  setColor(pdf, colors.primary, 'fill');
  pdf.rect(20, yPos, 170, 25, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  setColor(pdf, colors.white, 'text');
  pdf.text('VENEZ NOMBREUX !', 105, yPos + 8, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(12);
  pdf.text('Créez, Partagez, Innovez au cœur du Buëch', 105, yPos + 18, { align: 'center' });

  return pdf;
}

// 4. Kit pédagogique PREMIUM - Interventions en établissements
export function generateEducationalKit(): jsPDF {
  const pdf = new jsPDF();
  let yPos = addModernHeader(pdf, 'Kit Pédagogique', 'Interventions scolaires et animations éducatives');

  // Section mission avec design amélioré
  setColor(pdf, colors.creative, 'fill');
  pdf.rect(20, yPos, 170, 35, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  setColor(pdf, colors.white, 'text');
  pdf.text('NOS INTERVENTIONS EDUCATIVES', 105, yPos + 12, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(12);
  pdf.text('Découverte des nouvelles technologies', 105, yPos + 20, { align: 'center' });
  pdf.text('Animations adaptées à tous les niveaux scolaires', 105, yPos + 27, { align: 'center' });

  yPos += 45;

  // Section bénéfices pour l'établissement
  yPos = addSectionTitle(pdf, '+ BENEFICES POUR VOTRE ETABLISSEMENT', yPos, colors.primary);

  const benefices = [
    '✓ Sensibilisation concrète aux métiers du numérique',
    '✓ Découverte pratique de technologies innovantes',
    '✓ Stimulation de la créativité et de l\'innovation',
    '✓ Complément idéal aux programmes scolaires',
    '✓ Intervention clé en main avec matériel fourni',
    '✓ Animateurs expérimentés et pédagogues'
  ];

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  setColor(pdf, colors.gray[700], 'text');
  benefices.forEach(benefice => {
    pdf.text(benefice, 25, yPos);
    yPos += 7;
  });

  yPos += 10;

  // ===== NOUVELLE PAGE POUR OBJECTIFS =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Objectifs Pédagogiques', 'Comptences et savoir-faire développés');

  // Objectifs détaillés
  yPos = addSectionTitle(pdf, '>> OBJECTIFS PEDAGOGIQUES DETAILLES', yPos, colors.primary);

  const objectifsDetailles = [
    {
      titre: 'Découverte Technologique',
      contenu: 'Familiarisation avec l\'impression 3D, la gravure laser et la sérigraphie. Comprendre le fonctionnement des machines et leurs applications.'
    },
    {
      titre: 'Développement Spatial',
      contenu: 'Maîtrise des concepts 3D (axes X, Y, Z), design et modélisation. Passage du concept 2D à la réalisation 3D.'
    },
    {
      titre: 'Créativité & Innovation',
      contenu: 'Stimuler l\'imagination, résoudre des problèmes concrets, concevoir des solutions originales.'
    },
    {
      titre: 'Éco-responsabilité',
      contenu: 'Sensibilisation à l\'économie circulaire, au recyclage des matériaux et à la production locale.'
    },
    {
      titre: 'Collaboration',
      contenu: 'Travail en équipe, partage des compétences, communication autour d\'un projet commun.'
    }
  ];

  objectifsDetailles.forEach((obj, index) => {
    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 20, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    setColor(pdf, colors.primary, 'text');
    pdf.text(obj.titre, 30, yPos + 6);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[700], 'text');
    addWrappedText(pdf, obj.contenu, 30, yPos + 11, 150, 4);

    yPos += 20;
  });

  yPos += 10;

  // ===== NOUVELLE PAGE POUR ATELIERS =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Ateliers Proposés', 'Programme détaillé de nos interventions');

  // Introduction aux ateliers
  setColor(pdf, colors.creative, 'fill');
  pdf.rect(20, yPos, 170, 20, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.white, 'text');
  pdf.text('3 ATELIERS ADAPTES A CHAQUE NIVEAU', 105, yPos + 8, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.text('Du CE2 au Bac+2 - Interventions modulables selon vos besoins', 105, yPos + 15, { align: 'center' });

  yPos += 30;

  // Ateliers détaillés
  yPos = addSectionTitle(pdf, '+ ATELIERS PROPOSES', yPos, colors.creative);

  const ateliersDetailles = [
    {
      titre: 'Atelier Impression 3D',
      duree: '2h00',
      niveau: 'CM1 → Terminale',
      programme: [
        'Introduction concepts 3D et modélisation',
        'Démonstration impression en direct',
        'Chaque élève repart avec son objet personnalisé',
        'Comprendre : matières, supports, applications',
        'Métiers du numérique et perspectives'
      ],
      materiel: 'Imprimante 3D portable + 1 objet/élève',
      pedagogie: 'Démonstration interactive + réalisation'
    },
    {
      titre: 'Atelier Gravure Laser',
      duree: '1h30',
      niveau: 'CE2 → Terminale',
      programme: [
        'Présentation technologie laser',
        'Création design sur tablette/ordinateur',
        'Gravure en direct devant les élèves',
        'Chacun repart avec sa création',
        'Sécurité et applications industrielles'
      ],
      materiel: 'Graveur portable + supports bois + créations',
      pedagogie: 'Conception individuelle + réalisation collective'
    },
    {
      titre: 'Atelier Numérique Créatif',
      duree: '1h30',
      niveau: '6ème → Terminale',
      programme: [
        'Panorama technologies de fabrication',
        'Design thinking et créativité',
        'Prototypage et innovation',
        'Écologie et fabrication locale',
        'Métiers d\'avenir et formations'
      ],
      materiel: 'Présentation interactive + échantillons',
      pedagogie: 'Conférence participative + découverte'
    }
  ];

  ateliersDetailles.forEach((atelier, index) => {
    // Nouvelle page pour chaque atelier (meilleure lisibilité)
    if (index > 0) {
      pdf.addPage();
      yPos = addModernHeader(pdf, `Atelier ${index + 1}`, atelier.titre);
    }

    // En-tête atelier amélioré
    setColor(pdf, colors.creative, 'fill');
    pdf.rect(20, yPos, 170, 25, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(16);
    setColor(pdf, colors.white, 'text');
    pdf.text(atelier.titre, 105, yPos + 10, { align: 'center' });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(12);
    pdf.text(`Durée : ${atelier.duree} | Niveaux : ${atelier.niveau}`, 105, yPos + 18, { align: 'center' });

    yPos += 35;

    // Programme détaillé
    yPos = addSectionTitle(pdf, 'PROGRAMME DE L\'ATELIER', yPos, colors.primary);

    atelier.programme.forEach((item, itemIndex) => {
      setColor(pdf, itemIndex % 2 === 0 ? colors.gray[50] : colors.white, 'fill');
      pdf.rect(25, yPos, 160, 8, 'F');

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(11);
      setColor(pdf, colors.gray[800], 'text');
      pdf.text(`${itemIndex + 1}.`, 30, yPos + 5);
      addWrappedText(pdf, item, 40, yPos + 5, 140, 5);
      yPos += 8;
    });

    yPos += 10;

    // Matériel et méthode en sections séparées
    yPos = addSectionTitle(pdf, 'MATERIEL FOURNI', yPos, colors.dynamic);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    setColor(pdf, colors.gray[700], 'text');
    yPos = addWrappedText(pdf, atelier.materiel, 25, yPos, 160, 6) + 10;

    yPos = addSectionTitle(pdf, 'METHODOLOGIE PEDAGOGIQUE', yPos, colors.vitality);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(11);
    setColor(pdf, colors.gray[700], 'text');
    yPos = addWrappedText(pdf, atelier.pedagogie, 25, yPos, 160, 6) + 15;
  });

  // ===== NOUVELLE PAGE POUR INFORMATIONS PRATIQUES =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Informations Pratiques', 'Organisation et modalités d\'intervention');

  // Informations pratiques complètes
  yPos = addSectionTitle(pdf, '! INFORMATIONS PRATIQUES', yPos, colors.vitality);

  const infosPratiques = [
    {
      titre: 'INTERVENTION SUR SITE',
      details: [
        'L\'animateur se déplace dans votre établissement',
        'Matériel transporté et installé sur place',
        'Salle de classe standard suffisante',
        'Prises électriques nécessaires (220V)'
      ]
    },
    {
      titre: 'GROUPES & ORGANISATION',
      details: [
        'Effectif : 1 classe (25-30 élèves maximum)',
        'Encadrement : animateur + enseignant(e) présent(e)',
        'Créneaux : matinée (9h-12h) ou après-midi (14h-17h)',
        'Planification à prévoir 2 semaines à l\'avance'
      ]
    },
    {
      titre: 'ADAPTATION PEDAGOGIQUE',
      details: [
        'Primaire : Découverte ludique et manipulations',
        'Collège : Projets concrets et réflexion métiers',
        'Lycée : Approfondissement technique et orientation',
        'Contenu adapté au programme scolaire'
      ]
    }
  ];

  // Affichage amélioré des informations pratiques
  infosPratiques.forEach((section, index) => {
    yPos = addSectionTitle(pdf, section.titre, yPos, colors.vitality);

    section.details.forEach(detail => {
      setColor(pdf, colors.gray[50], 'fill');
      pdf.rect(25, yPos, 160, 8, 'F');

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      setColor(pdf, colors.gray[700], 'text');
      pdf.text('✓', 30, yPos + 5);
      addWrappedText(pdf, detail, 40, yPos + 5, 140, 5);
      yPos += 8;
    });
    yPos += 10;
  });

  // ===== NOUVELLE PAGE POUR TARIFICATION =====
  pdf.addPage();
  yPos = addModernHeader(pdf, 'Tarification & Réservation', 'Modalités financières et prise de contact');

  // Tarification détaillée
  yPos = addSectionTitle(pdf, '$ GRILLE TARIFAIRE INTERVENTIONS', yPos, colors.solar);

  const tarifsDetailles = [
    { duree: 'Intervention 1h30', public: 'Primaire (1 classe)', tarif: '120€', inclus: 'Animation + matériel + déplacement 30km' },
    { duree: 'Intervention 2h00', public: 'Collège/Lycée (1 classe)', tarif: '150€', inclus: 'Animation + matériel + objets à emporter' },
    { duree: 'Demi-journée', public: 'Plusieurs classes', tarif: '280€', inclus: '2-3 ateliers + matériel complet' },
    { duree: 'Journée complète', public: 'Etablissement entier', tarif: '450€', inclus: 'Programme sur mesure + expo' }
  ];

  tarifsDetailles.forEach((tarif, index) => {
    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 20, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    setColor(pdf, colors.gray[800], 'text');
    pdf.text(tarif.duree, 30, yPos + 6);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    setColor(pdf, colors.solar, 'text');
    pdf.text(tarif.tarif, 180, yPos + 6, { align: 'right' });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[600], 'text');
    pdf.text(tarif.public, 30, yPos + 11);
    addWrappedText(pdf, `Inclus : ${tarif.inclus}`, 30, yPos + 16, 120, 4);

    yPos += 20;
  });

  yPos += 15;

  // Conditions spéciales
  yPos = addSectionTitle(pdf, 'CONDITIONS SPECIALES', yPos, colors.creative);

  const conditionsSpeciales = [
    'Frais de déplacement inclus jusqu\'à 50km du Local 05',
    'Réduction de 15% pour 3 interventions ou plus',
    'Tarifs préférentiels pour les établissements partenaires',
    'Devis gratuit et personnalisé sous 48h',
    'Possibilité d\'adaptation du programme selon vos besoins'
  ];

  conditionsSpeciales.forEach(condition => {
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    setColor(pdf, colors.gray[700], 'text');
    pdf.text('✓', 30, yPos);
    addWrappedText(pdf, condition, 40, yPos, 145, 5);
    yPos += 7;
  });

  yPos += 10;

  // Contact et réservation amélioré
  yPos = addSectionTitle(pdf, 'RESERVATION & CONTACT', yPos, colors.primary);

  setColor(pdf, colors.primary, 'fill');
  pdf.rect(25, yPos, 160, 35, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(16);
  setColor(pdf, colors.white, 'text');
  pdf.text('PRENEZ CONTACT DÈS MAINTENANT', 105, yPos + 10, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(12);
  pdf.text('📧 contact@lelocal05.fr', 105, yPos + 18, { align: 'center' });
  pdf.text('📞 04 XX XX XX XX', 105, yPos + 24, { align: 'center' });
  pdf.text('⏱️ Réponse garantie sous 48h', 105, yPos + 30, { align: 'center' });

  yPos += 45;

  // Processus de réservation
  yPos = addSectionTitle(pdf, 'PROCESSUS DE RESERVATION', yPos, colors.dynamic);

  const etapesReservation = [
    '1. Premier contact : Présentation de votre projet et besoins',
    '2. Devis personnalisé : Proposition adaptée à vos contraintes',
    '3. Planification : Choix des dates et créneaux',
    '4. Confirmation : Validation définitive et préparation',
    '5. Intervention : Animation sur site avec matériel fourni'
  ];

  etapesReservation.forEach((etape, index) => {
    setColor(pdf, index % 2 === 0 ? colors.gray[50] : colors.white, 'fill');
    pdf.rect(25, yPos, 160, 8, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.dynamic, 'text');
    pdf.text(etape.split(':')[0], 30, yPos + 5);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(10);
    setColor(pdf, colors.gray[700], 'text');
    pdf.text(etape.split(':')[1], 70, yPos + 5);

    yPos += 8;
  });

  // Message final
  yPos += 15;
  setColor(pdf, colors.creative, 'fill');
  pdf.rect(25, yPos, 160, 15, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  setColor(pdf, colors.white, 'text');
  pdf.text('Ensemble, éveillons la curiosité de demain !', 105, yPos + 9, { align: 'center' });

  // Footer supprimé pour éviter les superpositions
  // addSafeFooter(pdf);
  return pdf;
}

// 5. Guide FabLab PREMIUM - Guide complet d'utilisation
export function generateFabLabGuide(): jsPDF {
  const pdf = new jsPDF();
  let yPos = addModernHeader(pdf, 'Guide Complet du FabLab', 'Votre manuel pour maîtriser tous nos équipements');

  // Avertissement sécurité en rouge
  setColor(pdf, [220, 38, 38], 'fill');
  pdf.rect(20, yPos, 170, 35, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(16);
  setColor(pdf, colors.white, 'text');
  pdf.text('SECURITE AVANT TOUT', 105, yPos + 10, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  const securiteRapide = [
    '* Lunettes obligatoires pour gravure laser',
    '* Nettoyage obligatoire apres utilisation',
    '* Jamais seul sur les machines',
    '* En cas de doute, DEMANDEZ DE L\'AIDE'
  ];

  let ySec = yPos + 18;
  securiteRapide.forEach(regle => {
    pdf.text(regle, 25, ySec);
    ySec += 4;
  });

  yPos += 45;

  // Section équipements détaillée
  yPos = addSectionTitle(pdf, '+ EQUIPEMENTS DISPONIBLES', yPos, colors.primary);

  // IMPRESSION 3D - Section détaillée
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.creative, 'text');
  pdf.text('1. PARC IMPRESSION 3D', 25, yPos);
  yPos += 10;

  const imprimantes = [
    {
      modele: 'Bambu Lab S1 Mini (×9)',
      specs: 'Volume : 18×18×18cm • Vitesse élevée • Fiable',
      utilisation: 'Projets standards, prototypage rapide, objets du quotidien',
      tarif: '1,00€/heure',
      filaments: 'PLA, PETG, ABS'
    },
    {
      modele: 'Bambu Lab X1 Carbon (×1)',
      specs: 'Volume : 25×25×25cm • AMS 4 couleurs • Semi-pro',
      utilisation: 'Projets complexes, multi-couleurs, finition premium',
      tarif: '1,50€/heure',
      filaments: 'Tous types + supports solubles'
    }
  ];

  imprimantes.forEach((imp, index) => {
    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 25, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    setColor(pdf, colors.gray[800], 'text');
    pdf.text(imp.modele, 30, yPos + 5);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    setColor(pdf, colors.creative, 'text');
    pdf.text(imp.tarif, 180, yPos + 5, { align: 'right' });

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[600], 'text');
    addWrappedText(pdf, imp.specs, 30, yPos + 10, 120, 4);
    addWrappedText(pdf, `Usage : ${imp.utilisation}`, 30, yPos + 14, 120, 4);
    addWrappedText(pdf, `Filaments : ${imp.filaments}`, 30, yPos + 18, 120, 4);

    yPos += 25;
  });

  yPos += 10;

  // GRAVURE LASER
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.dynamic, 'text');
  pdf.text('2. GRAVURE & DÉCOUPE LASER', 25, yPos);
  yPos += 10;

  const lasers = [
    {
      modele: 'X-Tool D1 Pro 20W (×2)',
      surface: 'Zone de travail : 40×40cm extensible',
      capacites: [
        'Gravure : Bois, cuir, plastique, métal (surface)',
        'Découpe : Bois 4-5mm, carton, tissu, cuir fin',
        'Précision : 0.1mm • Vitesse variable'
      ],
      securite: 'Enceinte fermée + évacuation fumées + lunettes obligatoires',
      tarif: '7€/heure',
      materiaux: 'Bois, carton fournis • Matériaux clients acceptés'
    }
  ];

  setColor(pdf, colors.gray[50], 'fill');
  pdf.rect(25, yPos, 160, 35, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11);
  setColor(pdf, colors.gray[800], 'text');
  pdf.text(lasers[0].modele, 30, yPos + 5);

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  setColor(pdf, colors.dynamic, 'text');
  pdf.text(lasers[0].tarif, 180, yPos + 5, { align: 'right' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  setColor(pdf, colors.gray[600], 'text');
  pdf.text(lasers[0].surface, 30, yPos + 10);

  let yLaser = yPos + 14;
  lasers[0].capacites.forEach(cap => {
    pdf.text(`• ${cap}`, 30, yLaser);
    yLaser += 4;
  });

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  setColor(pdf, [220, 38, 38], 'text');
  pdf.text(`Sécurité : ${lasers[0].securite}`, 30, yPos + 30);

  yPos += 45;

  // SÉRIGRAPHIE
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.vitality, 'text');
  pdf.text('3. ATELIER SÉRIGRAPHIE', 25, yPos);
  yPos += 10;

  setColor(pdf, colors.gray[50], 'fill');
  pdf.rect(25, yPos, 160, 30, 'F');

  const serigraphieInfo = [
    'Cadre Janette réutilisable • Raclettes professionnelles',
    'Peintures textiles écologiques • Séchoir électrique',
    'Idéal pour séries 30+ • Production jusqu\'à 50 pièces/jour',
    'Formation incluse • Technique pochoir expliquée'
  ];

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  setColor(pdf, colors.gray[700], 'text');
  let ySeri = yPos + 5;
  serigraphieInfo.forEach(info => {
    pdf.text(`• ${info}`, 30, ySeri);
    ySeri += 5;
  });

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  setColor(pdf, colors.vitality, 'text');
  pdf.text('30€/demi-journée • 50€/journée + consommables', 180, yPos + 25, { align: 'right' });

  yPos += 40;

  // Vérifier l'espace nécessaire pour les procédures (environ 120mm)
  yPos = checkPageSpace(pdf, yPos, 120);

  // PROCÉDURES D'UTILISATION
  yPos = addSectionTitle(pdf, '>> PROCEDURES D\'UTILISATION', yPos, colors.primary);

  const procedures = [
    {
      etape: '1. ADHÉSION PRÉALABLE',
      detail: 'Adhésion annuelle 40€ obligatoire • Accès famille inclus • Formation offerte',
      action: 'Se présenter avec une pièce d\'identité'
    },
    {
      etape: '2. FORMATION INITIALE',
      detail: 'Formation obligatoire sur chaque type de machine • Durée 30min à 1h',
      action: 'Programmer sa formation à l\'adhésion'
    },
    {
      etape: '3. RÉSERVATION',
      detail: 'Réservation conseillée • Email ou téléphone • Créneaux de 2h minimum',
      action: 'contact@lelocal05.fr ou 04 XX XX XX XX'
    },
    {
      etape: '4. UTILISATION',
      detail: 'Arrivée 10min avant • Vérification matériel • Assistance disponible',
      action: 'Respecter les consignes de sécurité'
    },
    {
      etape: '5. FIN DE SESSION',
      detail: 'Nettoyage obligatoire • Rangement • Paiement à l\'utilisation',
      action: 'Laisser propre pour le suivant'
    }
  ];

  procedures.forEach((proc, index) => {
    // Vérifier l'espace nécessaire pour chaque procédure (18mm)
    yPos = checkPageSpace(pdf, yPos, 18);

    const bgColor = index % 2 === 0 ? colors.gray[50] : colors.white;
    setColor(pdf, bgColor, 'fill');
    pdf.rect(25, yPos, 160, 18, 'F');

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    setColor(pdf, colors.primary, 'text');
    pdf.text(proc.etape, 30, yPos + 5);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    setColor(pdf, colors.gray[700], 'text');
    addWrappedText(pdf, proc.detail, 30, yPos + 10, 120, 4);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8);
    setColor(pdf, colors.creative, 'text');
    addWrappedText(pdf, proc.action, 30, yPos + 14, 120, 3);

    yPos += 18;
  });

  yPos += 15;

  // BONNES PRATIQUES
  yPos = addSectionTitle(pdf, 'BONNES PRATIQUES', yPos, colors.creative);

  const bonnesPratiques = [
    {
      categorie: 'PRÉPARATION',
      conseils: [
        'Préparer ses fichiers à l\'avance (STL, SVG, DXF)',
        'Vérifier la compatibilité des matériaux',
        'Estimer le temps nécessaire',
        'Apporter ses propres consommables si souhaité'
      ]
    },
    {
      categorie: 'PENDANT L\'UTILISATION',
      conseils: [
        'Ne jamais laisser une machine sans surveillance',
        'Demander de l\'aide en cas de problème',
        'Respecter les autres utilisateurs',
        'Noter les anomalies dans le carnet'
      ]
    },
    {
      categorie: 'APRÈS UTILISATION',
      conseils: [
        'Nettoyer son poste de travail',
        'Ranger les outils utilisés',
        'Éteindre les machines si dernière utilisation',
        'Jeter les déchets dans les bacs appropriés'
      ]
    }
  ];

  bonnesPratiques.forEach(section => {
    // Vérifier l'espace nécessaire pour une section de bonnes pratiques (environ 30mm)
    yPos = checkPageSpace(pdf, yPos, 30);

    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    setColor(pdf, colors.creative, 'text');
    pdf.text(section.categorie, 25, yPos);
    yPos += 8;

    section.conseils.forEach(conseil => {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      setColor(pdf, colors.gray[700], 'text');
      pdf.text(`• ${conseil}`, 30, yPos);
      yPos += 5;
    });
    yPos += 5;
  });

  // Contact et assistance
  yPos += 10;
  setColor(pdf, colors.primary, 'fill');
  pdf.rect(25, yPos, 160, 25, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  setColor(pdf, colors.white, 'text');
  pdf.text('* SOS ASSISTANCE & CONTACT', 105, yPos + 8, { align: 'center' });

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  pdf.text('En cas de problème : demander immédiatement de l\'aide', 105, yPos + 16, { align: 'center' });
  pdf.text('Contact : contact@lelocal05.fr • 04 XX XX XX XX', 105, yPos + 22, { align: 'center' });

  // Footer supprimé pour éviter les superpositions
  // addSafeFooter(pdf);
  return pdf;
}

// Liste de tous les documents disponibles
export const AVAILABLE_DOCUMENTS: DocumentTemplate[] = [
  {
    id: 'general-brochure',
    title: 'Brochure Générale',
    description: 'Présentation complète du Local 05, ses services et son offre',
    icon: 'book-open',
    category: 'general'
  },
  {
    id: 'pricing-sheet',
    title: 'Grille Tarifaire',
    description: 'Tous les tarifs détaillés par service (coworking, FabLab, impression)',
    icon: 'calculator',
    category: 'pricing'
  },
  {
    id: 'event-flyer',
    title: 'Flyer Portes Ouvertes',
    description: 'Flyer événementiel pour les journées portes ouvertes',
    icon: 'calendar-days',
    category: 'marketing'
  },
  {
    id: 'educational-kit',
    title: 'Kit Pédagogique',
    description: 'Guide pour les interventions scolaires et ateliers éducatifs',
    icon: 'academic-cap',
    category: 'educational'
  },
  {
    id: 'fablab-guide',
    title: 'Guide FabLab',
    description: 'Mode d\'emploi et règles d\'utilisation des équipements',
    icon: 'cog-6-tooth',
    category: 'general'
  }
];

// Fonction principale pour générer un document
export function generateDocument(documentId: string): jsPDF | null {
  switch (documentId) {
    case 'general-brochure':
      return generateGeneralBrochure();
    case 'pricing-sheet':
      return generatePricingSheet();
    case 'event-flyer':
      return generateEventFlyer();
    case 'educational-kit':
      return generateEducationalKit();
    case 'fablab-guide':
      return generateFabLabGuide();
    default:
      return null;
  }
}

// Fonction pour télécharger un document
export function downloadDocument(documentId: string, filename?: string) {
  const pdf = generateDocument(documentId);
  if (pdf) {
    const document = AVAILABLE_DOCUMENTS.find(d => d.id === documentId);
    const finalFilename = filename || `LeLocal05_${document?.title.replace(/\s+/g, '_')}.pdf`;
    pdf.save(finalFilename);
  }
}