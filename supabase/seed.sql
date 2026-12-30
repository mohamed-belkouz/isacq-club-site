insert into public.events(slug,title,description,date,lieu,categorie) values
('formation-excel-avance','Formation Excel Avancé','Étalonnage des nitrates, LOD / LOQ et résultats d’échantillons, animée par Mme Ouiam Kmich.','2026-10-31','Google Meet','Formation'),
('journee-isacq','Journée ISACQ','Rencontres, ateliers et présentations autour des sciences analytiques, de la chimiométrie et de la qualimétrie.','2026-12-05','FST Fès','Événement'),
('atelier-chromatographie','Atelier Chromatographie GC / HPLC','Découverte pratique des techniques séparatives et de leurs détecteurs.','2027-02-14','Laboratoire — FST Fès','Atelier')
on conflict(slug) do nothing;
insert into public.news(slug,title,excerpt,content) values
('formation-excel-compte-rendu','Formation Excel Avancé — réalisée ✔','Une trentaine de participants pour l’étalonnage des nitrates, LOD / LOQ.','Animée par Mme Ouiam Kmich le samedi 31 octobre 2026 sur Google Meet.'),
('bienvenue-isacq-club','Bienvenue à ISACQ Club','Le club des élèves ingénieurs du cycle ISACQ à la FST Fès.','Nous réalisons des expériences de nos propres mains et découvrons le monde du laboratoire ensemble.')
on conflict(slug) do nothing;
insert into public.members(name,role,cellule) values
('Ikram Bellaamane','Présidente','Bureau'),('Zineb El Baachouchi','Vice-présidente','Bureau'),
('Amal Chkilit','Sponsoring & Trésorerie','Trésorerie'),('Fatima Ezzahrae Tay','Membre du bureau','Bureau'),
('Ghita Rhozlane','Membre du bureau','Bureau'),('Maryam El Idrissi','Membre du bureau','Bureau'),
('Soulaiman Sanour','Membre du bureau','Bureau');
