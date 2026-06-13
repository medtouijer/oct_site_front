-- ============================================================
-- OCT WEBSITE — Base de données dédiée
-- Importer ce fichier via Adminer : http://172.20.200.10/adminer.php
-- ============================================================

CREATE DATABASE IF NOT EXISTS `oct_website`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `oct_website`;

-- ------------------------------------------------------------
-- TABLES
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS `pages` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` varchar(191) NOT NULL,
  `titre_fr` varchar(191) NOT NULL,
  `titre_ar` varchar(191) DEFAULT NULL,
  `titre_en` varchar(191) DEFAULT NULL,
  `contenu_fr` longtext DEFAULT NULL,
  `contenu_ar` longtext DEFAULT NULL,
  `contenu_en` longtext DEFAULT NULL,
  `image` varchar(191) DEFAULT NULL,
  `meta_description` varchar(191) DEFAULT NULL,
  `ordre` int(11) NOT NULL DEFAULT 0,
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `pages_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `actualites` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `titre_fr` varchar(191) NOT NULL,
  `titre_ar` varchar(191) DEFAULT NULL,
  `titre_en` varchar(191) DEFAULT NULL,
  `description_fr` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL,
  `description_en` text DEFAULT NULL,
  `contenu_fr` longtext DEFAULT NULL,
  `contenu_ar` longtext DEFAULT NULL,
  `contenu_en` longtext DEFAULT NULL,
  `image` varchar(191) DEFAULT NULL,
  `categorie` varchar(191) NOT NULL DEFAULT 'actualite',
  `date_publication` date NOT NULL,
  `publie` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `appels_offres` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `reference` varchar(191) NOT NULL,
  `titre_fr` varchar(191) NOT NULL,
  `titre_ar` varchar(191) DEFAULT NULL,
  `titre_en` varchar(191) DEFAULT NULL,
  `description_fr` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL,
  `categorie` varchar(191) DEFAULT NULL,
  `date_publication` date NOT NULL,
  `date_limite` date DEFAULT NULL,
  `statut` enum('en_cours','cloture') NOT NULL DEFAULT 'en_cours',
  `fichier` varchar(191) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `produits` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` varchar(191) NOT NULL,
  `nom_fr` varchar(191) NOT NULL,
  `nom_ar` varchar(191) DEFAULT NULL,
  `nom_en` varchar(191) DEFAULT NULL,
  `description_fr` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL,
  `description_en` text DEFAULT NULL,
  `contenu_fr` longtext DEFAULT NULL,
  `contenu_ar` longtext DEFAULT NULL,
  `image` varchar(191) DEFAULT NULL,
  `ordre` int(11) NOT NULL DEFAULT 0,
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `produits_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `activites` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` varchar(191) NOT NULL,
  `titre_fr` varchar(191) NOT NULL,
  `titre_ar` varchar(191) DEFAULT NULL,
  `titre_en` varchar(191) DEFAULT NULL,
  `description_fr` text DEFAULT NULL,
  `description_ar` text DEFAULT NULL,
  `description_en` text DEFAULT NULL,
  `image` varchar(191) DEFAULT NULL,
  `icone` varchar(191) DEFAULT NULL,
  `ordre` int(11) NOT NULL DEFAULT 0,
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `activites_slug_unique` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `medias` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `titre_fr` varchar(191) NOT NULL,
  `titre_ar` varchar(191) DEFAULT NULL,
  `titre_en` varchar(191) DEFAULT NULL,
  `type` enum('image','video') NOT NULL DEFAULT 'image',
  `url` varchar(191) NOT NULL,
  `thumbnail` varchar(191) DEFAULT NULL,
  `ordre` int(11) NOT NULL DEFAULT 0,
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` varchar(191) NOT NULL,
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `newsletter_subscribers_email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `parametres` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `cle` varchar(191) NOT NULL,
  `valeur` text DEFAULT NULL,
  `groupe` varchar(191) NOT NULL DEFAULT 'general',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `parametres_cle_unique` (`cle`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `slider_items` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `titre_fr` varchar(191) DEFAULT NULL,
  `titre_ar` varchar(191) DEFAULT NULL,
  `sous_titre_fr` varchar(191) DEFAULT NULL,
  `sous_titre_ar` varchar(191) DEFAULT NULL,
  `image` varchar(191) NOT NULL,
  `lien` varchar(191) DEFAULT NULL,
  `ordre` int(11) NOT NULL DEFAULT 0,
  `actif` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ------------------------------------------------------------
-- DONNÉES
-- ------------------------------------------------------------

INSERT INTO `pages` (`slug`, `titre_fr`, `titre_ar`, `titre_en`, `contenu_fr`, `contenu_ar`, `contenu_en`, `ordre`, `actif`, `created_at`, `updated_at`) VALUES
('a-propos', 'À propos de l\'OCT', 'حول المكتب', 'About OCT', 'L\'Office du Commerce de la Tunisie (OCT) est un établissement public à caractère industriel et commercial, créé en 1962. Il a pour mission principale d\'assurer l\'approvisionnement régulier du marché national en produits de base subventionnés.', 'مكتب التجارة التونسي مؤسسة عمومية ذات طابع صناعي وتجاري، أُحدثت سنة 1962.', 'The Office du Commerce de la Tunisie (OCT) is a public institution created in 1962.', 1, 1, NOW(), NOW()),
('gouvernance', 'Gouvernance', 'الحوكمة', 'Governance', 'L\'OCT est dirigé par un Conseil d\'Administration et une Direction Générale qui veillent à la bonne gouvernance et à la transparence dans la gestion des ressources publiques.', NULL, NULL, 2, 1, NOW(), NOW()),
('notre-mission', 'Notre Mission', 'مهمتنا', 'Our Mission', 'L\'Office du Commerce de la Tunisie est un acteur clé dans la promotion du commerce national et international. Il assure la régulation de l\'offre et de la demande et veille à l\'approvisionnement du marché en produits de première nécessité à des prix accessibles.', 'مكتب التجارة التونسي فاعل رئيسي في تعزيز التجارة الوطنية والدولية.', 'OCT is a key player in promoting national and international trade.', 3, 1, NOW(), NOW()),
('organigramme', 'Organigramme', 'الهيكل التنظيمي', 'Organization Chart', 'Structure organisationnelle de l\'Office du Commerce de la Tunisie.', NULL, NULL, 4, 1, NOW(), NOW()),
('nos-participations', 'Nos Participations', 'مساهماتنا', 'Our Participations', 'L\'OCT détient des participations dans plusieurs sociétés opérant dans les domaines du conditionnement, du stockage et de la distribution.', NULL, NULL, 5, 1, NOW(), NOW()),
('contact', 'Contactez-nous', 'اتصل بنا', 'Contact Us', 'Avenue Habib Bourguiba, Tunis 1000, Tunisie. Tél: +216 71 000 000. Email: contact@oct.gov.tn', NULL, NULL, 6, 1, NOW(), NOW());

INSERT INTO `actualites` (`titre_fr`, `titre_ar`, `titre_en`, `description_fr`, `description_ar`, `categorie`, `date_publication`, `publie`, `created_at`, `updated_at`) VALUES
('Recrutement externe — 54 postes de cadres', 'انتداب خارجي — 54 خطة إطارية', 'External recruitment — 54 framework positions', 'L\'OCT lance un recrutement externe pour 54 postes de cadres dans différentes spécialités, avec épreuves écrites, pratiques et évaluations psychologiques et techniques.', 'يُطلق المكتب انتدابًا خارجيًا لـ 54 خطة إطارية في مختلف التخصصات.', 'actualite', '2026-03-25', 1, NOW(), NOW()),
('Visite du groupe chinois Wuhan Financial Holding', 'زيارة مجموعة ووهان الصينية', 'Visit by Chinese group Wuhan Financial Holding', 'Une délégation du groupe financier chinois Wuhan Financial Holding a rendu visite à l\'OCT dans le cadre du renforcement des échanges commerciaux bilatéraux.', 'زار وفد من المجموعة المالية الصينية ووهان مكتب التجارة التونسي.', 'actualite', '2025-07-26', 1, NOW(), NOW()),
('Programme d\'approvisionnement en produits de base', 'برنامج تزويد المواد الأساسية', 'Basic products supply program', 'L\'OCT lance un programme pour assurer l\'approvisionnement des ménages en produits de première nécessité, avec un accent particulier sur le café.', 'أطلق المكتب برنامجًا لضمان تزويد الأسر بالمواد الأساسية.', 'actualite', '2025-07-19', 1, NOW(), NOW()),
('Avancement de la zone franche de Ben Guerdane', 'التقدم في إنجاز المنطقة الحرة ببن قردان', 'Progress on Ben Guerdane free trade zone', 'Les travaux d\'aménagement de la zone franche de Ben Guerdane avancent conformément au calendrier prévu.', NULL, 'communique', '2024-07-23', 1, NOW(), NOW());

INSERT INTO `appels_offres` (`reference`, `titre_fr`, `titre_ar`, `categorie`, `date_publication`, `date_limite`, `statut`, `created_at`, `updated_at`) VALUES
('AO-2026-001', 'Acquisition de matériel de transport', 'اقتناء معدات نقل', 'transport', '2026-01-15', '2026-04-30', 'en_cours', NOW(), NOW()),
('AO-2026-002', 'Fourniture de logiciels de gestion', 'توريد برامج الإدارة', 'logiciels', '2026-02-01', '2026-04-15', 'en_cours', NOW(), NOW()),
('AO-2026-003', 'Recrutement de personnel technique', 'انتداب إطارات تقنية', 'recrutement', '2026-02-15', '2026-03-31', 'en_cours', NOW(), NOW()),
('AO-2026-004', 'Acquisition d\'équipements de torréfaction', 'اقتناء معدات التحميص', 'equipement', '2026-01-20', '2026-02-28', 'en_cours', NOW(), NOW()),
('AO-2026-005', 'Travaux de construction — CSD Béja', 'أشغال بناء — مركز التوزيع باجة', 'construction', '2026-01-10', '2026-03-15', 'en_cours', NOW(), NOW()),
('AO-2026-006', 'Acquisition de matériel roulant', 'اقتناء عربات', 'transport', '2026-02-20', '2026-04-20', 'en_cours', NOW(), NOW()),
('AO-2025-010', 'Fourniture de café vert — lot 1', 'توريد البن الأخضر — الوجبة 1', 'approvisionnement', '2025-09-01', '2025-10-15', 'cloture', NOW(), NOW()),
('AO-2025-009', 'Acquisition de matériel informatique', 'اقتناء أجهزة معلوماتية', 'logiciels', '2025-08-01', '2025-09-30', 'cloture', NOW(), NOW()),
('AO-2025-008', 'Services de gardiennage', 'خدمات الحراسة', 'services', '2025-07-01', '2025-08-15', 'cloture', NOW(), NOW()),
('AO-2024-015', 'Fourniture de sucre raffiné', 'توريد السكر المكرر', 'approvisionnement', '2024-11-01', '2024-12-15', 'cloture', NOW(), NOW());

INSERT INTO `produits` (`slug`, `nom_fr`, `nom_ar`, `nom_en`, `description_fr`, `description_ar`, `description_en`, `contenu_fr`, `image`, `ordre`, `actif`, `created_at`, `updated_at`) VALUES
('riz', 'Riz', 'الأرز', 'Rice', 'L\'OCT détient le monopole d\'importation du riz pour le marché national tunisien.', 'يحتكر المكتب استيراد الأرز للسوق الوطنية التونسية.', 'OCT holds the import monopoly for rice for the Tunisian national market.', 'Depuis sa création, l\'OCT assure l\'importation et la distribution du riz blanc et du riz brisé à travers l\'ensemble du territoire tunisien.', '/images/produits/riz.jpg', 1, 1, NOW(), NOW()),
('cafe', 'Café', 'القهوة', 'Coffee', 'L\'OCT importe exclusivement le café depuis les années 1960, assurant la régulation du marché national.', 'يستورد المكتب القهوة حصريًا منذ الستينات.', 'OCT has exclusively imported coffee since the 1960s.', 'Le café est l\'un des produits phares de l\'OCT. L\'office importe du café vert qu\'il torréfie et conditionne avant de le distribuer sur le marché tunisien.', '/images/produits/cafe.jpg', 2, 1, NOW(), NOW()),
('the', 'Thé', 'الشاي', 'Tea', 'L\'OCT détient le monopole d\'État sur le thé avec un rôle central de régulation des prix.', 'يمتلك المكتب احتكار الدولة على الشاي.', 'OCT holds the state monopoly on tea.', 'L\'importation et la distribution du thé font partie des missions traditionnelles de l\'OCT depuis la période post-indépendance.', '/images/produits/the.jpg', 3, 1, NOW(), NOW()),
('sucre', 'Sucre', 'السكر', 'Sugar', 'L\'OCT assure l\'importation du sucre depuis la période post-indépendance pour stabiliser les prix.', 'يضمن المكتب استيراد السكر منذ مرحلة ما بعد الاستقلال.', 'OCT has ensured sugar imports since the post-independence period.', 'Le sucre constitue l\'un des produits stratégiques dont l\'importation est confiée à l\'OCT.', '/images/produits/sucre.jpg', 4, 1, NOW(), NOW()),
('produits-conjoncturels', 'Produits conjoncturels', 'المنتجات الظرفية', 'Cyclical products', 'En cas de pénurie ou de forte demande, l\'OCT intervient pour importer des produits complémentaires.', 'في حالات الشح أو الطلب المرتفع، يتدخل المكتب لاستيراد منتجات إضافية.', 'In case of shortages or high demand, OCT intervenes to import complementary products.', 'Au-delà de ses produits de base traditionnels, l\'OCT peut être mandaté par l\'État pour importer tout autre produit nécessaire.', '/images/produits/divers.jpg', 5, 1, NOW(), NOW());

INSERT INTO `activites` (`slug`, `titre_fr`, `titre_ar`, `titre_en`, `description_fr`, `description_ar`, `image`, `icone`, `ordre`, `actif`, `created_at`, `updated_at`) VALUES
('importation', 'Importation des produits', 'استيراد المنتجات', 'Product importation', 'L\'OCT importe le sucre, le thé, le café et le riz à des prix compétitifs sur les marchés internationaux.', 'يستورد المكتب السكر والشاي والقهوة والأرز بأسعار تنافسية.', '/images/activites/importation.jpg', 'ship', 1, 1, NOW(), NOW()),
('stockage', 'Stockage', 'التخزين', 'Storage', 'L\'OCT dispose de 17 centres de stockage répartis sur l\'ensemble du territoire national.', 'يمتلك المكتب 17 مركزًا للتخزين موزعة في كامل أنحاء البلاد.', '/images/activites/stockage.jpg', 'warehouse', 2, 1, NOW(), NOW()),
('distribution', 'Distribution', 'التوزيع', 'Distribution', 'Une diffusion efficace et fiable des produits via un réseau de distribution étendu à travers tout le pays.', 'توزيع فعّال وموثوق للمنتجات عبر شبكة توزيع واسعة.', '/images/activites/distribution.jpg', 'truck', 3, 1, NOW(), NOW()),
('conditionnement', 'Conditionnement', 'التعبئة والتغليف', 'Packaging', 'L\'OCT assure le conditionnement d\'une variété de produits pour répondre aux besoins d\'une clientèle diversifiée.', 'يضمن المكتب تعبئة مجموعة متنوعة من المنتجات.', '/images/activites/conditionnement.jpg', 'package', 4, 1, NOW(), NOW()),
('materiel-roulant', 'Matériel roulant', 'المعدات المتنقلة', 'Rolling stock', 'L\'OCT supervise les commissions de suivi et gère la centrale d\'achat de matériel roulant pour le compte de l\'État.', 'يشرف المكتب على لجان المتابعة ويدير مركزية اقتناء المعدات المتنقلة.', '/images/activites/materiel.jpg', 'settings', 5, 1, NOW(), NOW());

INSERT INTO `medias` (`titre_fr`, `titre_ar`, `type`, `url`, `thumbnail`, `ordre`, `actif`, `created_at`, `updated_at`) VALUES
('Unité de conditionnement de la STS', 'وحدة التعبئة', 'video', 'https://www.youtube.com/embed/dQw4w9WgXcQ', '/images/medias/sts-thumb.jpg', 1, 1, NOW(), NOW()),
('CSD de Béja', 'مركز توزيع باجة', 'image', '/images/medias/csd-beja.jpg', NULL, 2, 1, NOW(), NOW()),
('Port de Sfax', 'ميناء صفاقس', 'image', '/images/medias/port-sfax.jpg', NULL, 3, 1, NOW(), NOW());

INSERT INTO `slider_items` (`titre_fr`, `titre_ar`, `sous_titre_fr`, `sous_titre_ar`, `image`, `lien`, `ordre`, `actif`, `created_at`, `updated_at`) VALUES
('Actualités OCT', 'أخبار المكتب', 'Restez informé des dernières nouvelles', 'ابقَ على اطلاع بآخر الأخبار', '/images/slider/slide1.jpg', '/actualites', 1, 1, NOW(), NOW()),
('Devenir fournisseur', 'كن مورّدًا', 'Rejoignez notre réseau de fournisseurs', 'انضم إلى شبكة مورّدينا', '/images/slider/slide2.jpg', '/fournisseurs', 2, 1, NOW(), NOW()),
('Potentiel commercial tunisien', 'الإمكانات التجارية التونسية', 'Découvrez les opportunités d\'affaires', 'اكتشف فرص الأعمال', '/images/slider/slide3.jpg', '/nos-activites', 3, 1, NOW(), NOW());

INSERT INTO `parametres` (`cle`, `valeur`, `groupe`, `created_at`, `updated_at`) VALUES
('telephone', '+216 71 000 000', 'contact', NOW(), NOW()),
('email', 'contact@oct.gov.tn', 'contact', NOW(), NOW()),
('adresse_fr', 'Avenue Habib Bourguiba, Tunis 1000, Tunisie', 'contact', NOW(), NOW()),
('adresse_ar', 'شارع الحبيب بورقيبة، تونس 1000، تونس', 'contact', NOW(), NOW()),
('facebook', 'https://facebook.com/oct.gov.tn', 'reseaux', NOW(), NOW()),
('stat_annees', '62', 'stats', NOW(), NOW()),
('stat_centres', '17', 'stats', NOW(), NOW()),
('stat_produits', '4', 'stats', NOW(), NOW()),
('stat_importations', '1000MD', 'stats', NOW(), NOW());
