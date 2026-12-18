# Volt-Relais — Étude de conception

## La décision que le site doit faciliter

Une organisatrice prépare une soirée à Bonapriso. Elle sait combien de jours durera l’événement et qui apportera la sono. Elle ignore si elle doit louer un groupe de 2,8 ou de 3,5 kVA. Dès l’accueil, elle doit pouvoir chiffrer une option, demander conseil sans choisir de puissance et transmettre sa date à une personne de l’équipe.

Un commerçant revient pour un achat. Il retrouve le produit grâce à son lien direct, compare le prix à celui d’une location et demande une offre sans devoir saisir une durée.

## Modules classés par dépendance

| Ordre | Module | Dépend de | Fonction livrée |
|---|---|---|---|
| 1 | Identité et coordonnées | Rien | Volt-Relais, français, Douala, téléphone et lien direct WhatsApp |
| 2 | Références et parc | Rien | Cinq modèles KEMAGE, leurs photos, leurs caractéristiques et 20 unités fictives réparties par modèle |
| 3 | Tarification | 2 | Prix en FCFA par jour et à l’achat, montant hors frais |
| 4 | Catalogue et fiches | 2, 3 | Filtres portable, diesel et inverter, cinq URL stables, navigation entre modèles |
| 5 | Services et accompagnement | 1, 2 | Événement, activité professionnelle, livraison, appareils à préciser, FAQ |
| 6 | Simulateur Vue | 2, 3 | Choix achat ou location, saisie d’une durée entière de 1 à 365 jours, calcul instantané |
| 7 | Accueil et découverte 3D | 2, 4, 5 | Trois scènes photographiques, modèle 3D illustratif, rotation manuelle et trois étapes au défilement |
| 8 | Demande de réservation | 1, 3, 4, 5, 6 | Choix prérempli, date de Douala, quartier, durée, notes et assistance au choix |
| 9 | Discussion WhatsApp | 8 | Relecture, modification, copie et ouverture vers le numéro confirmé. Appel de secours |
| 10 | Estimation Laravel facultative | 2, 3, 6 | Comparaison du montant avec une route PHP à brancher sur le serveur existant |
| 11 | Référencement et installation | 1, 4, 5 | Titres et descriptions, URL canoniques, sitemap, données structurées, manifeste et cache |
| 12 | Recette locale | 1 à 11 | Scénarios Playwright à lancer sur le PC, captures et contrôles des parcours |

## Grille fictive du prototype

| Modèle | Unités | Location par jour | Prix de vente |
|---|---:|---:|---:|
| KEMAGE 2,8 kVA | 6 | 35 000 FCFA | 325 000 FCFA |
| KEMAGE 3,5 kVA | 5 | 50 000 FCFA | 465 000 FCFA |
| KMD7000E2R | 3 | 75 000 FCFA | 890 000 FCFA |
| KMD13000E2R | 2 | 115 000 FCFA | 1 790 000 FCFA |
| KM5000i | 4 | 65 000 FCFA | 680 000 FCFA |
| **Total du parc** | **20** | | |

Les modèles et leurs photos proviennent du catalogue archivé. Les exemples commerciaux et les quantités sont fictifs. Le tarif de location est multiplié par le nombre de jours. Une location de trois jours du modèle 3,5 kVA donne 150 000 FCFA avant les frais. Une demande d’achat porte sur une unité et ignore la durée. Sans modèle choisi, le formulaire ne calcule aucun prix.

## De la prise de contact à la réservation

Le formulaire vérifie les dates, les durées et le lieu. Le mode conseil suggère les informations à joindre selon les appareils sélectionnés. Le récapitulatif permet de revenir sur la saisie. Le clic final ouvre une conversation avec le +237 6 56 49 52 88. Le client choisit d’envoyer son message. L’équipe vérifie ensuite la machine, le transport, le carburant, le prix et les dates.

Le parc indique la quantité totale par référence. Il ne représente pas un agenda de disponibilités. Aucun paiement, retrait de stock, enregistrement automatique du contact ou confirmation de réservation ne se produit sur le site. Une évolution vers une disponibilité réelle demandera un identifiant par machine, des dates de sortie et de retour, un état de maintenance et un contrôle des conflits au moment de confirmer.

## Conception visuelle

La réception éclairée donne un contexte au produit. Le premier écran associe la machine au moment que le client veut préserver. Le visiteur change lui-même de scène. Les boutons de réservation et de prix restent immédiatement accessibles. Le simulateur précède la démonstration 3D afin que le parcours d’achat reste court.

La caméra tourne avec le défilement. La progression passe du besoin au devis puis au jour J. La rotation manuelle est accessible au pointeur et par boutons. Une photo prend le relais avec la préférence de mouvement réduit ou sans WebGL. Les éléments décoratifs restent séparés du parcours principal.

## Indicateurs après lancement

Chaque semaine, relever les demandes WhatsApp effectivement reçues, les devis envoyés, les réservations confirmées et les ventes conclues. Le taux de réservation correspond aux réservations confirmées divisées par les demandes de location reçues. Distinguer les achats des locations. Ne tirer aucune conclusion commerciale des tests techniques.
