export interface Article {
    id: string
    slug: string
    title: string
    excerpt: string
    content: string
    category: ArticleCategory
    author: Author
    publishedAt: string
    readingTime: number
    tags: string[]
    featured: boolean
    coverColor: string // gradient for placeholder
}

export interface Author {
    name: string
    role: string
    avatar: string // initials for placeholder
}

export interface ArticleCategory {
    id: string
    label: string
    icon: string
    color: string
}

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
    { id: 'actu', label: 'Actualités GNM', icon: 'i-lucide-newspaper', color: 'purple' },
    { id: 'tech', label: 'Technologie IT', icon: 'i-lucide-cpu', color: 'blue' },
    { id: 'impression', label: 'Impression & Bureautique', icon: 'i-lucide-printer', color: 'gold' },
    { id: 'reseau', label: 'Réseaux & Sécurité', icon: 'i-lucide-shield', color: 'green' },
    { id: 'formation', label: 'Formation & Conseil', icon: 'i-lucide-graduation-cap', color: 'teal' },
    { id: 'partenaires', label: 'Partenaires', icon: 'i-lucide-handshake', color: 'orange' },
]

export const ARTICLES: Article[] = [
    {
        id: '1',
        slug: 'gnm-partenaire-certifie-hp',
        title: 'GNM obtient la certification Partenaire Gold HP pour 2025',
        excerpt: 'Nous sommes fiers d\'annoncer que GNM a renouvelé et renforcé son statut de partenaire certifié HP, atteignant le niveau Gold pour l\'année 2025. Cette reconnaissance témoigne de notre engagement envers l\'excellence.',
        content: `
## GNM, Partenaire Gold HP 2025

Nous sommes extrêmement fiers d'annoncer que **GNM - Génération Nouveaux Managers** vient d'obtenir la certification **Partenaire Gold HP** pour l'année 2025.

### Ce que cela signifie pour vous

Cette certification est bien plus qu'un titre. Elle représente :

- **L'accès prioritaire** aux derniers produits HP avant leur commercialisation officielle
- **Des formations continues** pour nos techniciens sur les nouvelles technologies HP
- **Un support technique dédié** de niveau 2 directement avec les équipes HP
- **Des tarifs préférentiels** que nous répercutons sur nos clients

### Les critères de certification

Pour obtenir le niveau Gold, HP évalue plusieurs critères stricts :

1. **Volume de ventes** : atteinte des objectifs trimestriels consécutifs
2. **Satisfaction client** : taux de satisfaction supérieur à 95%
3. **Formations** : équipe certifiée HP sur l'ensemble des gammes produits
4. **Support après-vente** : qualité et réactivité du service de maintenance

### Nos engagements renforcés

Avec cette certification Gold, GNM s'engage à maintenir un niveau de service encore plus élevé. Nos équipes ont suivi des formations intensives sur les nouvelles gammes HP LaserJet, HP DesignJet et les solutions HP Wolf Security.

> "Cette certification est la reconnaissance de cinq années d'efforts collectifs. Nous la dédions à tous nos clients qui nous font confiance au quotidien." — Direction GNM

### Les bénéfices pour nos clients

- Accès au stock prioritaire HP en cas de rupture
- Interventions garanties sous 4h en cas de panne critique
- Contrats de maintenance à tarifs préférentiels
- Démonstrations gratuites de nouvelles solutions

Contactez-nous dès aujourd'hui pour découvrir comment cette certification peut profiter à votre entreprise.
    `,
        category: ARTICLE_CATEGORIES[0],
        author: { name: 'Direction GNM', role: 'Direction Générale', avatar: 'DG' },
        publishedAt: '2025-03-01',
        readingTime: 5,
        tags: ['HP', 'Certification', 'Partenariat', 'Actualités'],
        featured: true,
        coverColor: 'from-purple-900 to-blue-900',
    },
    {
        id: '2',
        slug: 'wifi-6-entreprise-guide-complet',
        title: 'Wi-Fi 6 en entreprise : le guide complet pour 2025',
        excerpt: 'Le Wi-Fi 6 (802.11ax) révolutionne la connectivité en entreprise. Découvrez pourquoi migrer dès maintenant, les équipements recommandés et comment GNM peut vous accompagner dans cette transition.',
        content: `
## Wi-Fi 6 : La révolution de la connectivité entreprise

Le **Wi-Fi 6 (IEEE 802.11ax)** est la dernière génération de norme Wi-Fi. Elle offre des performances radicalement améliorées par rapport au Wi-Fi 5.

### Pourquoi passer au Wi-Fi 6 ?

#### Des débits 4x plus élevés
Le Wi-Fi 6 atteint théoriquement **9.6 Gbps** contre 3.5 Gbps pour le Wi-Fi 5. En pratique, les utilisateurs constatent des gains de 40% sur les connexions individuelles.

#### La technologie OFDMA
L'**OFDMA (Orthogonal Frequency Division Multiple Access)** permet à un point d'accès de servir plusieurs clients simultanément sur le même canal, réduisant considérablement la latence.

#### MU-MIMO amélioré
Le Wi-Fi 6 supporte le **8x8 MU-MIMO** (contre 4x4 pour le Wi-Fi 5), permettant de gérer plus d'appareils simultanés.

### Recommandations matérielles

Pour une infrastructure Wi-Fi 6 optimale en entreprise, nous recommandons :

**Points d'accès intérieurs :**
- Cisco Meraki MR36 (bureaux, espaces ouverts)
- TP-Link EAP670 (solution économique performante)

**Contrôleurs réseau :**
- Cisco DNA Center pour les grandes infrastructures
- Omada SDN de TP-Link pour les PME

### Cas client : déploiement pour 200 utilisateurs

GNM a récemment déployé une infrastructure Wi-Fi 6 pour une entreprise de 200 salariés à Lomé. Résultats :
- Réduction de 60% des plaintes réseau
- Couverture optimale sur 3 étages avec seulement 12 points d'accès
- ROI atteint en 18 mois

Contactez notre équipe pour un audit Wi-Fi gratuit de vos locaux.
    `,
        category: ARTICLE_CATEGORIES[2],
        author: { name: 'Kofi Mensah', role: 'Ingénieur Réseau', avatar: 'KM' },
        publishedAt: '2025-02-18',
        readingTime: 7,
        tags: ['Wi-Fi 6', 'Réseau', 'Infrastructure', 'Cisco', 'TP-Link'],
        featured: true,
        coverColor: 'from-blue-900 to-cyan-900',
    },
    {
        id: '3',
        slug: 'gestion-parc-impression-bonnes-pratiques',
        title: '5 bonnes pratiques pour optimiser votre parc d\'impression',
        excerpt: 'Un parc d\'impression mal géré peut coûter 3 à 5% du chiffre d\'affaires d\'une entreprise. Découvrez nos 5 recommandations clés pour réduire les coûts et améliorer la productivité.',
        content: `
## Optimiser votre parc d'impression : 5 pratiques essentielles

La gestion du parc d'impression est souvent négligée alors qu'elle représente un poste de dépenses significatif.

### 1. Centraliser le suivi des consommables

Un bon logiciel de gestion du parc vous alerte automatiquement quand une cartouche est à 20% de sa capacité. Cela évite les ruptures inopinées et permet une commande groupée.

**Outils recommandés :** HP Web Jetadmin, Canon UNIFLOW

### 2. Standardiser les équipements

Avoir une seule référence de toner pour plusieurs imprimantes réduit les stocks et simplifie la maintenance. Optez pour des appareils d'une même gamme.

### 3. Mettre en place l'impression sécurisée

Le **"pull printing"** oblige l'utilisateur à valider son impression directement sur l'appareil. Résultat : 20 à 30% des pages non récupérées ne sont plus imprimées.

### 4. Paramétrer l'impression recto-verso par défaut

Simple à mettre en place côté serveur d'impression, cette mesure réduit la consommation de papier de **25 à 40%**.

### 5. Contracter un accord de maintenance global

Un contrat de maintenance tout-inclus avec GNM vous garantit :
- Interventions sous 4h
- Consommables livrés à J+1
- Rapport mensuel de consommation
- Remplacement matériel garanti

### Contactez GNM pour un audit de parc gratuit

Notre équipe se déplace dans vos locaux pour analyser votre parc actuel et vous proposer un plan d'optimisation sur mesure.
    `,
        category: ARTICLE_CATEGORIES[2],
        author: { name: 'Afia Torkornoo', role: 'Consultante Bureautique', avatar: 'AT' },
        publishedAt: '2025-02-05',
        readingTime: 6,
        tags: ['Impression', 'Gestion de parc', 'Optimisation', 'Canon', 'HP'],
        featured: false,
        coverColor: 'from-amber-900 to-orange-900',
    },
    {
        id: '4',
        slug: 'cybersecurite-pme-2025-menaces',
        title: 'Cybersécurité 2025 : les 5 menaces majeures pour les PME africaines',
        excerpt: 'Les cyberattaques ciblant les PME africaines ont augmenté de 87% en 2024. Ransomwares, phishing, compromission de messagerie... Tour d\'horizon des menaces et comment s\'en protéger.',
        content: `
## Les 5 menaces cybersécurité majeures pour les PME en 2025

L'Afrique est devenue une cible de choix pour les cybercriminels. Voici les menaces à surveiller absolument.

### 1. Le Ransomware as a Service (RaaS)

Les ransomwares ne sont plus réservés aux grandes entreprises. Des groupes proposent désormais des kits "clé en main" à des affiliés, démocratisant les attaques.

**Comment se protéger :**
- Sauvegardes 3-2-1 (3 copies, 2 supports, 1 hors site)
- Formation des employés
- Pare-feu nouvelle génération

### 2. Le Business Email Compromise (BEC)

Des attaqants usurpent l'identité d'un dirigeant pour ordonner des virements frauduleux. Coût moyen par incident : 40 000 USD.

### 3. L'exploitation des accès VPN

Les failles dans les équipements d'accès distant sont massivement exploitées. Mettez à jour vos firmwares régulièrement.

### 4. Les attaques sur la supply chain IT

En compromettant un fournisseur de logiciel, les attaquants accèdent à des centaines d'entreprises clientes.

### 5. Le phishing ciblé (Spear Phishing)

Des emails ultra-personnalisés, parfois en langues locales, trompent même les employés vigilants.

### Solution GNM : le pack Cybersécurité PME

GNM propose un pack complet incluant :
- Audit de sécurité initial
- Pare-feu Cisco Firepower configuré
- Formation de sensibilisation pour vos équipes
- Surveillance 24/7 optionnelle

Demandez votre audit gratuit dès aujourd'hui.
    `,
        category: ARTICLE_CATEGORIES[3],
        author: { name: 'Yao Amegan', role: 'Expert Cybersécurité', avatar: 'YA' },
        publishedAt: '2025-01-22',
        readingTime: 8,
        tags: ['Cybersécurité', 'PME', 'Ransomware', 'Cisco', 'Protection'],
        featured: true,
        coverColor: 'from-red-900 to-rose-900',
    },
    {
        id: '5',
        slug: 'formation-cisco-ccna-lome-2025',
        title: 'Formation CCNA 2025 à Lomé : inscriptions ouvertes',
        excerpt: 'GNM lance la prochaine session de préparation à la certification Cisco CCNA. 12 semaines de formation intensive dispensée par des formateurs certifiés CCNP/CCIE.',
        content: `
## Formation Cisco CCNA 2025 – Lomé, Togo

GNM ouvre les inscriptions pour la **session CCNA 2025**, dispensée à Lomé du **1er avril au 16 juin 2025**.

### Programme de la formation

#### Module 1 : Fondamentaux réseau (semaines 1-3)
- Modèle OSI et TCP/IP
- Adressage IPv4 et IPv6
- Protocoles fondamentaux

#### Module 2 : Commutation (semaines 4-6)
- Configuration des switches Cisco Catalyst
- VLAN, STP, EtherChannel
- Routage inter-VLAN

#### Module 3 : Routage (semaines 7-9)
- Routage statique et dynamique
- OSPF single et multi-area
- Mise en place de BGP de base

#### Module 4 : Services et sécurité (semaines 10-12)
- ACL et NAT
- QoS fondamentaux
- Introduction à la cybersécurité réseau

### Modalités pratiques

- **Durée :** 12 semaines (3 jours/semaine)
- **Horaires :** 18h00 - 21h00 (présentiel + distanciel)
- **Prix :** 350 000 FCFA TTC
- **Certification :** Préparation à l'examen Pearson VUE 200-301

### Profil des formateurs

Nos formateurs sont certifiés **CCNP Enterprise** et **CCNP Security**, avec une expérience terrain dans des projets d'envergure au Togo et en Afrique de l'Ouest.

### Inscription

Places limitées à **15 participants**. Contactez-nous pour réserver votre place.
    `,
        category: ARTICLE_CATEGORIES[4],
        author: { name: 'Direction Formation GNM', role: 'Pôle Formation', avatar: 'PF' },
        publishedAt: '2025-01-10',
        readingTime: 5,
        tags: ['Formation', 'Cisco', 'CCNA', 'Certification', 'Réseau'],
        featured: false,
        coverColor: 'from-teal-900 to-green-900',
    },
    {
        id: '6',
        slug: 'canon-imagerunner-advance-dx-nouveau',
        title: 'Canon imageRUNNER ADVANCE DX : la nouvelle génération est là',
        excerpt: 'Canon lance sa nouvelle gamme imageRUNNER ADVANCE DX avec une sécurité renforcée, la connectivité cloud native et une interface entièrement repensée. GNM est premier distributeur agréé au Togo.',
        content: `
## Canon imageRUNNER ADVANCE DX : révolution en bureautique

Canon vient de lancer sa toute nouvelle gamme **imageRUNNER ADVANCE DX**, et GNM en est le premier distributeur agréé au Togo.

### Les grandes nouveautés

#### Interface utilisateur révolutionnée
L'écran tactile 10" offre une expérience proche d'un smartphone. Les workflows personnalisés permettent à chaque employé de retrouver ses paramètres favoris.

#### Sécurité by design
- Démarrage sécurisé avec vérification de l'intégrité du firmware
- Cryptage AES-256 des documents stockés
- Audit des accès en temps réel
- Compatible avec les solutions SIEM d'entreprise

#### Connectivité cloud native
- Intégration Microsoft 365 et Google Workspace nativement
- Envoi direct vers SharePoint, OneDrive, Google Drive
- Notification par email automatique à la fin des travaux

### Gamme disponible chez GNM

| Modèle | Format | Vitesse | Prix |
|--------|--------|---------|------|
| C3826i | A4 couleur | 26 ppm | Sur devis |
| C5840i | A3 couleur | 40 ppm | Sur devis |
| 2745i | A3 mono | 45 ppm | Sur devis |

### Démonstration gratuite

Contactez GNM pour une **démonstration gratuite** dans vos locaux. Nos techniciens se déplacent avec le matériel pour vous montrer les capacités réelles de la gamme.
    `,
        category: ARTICLE_CATEGORIES[2],
        author: { name: 'Équipe GNM Impression', role: 'Pôle Impression', avatar: 'GI' },
        publishedAt: '2024-12-15',
        readingTime: 6,
        tags: ['Canon', 'imageRUNNER', 'Impression', 'Nouveautés', 'Cloud'],
        featured: false,
        coverColor: 'from-orange-900 to-red-900',
    },
    {
        id: '7',
        slug: 'gnm-boad-projet-infrastructure',
        title: 'GNM déploie l\'infrastructure IT du nouveau siège de la BOAD',
        excerpt: 'Dans le cadre de l\'extension du siège de la Banque Ouest Africaine de Développement, GNM a assuré le déploiement complet de l\'infrastructure réseau et bureautique pour 500 postes de travail.',
        content: `
## Projet BOAD : une infrastructure pour 500 utilisateurs

GNM a réalisé l'un de ses plus importants projets en 2024 : le déploiement complet de l'infrastructure IT du nouveau siège de la **BOAD (Banque Ouest Africaine de Développement)**.

### Périmètre du projet

- **500 postes de travail** équipés
- **Réseau LAN Gigabit** sur 8 étages avec fibre optique en backbone
- **Wi-Fi 6 enterprise** : 45 points d'accès Cisco Meraki
- **Salle serveur** redondante avec climatisation précise
- **80 imprimantes et copieurs** multifonction

### Défis techniques

Le projet présentait plusieurs contraintes majeures :

1. **Délai serré** : mise en service en 4 mois
2. **Haute disponibilité** : engagement de 99.9% uptime réseau
3. **Sécurité bancaire** : conformité aux normes SWIFT et ISO 27001
4. **Zéro interruption** : déploiement en parallèle de l'activité

### Solutions déployées

- **Réseau** : Cisco Catalyst 9000 avec stacking haute disponibilité
- **Wi-Fi** : Cisco Meraki MR45 géré en cloud
- **Impression** : Canon imageRUNNER ADVANCE DX avec authentification par badge
- **Sécurité** : Cisco Firepower NGFW, Cisco ISE pour le contrôle d'accès réseau

### Résultats

Le projet a été livré **en avance de 2 semaines** sur le planning initial. Le retour d'expérience confirme :
- Disponibilité réseau > 99.95%
- Satisfaction utilisateurs : 97%
- Réduction des coûts d'impression : -35% vs l'ancien parc

GNM remercie les équipes BOAD pour leur confiance.
    `,
        category: ARTICLE_CATEGORIES[0],
        author: { name: 'Direction Technique GNM', role: 'Direction Technique', avatar: 'DT' },
        publishedAt: '2024-11-28',
        readingTime: 6,
        tags: ['Référence', 'BOAD', 'Infrastructure', 'Cisco', 'Projet'],
        featured: false,
        coverColor: 'from-violet-900 to-purple-900',
    },
    {
        id: '8',
        slug: 'microsoft-365-migration-guide-pme',
        title: 'Migrer vers Microsoft 365 : le guide PME sans prise de tête',
        excerpt: 'La migration vers Microsoft 365 fait peur à beaucoup de PME. Pourtant, bien préparée, elle est transparente pour les utilisateurs. GNM a migré plus de 50 entreprises. Voici notre méthode.',
        content: `
## Guide de migration Microsoft 365 pour les PME

GNM a accompagné plus de **50 entreprises** dans leur migration vers Microsoft 365. Voici notre méthodologie éprouvée.

### Pourquoi migrer vers Microsoft 365 ?

- **Collaboration en temps réel** : Teams, SharePoint, co-édition
- **Sécurité renforcée** : protection contre les menaces avancées
- **Coût prévisible** : abonnement mensuel vs infrastructure locale
- **Scalabilité** : ajout ou suppression de licences instantané

### Phase 1 : Audit et préparation (Semaine 1-2)

Avant toute migration, GNM réalise :
- Inventaire des comptes de messagerie et calendriers
- Analyse des dépendances (applications métier connectées à Exchange)
- Plan de mapping des données existantes

### Phase 2 : Configuration du tenant (Semaine 3)

- Création et sécurisation du tenant Microsoft 365
- Configuration MFA pour tous les comptes
- Mise en place des politiques de conformité
- Formation des administrateurs internes

### Phase 3 : Migration des données (Semaine 4-6)

- Migration en lot par département
- Outils : Microsoft FastTrack + IMAP sync
- Validation par utilisateurs pilotes

### Phase 4 : Go-live et accompagnement (Semaine 7+)

- Bascule DNS en soirée pour minimiser l'impact
- Support J+1 sur site GNM disponible
- Formation utilisateurs en session de 2h par groupe

### Tarification

Pack migration M365 GNM (jusqu'à 50 licences) : **750 000 FCFA** incluant la migration complète et 3 mois de support.

Contactez-nous pour un devis personnalisé.
    `,
        category: ARTICLE_CATEGORIES[1],
        author: { name: 'Kwame Asante', role: 'Consultant Cloud', avatar: 'KA' },
        publishedAt: '2024-11-05',
        readingTime: 7,
        tags: ['Microsoft 365', 'Cloud', 'Migration', 'Formation', 'PME'],
        featured: false,
        coverColor: 'from-sky-900 to-blue-900',
    },
    {
        id: '9',
        slug: 'gnm-salon-techafrika-2024',
        title: 'GNM au salon TechAfrika 2024 : bilan et rencontres',
        excerpt: 'GNM a participé au salon TechAfrika 2024 à Abidjan. Retour sur 3 jours riches en rencontres, démonstrations produits et annonces partenariats pour l\'Afrique de l\'Ouest.',
        content: `
## GNM au TechAfrika 2024 : notre bilan

Du 15 au 17 octobre 2024, GNM était présent au salon **TechAfrika** à Abidjan, Côte d'Ivoire.

### Nos démonstrations phares

Sur notre stand de 40m², nous avons présenté :

#### La salle réseau show
Démonstration live d'une infrastructure réseau complète avec switching Cisco, Wi-Fi 6 Meraki et sécurité Firepower. Plus de **300 visiteurs** ont assisté à des démos personnalisées.

#### L'atelier impression intelligente
Des scénarios de flux documentaires automatisés avec les Canon imageRUNNER ADVANCE DX ont suscité un vif intérêt des DRH et directions informatiques.

### Les rencontres et partenariats

Le salon a été l'occasion de renforcer notre réseau :
- **HP Afrique** : renouvellement du partenariat Gold confirmé
- **Cisco Partner Ecosystem** : accès aux programmes de financement pour les PME
- **Canon Business Solutions** : accord de distribution élargi à la Côte d'Ivoire et au Bénin

### Annonces importantes

**GNM annonce l'ouverture d'une représentation à Cotonou** pour mieux servir le marché béninois, prévue pour le 1er trimestre 2025.

### Merci à nos visiteurs

Nous remercions chaleureusement les **500+ professionnels** qui ont visité notre stand. Nos équipes ont été ravis d'échanger avec vous.

Rendez-vous au prochain TechAfrika !
    `,
        category: ARTICLE_CATEGORIES[5],
        author: { name: 'Direction GNM', role: 'Communication', avatar: 'DG' },
        publishedAt: '2024-10-20',
        readingTime: 4,
        tags: ['Événement', 'TechAfrika', 'Partenariat', 'Afrique de l\'Ouest'],
        featured: false,
        coverColor: 'from-emerald-900 to-teal-900',
    },
]
