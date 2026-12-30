export const cellules=[
{n:'Projet et Formation',d:'Ateliers, formations et projets scientifiques qui prolongent le cycle ISACQ.',i:'🧪'},
{n:'Communication',d:'Image du club, réseaux sociaux et relations avec les partenaires.',i:'📣'},
{n:'Organisation',d:'Logistique des événements, sorties scientifiques et journées du club.',i:'🗂️'},
{n:'Trésorerie',d:'Budget, sponsoring et suivi financier des activités.',i:'💰'},
{n:'Média',d:'Photos, vidéos, reels et couverture des moments du club.',i:'🎬'}];
export type Ev={id?:string;slug:string;title:string;description:string;date:string;lieu:string;image_url?:string;categorie?:string};
export const seedEvents:Ev[]=[
{slug:'formation-excel-avance',title:'Formation Excel Avancé',description:'Étalonnage des nitrates, LOD / LOQ et résultats d’échantillons, animée par Mme Ouiam Kmich.',date:'2026-10-31',lieu:'Google Meet',categorie:'Formation'},
{slug:'journee-isacq',title:'Journée ISACQ',description:'Rencontres, ateliers et présentations autour des sciences analytiques, de la chimiométrie et de la qualimétrie.',date:'2026-12-05',lieu:'FST Fès',categorie:'Événement'},
{slug:'atelier-chromatographie',title:'Atelier Chromatographie GC / HPLC',description:'Découverte pratique des techniques séparatives et de leurs détecteurs.',date:'2027-02-14',lieu:'Laboratoire — FST Fès',categorie:'Atelier'}];
export const seedNews=[
{slug:'formation-excel-compte-rendu',title:'Formation Excel Avancé — réalisée ✔',excerpt:'Une trentaine de participants pour l’étalonnage des nitrates, LOD / LOQ.',content:'Animée par Mme Ouiam Kmich le samedi 31 octobre 2026 sur Google Meet, devant une trentaine de participants : étalonnage des nitrates, LOD / LOQ et résultats d’échantillons.'},
{slug:'bienvenue-isacq-club',title:'Bienvenue à ISACQ Club',excerpt:'Le club des élèves ingénieurs du cycle ISACQ à la FST Fès.',content:'Nous réalisons des expériences de nos propres mains, nous comprenons comment la matière fonctionne, et nous découvrons le monde du laboratoire ensemble, étape par étape.'}];
export const seedMembers=[
{name:'Ikram Bellaamane',role:'Présidente',cellule:'Bureau'},
{name:'Zineb El Baachouchi',role:'Vice-présidente',cellule:'Bureau'},
{name:'Amal Chkilit',role:'Sponsoring & Trésorerie',cellule:'Trésorerie'},
{name:'Fatima Ezzahrae Tay',role:'Membre du bureau',cellule:'Bureau'},
{name:'Ghita Rhozlane',role:'Membre du bureau',cellule:'Bureau'},
{name:'Maryam El Idrissi',role:'Membre du bureau',cellule:'Bureau'},
{name:'Soulaiman Sanour',role:'Membre du bureau',cellule:'Bureau'}];
