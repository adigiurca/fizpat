/* Banca de grile + fișe — Fiziopatologie LP, Medicină Dentară (UMFT)
   Sursă: cartea de LP — LP4 seria eritrocitară, LP5 seria leucocitară, LP6 hemostaza, LP8 diabetul zaharat.
   q(topic, întrebare, [5 variante], "litere corecte", explicație)  — 1 literă = CS, mai multe = CM
   c(topic, față, verso) */
const TOPICS = [
  ['lp4', 'LP4 · Seria eritrocitară (anemii)'],
  ['lp5', 'LP5 · Seria leucocitară'],
  ['lp6', 'LP6 · Hemostaza'],
  ['lp8', 'LP8 · Diabetul zaharat']
];
const Q = [], C = [];
function q(t, text, o, a, e) { Q.push({ t, q: text, o, a: a.split('').map(x => 'ABCDE'.indexOf(x)), e }); }
function c(t, f, b) { C.push({ t, f, b }); }

/* ═════════════ LP4 — SERIA ERITROCITARĂ ═════════════ */
// grilele din carte
q('lp4','Precizați care dintre următoarele sunt anemii microcitare și hipocrome:',['A. feriprivă','A. sideroblastică','A. aplastică','A. prin carență de acid folic','A. prin carență de vitamina B12'],'AB','Microcitare hipocrome: feriprivă, sideroblastică, talasemia. Aplastica e normocitară; carențele de B12/folat sunt macrocitare.');
q('lp4','Modificarea de mărime a eritrocitelor se numește:',['Anizocitoză','Hipocromie','Anizocromie','Policromatofilie','Poikilocitoză'],'A','Anizocitoză = mărime variabilă (o cuantifică VDE). Poikilocitoză = formă variabilă; anizocromie = încărcare variabilă cu Hb.');
q('lp4','În ce tipuri de anemie este indicată electroforeza Hb?',['Anemia pernicioasă','Talasemie','Anemia aplastică','Anemia feriprivă','Siclemie'],'BE','Electroforeza Hb identifică hemoglobinopatiile: HbS în siclemie, HbH în α-talasemie.');
q('lp4','Precizați care dintre următoarele sunt cauze de reticulocitoză:',['Anemia feriprivă în momentul diagnosticului','Anemia Biermer anterior începerii tratamentului','Anemia aplastică','Anemia posthemoragică','Anemiile hemolitice'],'DE','Feriprivă și Biermer devin regenerative abia la 7–10 zile DUPĂ începerea tratamentului. Aplastica = reticulocitopenie.');
q('lp4','Precizați care dintre următoarele sunt anemii normocitare și normocrome:',['Anemia aplastică','Anemia prin deficit de acid folic','Anemia posthemoragică','Anemia din bolile cronice','Anemia sideroblastică'],'ACD','Normocitare normocrome: posthemoragică, hemolitică, aplastică, siclemia, din bolile cronice.');
q('lp4','Ce tip de anemie se diagnostichează cu ajutorul testului Coombs?',['Anemia posthemoragică','Anemia pernicioasă','Anemia aplastică','Anemia drepanocitară','Anemia imunohemolitică'],'E','Coombs evidențiază anticorpii antieritrocitari → anemii imunohemolitice.');
q('lp4','Hemoliza extravasculară se caracterizează prin:',['Hiperbilirubinemie neconjugată','Hemoglobinemie','Hemoglobinurie','Hemosiderinurie','Creșterea lactat-dehidrogenazei serice'],'AE','Hemoglobinemia, hemoglobinuria (și scăderea haptoglobinei) sunt în PLUS în hemoliza intravasculară.');
q('lp4','Hipercelularitatea medulară pe seria eritrocitară se întâlnește în caz de:',['Creșterea cererii de eritrocite','Infecții/inflamații cronice','Trombocitopenie periferică','Distrucție eritrocitară anormală','Anemiile carențiale după începerea tratamentului'],'ADE','Infecțiile → hiperplazie granulocitară; trombocitopenia periferică → hiperplazie megakariocitară.');
// cazurile din carte
q('lp4','Femeie 45 ani, vegetariană strictă de 3 ani (fără carne, ouă, pește, lactate): arsuri linguale, glosită, ragade comisurale, parestezii faciale, tulburări de memorie. Hb 6,5 g/dL, VEM 118 fL, VDE 21%, acid folic 8,6 ng/mL, vit. B12 84 pg/mL, anticorpi anti-FI negativi. Diagnosticul:',['Anemie megaloblastică prin carență de vitamina B12','Anemie Biermer (pernicioasă autoimună)','Anemie macrocitară','Anemie prin carență de acid folic','Anemie feriprivă'],'AC','B12 < 200 pg/mL, folat normal (3–16). Anticorpii anti-factor intrinsec negativi + dietă vegană → carență de aport, nu Biermer. Semnele neurologice apar în carența de B12, nu de folat.');
q('lp4','Femeie 29 ani, menoragii în ultimul an, astenie, palpitații, limbă roșie depapilată. Hb 7,5 g/dL, VEM 70 fL, HEM 25 pg, CHEM 30 g/dL. Diagnostic și investigații necesare:',['Anemie feriprivă (microcitară, hipocromă)','Se cer sideremia, feritina, CTLF și saturația transferinei','Anemie macrocitară','Se cere electroforeza Hb obligatoriu înaintea feritinei','Anemie hemolitică'],'AB','VEM < 80, HEM < 27, CHEM < 32 → microcitară hipocromă; pierderi menstruale → deficit de fier.');
q('lp4','Bărbat 75 ani, potator cronic, trăiește singur: stomatită angulară, glosită, scădere ponderală. Hb 7,8 g/dL, VEM 107 fL, VDE 18%, acid folic 2,6 ng/mL, vit. B12 354 pg/mL. Diagnosticul cel mai probabil:',['Anemie macrocitară prin carență de acid folic','Anemie prin carență de vitamina B12','Anemie feriprivă','Anemie aplastică','Talasemie'],'A','Folat < 3 ng/mL, B12 normală (200–600). Alcoolismul + alimentația săracă → carență de folat.');
// cazuri noi
q('lp4','Bărbat: eritrocite 3,6 mil/µL, Hb 10,5 g/dL, VEM 74 fL, HEM 23 pg, CHEM 30 g/dL, sideremie 30 µg/dL, CTLF 480 µg/dL, feritină 8 ng/mL. Interpretare:',['Anemie microcitară hipocromă','Anemie feriprivă','Saturația transferinei ≈ 6% (< 15%)','Anemie sideroblastică','Anemie macrocitară'],'ABC','Saturația = sideremie × 100 / CTLF = 30 × 100 / 480 ≈ 6%. În sideroblastică sideremia și feritina CRESC.');
q('lp4','Anemie microcitară hipocromă cu sideremie crescută, feritină crescută și depozite medulare de fier supraîncărcate (Perls):',['Anemie sideroblastică','Anemie feriprivă','Anemie din bolile cronice','Anemie hemolitică autoimună','Anemie aplastică'],'A','Coloraţia Perls: depozite supraîncărcate în sideroblastică, reduse/absente în feriprivă.');
q('lp4','Pacient cu pancitopenie, reticulocite 0,1%, măduvă hipocelulară, după tratament cu cloramfenicol:',['Anemie aplastică','Anemie aregenerativă','Anemie normocitară normocromă','Anemie hemolitică regenerativă','Anemie feriprivă'],'ABC','Hipocelularitatea medulară: idiopatică sau după radiații, benzen, insecticide, cloramfenicol, citostatice.');
q('lp4','Icter acoluric, bilirubină neconjugată crescută, urobilinogen urinar crescut, reticulocitoză, LDH crescut, haptoglobină normală, fără hemoglobinurie:',['Hemoliză extravasculară','Hemoliză intravasculară','Anemie regenerativă','Anemie aplastică','Anemie feriprivă'],'AC','Fără hemoglobinurie/hemoglobinemie și cu haptoglobină normală → hemoliza are loc în sistemul reticuloendotelial.');
q('lp4','Hemoliză cu haptoglobină scăzută, hemoglobinemie, hemoglobinurie și LDH crescut:',['Hemoliză intravasculară','Hemoliză extravasculară pură','Haptoglobina scade pentru că leagă Hb liberă','Poate apărea methemalbumină','Este o anemie aregenerativă'],'ACD','Hemul oxidat se leagă de albumină → methemalbumină.');
q('lp4','Testul fragilității osmotice:',['Normal, hemoliza începe la NaCl 5,0 g/L','Normal, hemoliza e completă la NaCl 3,0 g/L','Sferocitele au fragilitate osmotică crescută','În microsferocitoza ereditară hemoliza începe la 6,0–7,0 g/L','Celulele „în țintă” au fragilitate osmotică crescută'],'ABCD','Celulele mici/hipocrome și cele „în semn de tras la țintă” au fragilitate osmotică SCĂZUTĂ.');
q('lp4','Testul Coombs direct:',['Identifică anticorpii antieritrocitari fixați pe eritrocite','Folosește serul anti-IgG care aglutinează hematiile acoperite de IgG','Identifică anticorpii liberi din ser','Diagnostichează siclemia','Diagnostichează talasemia'],'AB','Coombs indirect = anticorpi antieritrocitari liberi în ser.');
q('lp4','Valori normale ale hemogramei (conform LP):',['Hb 16 ± 2 g/dL la bărbați','Hb 14 ± 2 g/dL la femei','Ht 47 ± 5% la bărbați, 42 ± 5% la femei','Eritrocite 3,7–5,2 mil/µL la femei','VEM 60–80 fL'],'ABCD','VEM normal 80–100 fL.');
q('lp4','Indicii eritrocitari normali:',['VEM 80–100 fL','HEM 27–33 pg','CHEM 32–36 g/dL','VDE 11–15%','CHEM 27–33 pg'],'ABCD','HEM se exprimă în pg/eritrocit, CHEM în g/dL.');
q('lp4','VDE (volumul de distribuție a eritrocitelor) cuantifică:',['Gradul de anizocitoză (heterogenitatea dimensiunii eritrocitelor)','Conținutul mediu de Hb pe eritrocit','Concentrația medie de Hb','Numărul de reticulocite','Fragilitatea osmotică'],'A','VN 11–15%. Crește în carențe (ex. B12: VDE 21%).');
q('lp4','Valori critice ale hemogramei:',['Hb < 5 g/dL — insuficiență cardiacă, risc de deces','Hb > 20 g/dL — blocarea capilarelor prin hemoconcentrație','Ht < 20% — insuficiență cardiacă și deces','Ht > 60% — coagulare spontană a sângelui','Ht > 45% — valoare critică la bărbați'],'ABCD','');
q('lp4','În anemia acută posthemoragică, în primele ore:',['Numărul de eritrocite și Ht rămân nemodificate','Pentru că se pierde concomitent și plasmă','Scad pe măsură ce se corectează deficitul volemic','Reticulocitoza apare imediat, în prima oră','O Hb normală exclude hemoragia acută'],'ABC','Reticulocitoza apare la ~7 zile. O Hb normală NU exclude anemia din hemoragia acută.');
q('lp4','În sarcină:',['Hb scade cu 2–3 g/dL','Scăderea e relativă, prin creșterea disproporționată a volumului plasmatic','Este un exemplu de anemie relativă','Masa eritrocitară scade obligatoriu','Este o anemie hemolitică'],'ABC','');
q('lp4','Eritrocitoza (policitemia) relativă/falsă apare prin:',['Reducerea volumului plasmatic','Creșterea masei eritrocitare totale','Hipoxie cronică','Policitemia vera','Carență de fier'],'A','Policitemia absolută = creșterea masei eritrocitare totale.');
q('lp4','Reticulocitele:',['Valori normale 0,5–1,5% din eritrocite','Sunt eritrocite tinere cu ARN rezidual','Cresc în anemiile hemolitice','Cresc la ~7 zile după o hemoragie acută','Cresc în anemia aplastică'],'ABCD','Anemia aplastică = reticulocitopenie (aregenerativă).');
q('lp4','Reticulocitoza apare în anemia feriprivă:',['La 7–10 zile de la începerea tratamentului cu fier','În momentul diagnosticului','Niciodată','Doar după transfuzie','La 2 luni de tratament'],'A','La fel în anemia Biermer: la 7–10 zile de la tratamentul cu B12.');
q('lp4','Metabolismul fierului — valori normale:',['Sideremie 60–160 µg/dL la bărbați','CTLF 250–450 µg/dL','Saturația transferinei 16–45%','Feritina 15–150 ng/mL la femei','Feritina 300–600 ng/mL la bărbați'],'ABCD','Feritina bărbați 30–400 ng/mL.');
q('lp4','În anemia feriprivă:',['Sideremia scade','CTLF crește','Saturația transferinei < 15%','Feritina scade','Depozitele medulare de fier (Perls) sunt crescute'],'ABCD','Perls: depozite reduse/absente în feriprivă.');
q('lp4','Feritina serică crește în:',['Anemia sideroblastică','Boli hepatice (eliberare din țesuturi lezate)','Cancere','Anemia feriprivă','Menoragii cronice'],'ABC','');
q('lp4','Valori normale ale vitaminelor:',['Vitamina B12 200–600 pg/mL','Acid folic 3–16 ng/mL','Vitamina B12 3–16 ng/mL','Acid folic 200–600 pg/mL','B12 30–400 ng/mL'],'AB','');
q('lp4','Clasificarea morfologică a anemiilor — asocieri corecte:',['Macrocitară normocromă — carență de B12 sau acid folic','Microcitară hipocromă — talasemie','Normocitară normocromă — anemia hemolitică','Microcitară hipocromă — anemia aplastică','Macrocitară — anemia sideroblastică'],'ABC','');
q('lp4','Mecanismele fiziopatologice ale anemiei sunt:',['Deficitul eritropoiezei','Hemoliza exagerată','Hemoragia','Excesul de eritropoietină','Deshidratarea'],'ABC','Unele boli cronice non-hematologice se însoțesc și ele de sindrom anemic.');
q('lp4','Frotiul medular:',['Se obține prin puncție sternală sau la creasta iliacă posterioară','Normal, 2/3 din celularitate e seria granulocitară','Normal, 1/3 sunt precursorii eritrocitari','Coloraţia Perls evaluează depozitele de fier','Normal, 2/3 sunt precursori eritrocitari'],'ABCD','');
q('lp4','Electroforeza hemoglobinei:',['Creșterea HbS — siclemie','Creșterea HbH — α-talasemie','Creșterea HbS — α-talasemie','Diagnostichează anemia feriprivă','Diagnostichează anemia aplastică'],'AB','');
q('lp4','Manifestări orale în anemia feriprivă:',['Stomatită angulară','Glosită atrofică','Sindrom Plummer-Vinson cu disfagie','Perturbarea gustului','Hipertrofie gingivală prin infiltrare'],'ABCD','Hipertrofia gingivală prin infiltrare e tipică leucemiilor (LP5).');
q('lp4','Glosita Hunter (limbă roșie, lucioasă, depapilată, ulcerații dureroase, sensibilitate la acide/condimente) apare în:',['Anemia prin carență de vitamina B12','Anemia prin carență de acid folic','Anemia aplastică','Talasemie','Anemia posthemoragică'],'AB','');
q('lp4','Anemia aplastică are în cavitatea bucală:',['Sângerări importante, spontane sau provocate (trombocitopenie)','Ulcerații orale (granulocitopenie)','Glosita Hunter','Stomatită angulară izolată','Hipertrofie gingivală leucemică'],'AB','');
q('lp4','Anemiile, în general, în medicina dentară:',['Paloarea tegumentelor și mucoaselor','Vindecare lentă a plăgilor','Risc crescut de parodontoză','Hiperplazie gingivală obligatorie','Hipersalivație'],'ABC','');
q('lp4','Siclemia este, după indicii eritrocitari, o anemie:',['Normocitară normocromă','Microcitară hipocromă','Macrocitară normocromă','Megaloblastică','Feriprivă'],'A','Așa o încadrează tabelul din LP (alături de hemolitice, aplastică, posthemoragică, boli cronice).');
q('lp4','Hemograma completă:',['Se face din sânge venos pe anticoagulant','Folosește principiul citometriei de flux','Cuprinde numărul de eritrocite, Hb, Ht și indicii eritrocitari','Este investigația esențială în diagnosticul anemiei','Include obligatoriu frotiul medular'],'ABCD','');

/* ═════════════ LP5 — SERIA LEUCOCITARĂ ═════════════ */
// grilele din carte
q('lp5','În care tip de leucemie este tipică prezența cromozomului Philadelphia?',['LMC','LLC','LAM','LLA','Limfomul Hodgkin'],'A','Ph (cromozom 22 scurt) prezent în > 95% din LMC; gena BCR-ABL.');
q('lp5','Care dintre următoarele condiții patologice reprezintă cauze de limfopenie:',['Imunodeficiențele B, T și mixte','Reacțiile alergice','Parazitozele','SIDA','Septicemiile'],'ADE','Alergiile și parazitozele → eozinofilie.');
q('lp5','Care dintre următoarele maladii reprezintă cauze de eozinofilie:',['Rinita alergică','Reacțiile alergice medicamentoase','LMC','Afecțiunile parazitare','Toate răspunsurile sunt corecte'],'E','Eozinofilia: parazitoze (lambliază, trichineloză), alergii, hemopatii maligne (LMC), metastaze.');
q('lp5','Leucemia mieloidă cronică se caracterizează prin:',['Creșterea numărului de mieloblaști și un număr scăzut de celule mature pe frotiul periferic','Creșterea proliferării limfocitelor mature','Prezența genei BCR-ABL în precursorii granulocitari','Proliferarea malignă a precursorilor seriei granulocitare','Infiltrarea măduvei cu limfocite mici'],'CD','A = LAM; B și E = LLC.');
q('lp5','Următoarele reprezintă cauze de neutrofilie patologică:',['Infecțiile bacteriene acute','Colagenozele','Hipertiroidismul','LMC','Toate cele de mai sus'],'E','');
q('lp5','Care este triada clinică clasică în leucemiile acute?',['Scăderea în greutate','Sindromul anemic','Transpirațiile profuze','Sindromul infecțios','Sindromul hemoragipar'],'BDE','Anemie + granulocitopenie (infecții) + trombocitopenie (hemoragii). Scăderea ponderală și transpirațiile sunt tipice leucemiilor cronice.');
q('lp5','Leucemia limfatică cronică se caracterizează prin:',['Număr crescut de limfoblaști pe frotiul periferic și medular','Creșterea proliferării limfocitelor mature','Cromozom Philadelphia și BCR-ABL','Proliferarea malignă a precursorilor seriei mieloide','Pe frotiul medular, măduva apare infiltrată cu limfocite mici'],'BE','Limfoblaștii = LAL.');
q('lp5','Faza cronică (mieloproliferativă) a LMC se caracterizează prin:',['Prezența formelor intermediare (mielocite, metamielocite) pe frotiul periferic','Creșterea numărului absolut de limfocite peste 100.000/mm³','Eozinofilia și bazofilia','Trombocitoză la debut','În 95% din cazuri proliferează limfocitele B mature'],'ACD','B și E descriu LLC.');
// cazurile din carte
q('lp5','Bărbat 63 ani: oboseală, transpirații nocturne, scădere în greutate. Leucocite 60.000/mm³, trombocite 450.000/mm³, frotiu periferic cu promielocite și metamielocite, cromozom Philadelphia prezent. Diagnosticul:',['Leucemie mieloidă cronică, faza cronică','Reacție leucemoidă','Leucemie acută limfoblastică','Leucemie limfatică cronică','Limfom Hodgkin'],'A','Leucocitoză > 50.000 cu forme intermediare, trombocitoză la debut, Ph + → LMC.');
q('lp5','Băiat 6 ani: febră, astenie, epistaxis, dureri sternale. Hb 6 g/dL, reticulocite 0%, leucocite 44.000/mm³, limfoblaști 80%, trombocite 30.000/mm³. Diagnosticul:',['Leucemie acută limfoblastică (LAL)','Triada leucemiei acute: anemie, infecție, sângerare','Leucemie limfatică cronică','Reacție leucemoidă','Mononucleoză infecțioasă'],'AB','Blaști limfoizi 80%, anemie aregenerativă, trombocitopenie cu epistaxis, febră.');
q('lp5','Bărbat 25 ani, consumator de carne de porc, cu dureri musculare (mai ales deltoizi). Hemoleucograma arată în principal eozinofilie. Diagnosticul suspectat:',['Trichineloză','Lambliază','Leucemie mieloidă cronică','Mononucleoză infecțioasă','Sindrom Felty'],'A','Trichinella spiralis din carne de porc infestată → mialgii + eozinofilie.');
// cazuri noi
q('lp5','Pacient cu pneumonie severă: leucocite 42.000/mm³, neutrofile mature și mielocite/metamielocite în periferie, FAL leucocitară crescută, vitamina B12 normală, fără cromozom Philadelphia:',['Reacție leucemoidă','Leucocitoză reactivă benignă, reversibilă','Leucemie mieloidă cronică','Leucemie acută','Agranulocitoză'],'AB','Reacția leucemoidă: 30.000–50.000/mm³, FAL ↑ (↓ în LMC), B12 N/ușor ↑ (mult ↑ în LMC), Ph absent.');
q('lp5','Elemente care diferențiază LMC de alte cauze de neutrofilie:',['Scăderea marcată a FAL leucocitare','Creșterea vitaminei B12 serice','Cromozom Philadelphia > 95%','Gena BCR-ABL în precursorii granulocitari','FAL leucocitară crescută'],'ABCD','FAL crescută = reacție leucemoidă.');
q('lp5','Pacient cu neutrofile 800/µL după chimioterapie:',['Neutropenie (< 1.500/µL)','Risc de infecții severe bacteriene și fungice','Risc de gingivită, stomatită, candidoză, herpes recurent','Agranulocitoză = absența granulocitelor','Neutrofilie'],'ABC','Agranulocitoza înseamnă absența granulocitelor; 800/µL e neutropenie.');
q('lp5','Formula leucocitară normală (conform LP):',['Neutrofile 55–70%','Eozinofile 1–3%','Bazofile 0–1%','Limfocite 20–40%','Monocite 15–20%'],'ABCD','Monocite 3–7%. Leucocite totale 4.000–10.000/µL.');
q('lp5','Leucocitoza și leucopenia se definesc ca:',['Leucocitoză > 10.000/µL','Leucopenie < 4.000/µL','Leucocitoză > 4.000/µL','Leucopenie < 1.500/µL','Leucocitoză > 50.000/µL'],'AB','< 1.500/µL e pragul pentru neutropenie.');
q('lp5','Neutrofilia fiziologică apare în:',['Sarcină','Efort fizic, stres','Temperaturi extreme','Intervenții chirurgicale','Infecții bacteriene acute'],'ABCD','Mecanism: trecerea celulelor din compartimentul marginal în cel circulant. Infecțiile = neutrofilie patologică.');
q('lp5','Mecanismul neutrofiliei în infecțiile bacteriene:',['Acute — creșterea eliberării din rezervele medulare','Cronice — hiperplazie medulară pe seria granulocitară','Acute — trecerea din compartimentul marginal','Cronice — scăderea distrucției periferice','Acute — infiltrare tumorală medulară'],'AB','');
q('lp5','Cauze de bazofilie:',['Astm bronșic extrinsec, urticarie, șoc anafilactic','Poliartrită reumatoidă, colită ulcerativă','LMC, policitemia vera','Corticoterapie','Hipertiroidism'],'ABC','Corticosteroizii și hipertiroidismul produc bazopenie.');
q('lp5','Cauze de monocitoză:',['TBC, endocardită bacteriană subacută, bruceloză','Mononucleoză infecțioasă','Enterită regională','Leucemii acute, LMC','Corticoterapie'],'ABCD','Corticosteroizii → monocitopenie.');
q('lp5','Cauze de limfocitoză:',['Infecții virale acute (mononucleoză, hepatite, parotidită epidemică)','Sifilis, TBC','Tireotoxicoză, insuficiență CSR','LLC','SIDA'],'ABCD','SIDA → limfopenie.');
q('lp5','Cauze de neutropenie prin creșterea distrucției/utilizării periferice:',['Septicemii, febră tifoidă, TBC miliară','Infecții virale (gripă, rujeolă, hepatite, SIDA)','Sindrom Felty (AR + splenomegalie + neutropenie)','LES și poliartrită reumatoidă (anticorpi antileucocitari)','Aplazie medulară'],'ABCD','Aplazia medulară → scăderea producției.');
q('lp5','Cauze de neutropenie prin scăderea producției medulare:',['Aplazie medulară','Chimioterapie anticanceroasă','Carență de acid folic + vitamina B12 (alcoolici)','Neutropenia ciclică','Septicemie'],'ABCD','');
q('lp5','Sindromul Felty asociază:',['Artrită reumatoidă','Splenomegalie','Neutropenie','Eozinofilie','Limfocitoză'],'ABC','');
q('lp5','Eozinopenia apare:',['După corticosteroizi (tratament)','În sindromul Cushing','În parazitoze','În alergii','În LMC'],'AB','');
q('lp5','Cauze de limfopenie cronică:',['Imunodeficiențe B, T și mixte','Post-radioterapie, citostatice, corticoizi','Aplazii medulare, limfoame','SIDA, LES','Infecții virale acute tip mononucleoză'],'ABCD','');
q('lp5','Diagnosticul de laborator al leucemiilor cuprinde:',['Numărul de leucocite','Frotiul de sânge periferic','Frotiul medular — confirmă diagnosticul (hipercelularitate, infiltrare)','Teste citochimice, citogenetice, imunofenotipare','Biopsia ganglionară cu celule Sternberg-Reed'],'ABCD','Sternberg-Reed = limfom Hodgkin.');
q('lp5','Teste citochimice în leucemiile acute:',['Peroxidaze pozitive — LAM','Esteraze și negru Sudan pozitive — LAM','PAS (glicogen) pozitiv — LAL','PAS pozitiv — LAM','Peroxidaze pozitive — LAL'],'ABC','');
q('lp5','Testele citogenetice în leucemii:',['Relevă anomalii ale cariotipului (deleții, translocații, inversiuni)','Sunt utile pentru prognostic','Evaluează enzimele leucocitare','Măsoară numărul de leucocite','Sunt teste de coagulare'],'AB','Imunofenotiparea studiază antigenele de suprafață.');
q('lp5','Leucemiile acute se caracterizează prin:',['Debut brusc, prognostic sever fără tratament','Proliferarea formelor blastice cu blocarea maturării','Infiltrarea rapidă a măduvei cu suprimarea hematopoiezei','Proliferarea leucocitelor mature, bine diferențiate','Debut insidios cu transpirații și scădere ponderală'],'ABC','D și E descriu leucemiile cronice.');
q('lp5','Leucemiile cronice se caracterizează prin:',['Debut insidios cu transpirații, febră, scădere ponderală','Evoluție mai lentă','Proliferarea leucocitelor mature, bine diferențiate','Prognostic rezervat (2–5 ani)','Triada anemie–infecție–hemoragie de la debut'],'ABCD','');
q('lp5','Infiltrarea gingivală este întâlnită frecvent în:',['Leucemia acută monocitară','Leucemia limfatică cronică','Limfomul Hodgkin','Reacția leucemoidă','Mononucleoza'],'A','LP-ul subliniază și hipertrofia gingivală din leucemia mieloidă acută.');
q('lp5','Leucemia limfatică cronică:',['Limfocite frecvent peste 100.000/mm³','În 95% din cazuri proliferează limfocitele B mature','În 5% din cazuri limfocitele T','Măduvă infiltrată cu limfocite mici','Cromozom Philadelphia prezent'],'ABCD','');
q('lp5','Fazele LMC:',['Cronică: mieloblaști < 10%','Accelerată: mieloblaști 10–19%','Acută (criză blastică): după în medie 3–4 ani','Criza blastică e anunțată de noi anomalii ale cariotipului','Faza cronică: trombocitopenie severă de la debut'],'ABCD','În faza cronică trombocitele sunt inițial crescute.');
q('lp5','Leucemiile în medicina dentară:',['Hipertrofie gingivală (mai ales în leucemia mieloidă acută)','Sângerări gingivale spontane, peteșii (trombocitopenie)','Infecții orale, ulcerații, vindecare întârziată','Procedurile dentare se finalizează înainte de tratamentul leucemiei','Tratamentul dentar se face fără consult oncologic'],'ABCD','E necesar consult oncologic înainte de tratamentul de MD.');
q('lp5','La copiii cu leucemie (după radio-/chimioterapie) pot apărea:',['Carii dentare, gingivită','Microdonție, hipodonție','Hipoplazia smalțului','Dezvoltare perturbată a dentiției','Macrodonție generalizată'],'ABCD','');
q('lp5','Limfoamele:',['Sunt tumori solide ale țesutului limfoid','La debut nu au celule maligne în sângele periferic','Diagnosticul de certitudine necesită biopsie ganglionară','Celulele Sternberg-Reed apar în limfomul Hodgkin','Celulele Sternberg-Reed apar în toate limfoamele non-Hodgkin'],'ABCD','');
q('lp5','Clasificarea OMS a limfoamelor — corespund vechilor limfoame non-Hodgkin:',['Neoplasme cu celule B imature','Neoplasme cu celule B mature','Neoplasme cu celule T imature','Neoplasme cu celule T mature și NK','Limfomul Hodgkin'],'ABCD','');
q('lp5','Prezența pe frotiul periferic a blaștilor, promielocitelor, mielocitelor, metamielocitelor:',['Este patologică','Acestea există normal doar în măduvă','Este normală la adult','Este normală după efort','Apare doar în anemii'],'AB','');
q('lp5','Leucemia acută mieloidă (LAM):',['Proliferarea malignă a precursorilor seriei mieloide','Mieloblaști crescuți, celule mature puține pe frotiu','Infiltrare gingivală frecventă (forma monocitară)','Limfoblaști pe frotiu','Umbre Gumprecht'],'ABC','');
q('lp5','Decesul în leucemii poate apărea prin:',['Sângerări necontrolate','Infecții','Hipertrofie gingivală','Carii','Policitemie'],'AB','Stomatologul poate ajuta la diagnosticul precoce: hemoragii ale mucoaselor, infecții ale cavității bucale și gâtului.');

/* ═════════════ LP6 — HEMOSTAZA ═════════════ */
// grilele din carte
q('lp6','Ce test este preferat pentru urmărirea pacienților care urmează tratament cu antivitamine K?',['INR','APTT','Numărul de eritrocite','TT','Numărătoarea de trombocite'],'A','INR țintă: 2,0–3,0 (embolie, TVP, FiA); 2,5–3,5 (valve mecanice).');
q('lp6','Pentru ce este util testul Koller?',['Identificarea riscului de sângerare înainte de proceduri chirurgicale','Diferențierea între o hepatopatie și deficitul de vitamina K','Diagnosticul de CID','Diferențierea fibrinolizei primare de cea secundară','Niciuna din cele de mai sus'],'B','Vit. K + PT repetat la 48 h: PT se normalizează → deficit de vit. K; nu se corectează → hepatopatie.');
q('lp6','Ce fel de disfuncție plachetară este boala von Willebrand?',['De aderare','De agregare','De secreție','De aderare și agregare','Trombocitopenie'],'A','FvW face puntea dintre glicoproteinele Ib-IX ale trombocitului și colagenul subendotelial → aderare.');
q('lp6','Cum se monitorizează tratamentul cu inhibitori direcți injectabili ai trombinei (argatroban, lepirudină)?',['INR','PT','TT','APTT','Numărul de trombocite'],'D','APTT țintă 1,5–3,0 × media intervalului de referință.');
q('lp6','Cu ajutorul cărui test elucidăm cauza unei trombocitopenii?',['Numărul trombocitelor','Teste de aderare și agregare plachetară','APTT','Frotiul medular','Toate cele de mai sus'],'D','Megacariocite crescute → distrucție periferică; scăzute → scăderea producției medulare.');
q('lp6','Care dintre următoarele sunt adevărate despre heparinele cu greutate moleculară mică (HGMM)?',['Cresc efectul inhibitor al antitrombinei asupra factorului Xa','Sunt antivitamine K','Sunt anticoagulante orale directe','Alungesc APTT','Monitorizarea nu e necesară la pacienții fără complicații'],'AE','Monitorizare prin teste anti-Xa (APTT nu se alungește), necesară în nefropatie, tratament îndelungat, sarcină, sângerare/tromboză.');
q('lp6','Care test explorează calea intrinsecă a coagulării?',['TT','PT','INR','APTT','D-dimerii'],'D','APTT: XII, XI, IX, VIII + calea comună X, V, II, I.');
q('lp6','Testul D-dimerilor este pozitiv în:',['Hemofilie','CID','Terapia trombolitică','Tromboza venoasă profundă','Boala von Willebrand'],'BCD','');
// cazurile din carte
q('lp6','Tânăr 15 ani cu echimoze multiple, tratat cu antibiotice pentru o infecție streptococică. PT 15,5 s (VN 12–15), APTT 42,1 s (VN 25–35). Ce suspicionați?',['Deficit de vitamina K (antibioterapia distruge flora intestinală producătoare)','PT și APTT ambele alungite — factori II, VII, IX, X afectați','Se face testul Koller / dozarea factorilor II, VII, IX, X','Hemofilie A','Trombocitopenie imună'],'ABC','Vitamina K e necesară pentru gama-carboxilarea factorilor II, VII, IX, X.');
q('lp6','Băiat 2 ani cu hemartroză la genunchi și sângerări excesive bucale. Trombocite 384.000/mm³, PT 12,7 s, APTT 80 s. Diagnostic și investigații:',['Hemofilie A sau B','Dozarea factorilor VIII și IX','Deficit de factor VII','Deficit de vitamina K','Trombocitopenie'],'AB','PT normal + APTT alungit → calea intrinsecă (VIII, IX). Hemartrozele sunt tipice hemofiliei.');
// cazuri noi
q('lp6','Pacient cu sepsis: trombocite 40.000/mm³, fibrinogen 90 mg/dL, PT și APTT alungite, TT alungit, PDF crescuți, D-dimeri crescuți. Interpretare:',['Coagulare intravasculară diseminată (CID)','Consum de trombocite și factori','Fibrinoliză secundară','Hemofilie A','Deficit izolat de factor VII'],'ABC','CID: Tr ↓, fibrinogen ↓, TT/PT/APTT ↑, PDF ↑, D-dimeri ↑.');
q('lp6','PT alungit, APTT normal. Ce sugerează?',['Deficit de factor VII','Hepatopatie în stadiu precoce','Tratament cu antivitamine K','Hemofilie A','Tratament cu heparină standard'],'ABC','Și deficitul de vitamina K. Hemofilia și heparina alungesc APTT.');
q('lp6','PT normal, APTT alungit. Cauze posibile:',['Hemofilie A sau B','Boala von Willebrand','Tratament cu heparină standard','Anticoagulant lupic','Deficit de factor VII'],'ABCD','Deficit de factori XII, XI, IX, VIII.');
q('lp6','PT și APTT ambele alungite. Cauze posibile:',['Deficit de factori X, II, V, I','CID','Insuficiență hepatică','Deficit de vitamina K','Hemofilie A izolată'],'ABCD','');
q('lp6','PT și APTT normale la un pacient care sângerează excesiv:',['Deficit de factor XIII','Anomalii ale funcției plachetare','Heparină cu greutate moleculară mică','Hemofilie A','Deficit de factor VII'],'ABC','Dacă și TS, APTT, PT sunt normale: probleme chirurgicale (suturi), hipotermie.');
q('lp6','Valori normale (conform LP):',['Trombocite 150.000–400.000/mm³','APTT 25–35 s','PT 12–15 s','TT 14–21 s','INR 2–3 la persoana netratată'],'ABCD','INR normal 0,8–1 la persoana fără anticoagulante orale.');
q('lp6','Valori normale ale fibrinolizei:',['PDF < 10 mg/L','D-dimeri 20–400 µg/L','Fibrinogen 200–400 mg/dL','D-dimeri < 10 mg/L','PDF 20–400 µg/L'],'ABC','');
q('lp6','Trombocitoză (> 400.000/mm³) apare în:',['Trombocitemie esențială, policitemia vera, LMC la debut','Cancer','La 2 luni după splenectomie','La 2 săptămâni postoperator','Splenomegalie cu sechestrare'],'ABCD','Splenomegalia → trombocitopenie prin sechestrare.');
q('lp6','Trombocitopenie (< 150.000/mm³) apare în:',['Infiltrare medulară (sarcoidoză, carcinom metastatic)','CID, hemoragii severe, dializă, proteze','Purpură trombocitopenică idiopatică','Splenomegalie, expunere la radiații','Artrită reumatoidă, tuberculoză'],'ABCD','AR, TBC și colita ulcerativă sunt cauze de trombocitoză.');
q('lp6','Frotiul de sânge periferic în tulburările trombocitare:',['În trombocitopenii plachetele sunt puține și izolate','În trombocitoze apar în grupuri mari','Trombocite gigante în sindromul Bernard-Soulier','Schizocite în purpura trombotică trombocitopenică','Trombocite gigante în hemofilie'],'ABCD','');
q('lp6','Agregometria și determinarea factorului von Willebrand:',['Nu se efectuează de rutină, doar în unități speciale','Identifică anomalii de aderare, agregare, secreție','Sunt teste screening pentru boala von Willebrand','Sunt incluse în hemoleucogramă','Se folosesc pentru monitorizarea AVK'],'ABC','');
q('lp6','Hemostaza primară:',['Duce la formarea trombului alb trombocitar','Începe cu vasoconstricția reflexă (< 1 minut)','Tromboxanul A2 contribuie la vasoconstricție și agregare','FvW leagă glicoproteinele Ib-IX de colagenul subendotelial','Duce la formarea trombului roșu de fibrină'],'ABCD','Trombul roșu de fibrină = hemostaza secundară (coagularea).');
q('lp6','Coagularea (hemostaza secundară):',['Calea extrinsecă e activată de factorul tisular (factorul III)','Calea intrinsecă e mai lentă, activată de structurile subendoteliale','Ambele căi converg la activarea factorului X','Trombina transformă fibrinogenul în fibrină','Calea intrinsecă e activată de factorul VII'],'ABCD','Factorul VII aparține căii extrinseci.');
q('lp6','APTT este alungit în:',['Hemofilia A (deficit de factor VIII)','Hemofilia B (deficit de factor IX)','CID','Tratament cu heparină standard','Stări de hipercoagulabilitate'],'ABCD','Hipercoagulabilitatea scurtează APTT (la fel și venopuncția traumatică).');
q('lp6','Indicațiile APTT:',['Detectarea hemofiliei A și B','Monitorizarea heparinei standard (țintă 1,5–2,5 ×)','Riscul de sângerare înaintea procedurilor stomatologice','Monitorizarea antivitaminelor K','Monitorizarea NOAC de rutină'],'ABC','AVK → INR. NOAC: fără monitorizare de rutină.');
q('lp6','PT (timpul Quick) este alungit în:',['Hepatopatii','Deficit de vitamina K (malabsorbție de lipide, obstrucție biliară)','CID','Afibrinogenemie / hipofibrinogenemie','Hemofilie A'],'ABCD','PT se alungește când factorii VII, X, II, V, I scad sub 40%.');
q('lp6','PT:',['Explorează calea extrinsecă (factorul VII) și calea comună','E mai sensibil decât APTT în hepatopatii','Se folosește pentru monitorizarea AVK (Sintrom, Trombostop, warfarină)','Este afectat în hemofilie A','Explorează factorii XII și XI'],'ABC','');
q('lp6','INR:',['Exprimare standardizată a PT, independentă de reactivul de tromboplastină','VN 0,8–1 la persoane netratate cu anticoagulante orale','2,0–3,0 la embolie pulmonară, TVP, fibrilație atrială','2,5–3,5 la proteze valvulare sau embolie sistemică recurentă','Se folosește pentru heparina standard'],'ABCD','');
q('lp6','Timpul de trombină (TT) este alungit în:',['Deficitul de fibrinogen','Prezența PDF','CID','Heparinoterapie','Hemofilie B'],'ABCD','TT nu diferențiază fibrinoliza secundară (CID) de cea primară.');
q('lp6','Fibrinogenul este scăzut în:',['Hepatopatii severe','CID','Fibrinoliză primară','Sarcină','Inflamații cronice'],'ABC','Fibrinogenul e reactant de fază acută: crește în inflamații, cancer, IMA, sindrom nefrotic, sarcină, estrogeni.');
q('lp6','Fibrinogenul crescut:',['Apare în IMA și necroză tisulară','Apare în cancer, sarcină, contraceptive orale','Este factor de risc independent pentru boala coronariană și cerebrovasculară','Crește riscul hemoragic','Apare în CID'],'ABC','În CID fibrinogenul e întotdeauna scăzut.');
q('lp6','PDF (produșii de degradare ai fibrinei) sunt crescuți în:',['Fibrinoliza primară și secundară (CID)','Terapia trombolitică','Tromboză, embolie pulmonară','Infarct miocardic','Hemofilie'],'ABCD','PDF provin din fibrinogen și fibrina monomer.');
q('lp6','D-dimerii:',['Provin din degradarea fibrinei polimer (insolubile)','Sunt utili în diagnosticul/excluderea TVP și emboliei pulmonare','Cresc și postoperator, în sarcină, cancer, infecții, arsuri','Provin din degradarea fibrinogenului','Sunt normali în CID'],'ABC','');
q('lp6','Heparina standard (nefracționată):',['Crește efectul inhibitor al antitrombinei asupra trombinei','Se monitorizează prin APTT la 4–6 ore după bolus','Trombocitele se urmăresc zilnic (TIH apare tipic la 2–5 zile)','Antidotul este sulfatul de protamină','Se monitorizează prin INR'],'ABCD','Timpul de înjumătățire al heparinei ≈ 30 minute.');
q('lp6','Trombocitopenia indusă de heparină (TIH):',['Scăderea trombocitelor cu 30–50%','Apare tipic la 2–5 zile de la începerea heparinei','Se întrerupe heparina și se dă un inhibitor de trombină','Se crește doza de heparină','Se tratează cu vitamina K'],'ABC','');
q('lp6','În tratamentul cu heparină se evită:',['Aspirina (inhibă ireversibil funcția plachetară)','Dipiridamolul','AINS','Paracetamolul obligatoriu','Vitamina C'],'ABC','');
q('lp6','Antivitaminele K (acenocumarol, warfarină):',['Inhibă gama-carboxilarea factorilor II, VII, IX, X','Ating nivelul terapeutic în 2–7 zile','Pentru anticoagulare imediată se folosește heparina','Se monitorizează prin APTT','Acționează direct pe factorul Xa'],'ABC','Monitorizare prin INR.');
q('lp6','NOAC (anticoagulante orale directe):',['Dabigatran — inhibitor direct oral al trombinei (IIa)','Rivaroxaban, apixaban — inhibitori directi ai factorului Xa','Indicate în fibrilația atrială non-valvulară','Monitorizarea de rutină nu e disponibilă','Se monitorizează prin INR'],'ABCD','');
q('lp6','Intervenții stomatologice cu risc mare de sângerare, care POT necesita întreruperea anticoagulantelor:',['Extracții dentare complexe','Chirurgie parodontală','Implanturi dentare','Biopsii, elongare coronară','Extracția a 1–3 dinți'],'ABCD','Extracția a 1–3 dinți sau incizia unui abces nu necesită neapărat întreruperea.');
q('lp6','Pentru extracția a 1–3 dinți la un pacient anticoagulat:',['Nu e obligatorie întreruperea anticoagulantului','Intervenția se programează la 18–24 ore de la ultima administrare','Anticoagulantul se reia după 6 ore','Decizia se ia împreună cu cardiologul','Se oprește anticoagulantul cu 2 săptămâni înainte'],'ABCD','Procedura se face la concentrația minimă de anticoagulant.');
q('lp6','Frotiul medular în trombocitopenie: megacariocite crescute înseamnă:',['Mecanism de distrugere periferică','Scăderea producției medulare','Aplazie medulară','Infiltrare tumorală','Rezultat normal'],'A','Megacariocite scăzute → scăderea producției medulare.');
q('lp6','Indicațiile numărătorii de trombocite:',['Epistaxis, sângerări gingivale','Hematurie, menoragie','Suspiciune de tromboze','Monitorizarea AVK','Este test screening inclus în hemoleucogramă'],'ABCE','');
q('lp6','Sindroamele hemoragice se clasifică în:',['Vasculare (purpură vasculară)','Trombocitare (trombocitopenie, trombocitopatie)','Plasmatice (hemofilie, carență de vitamina K, CID)','Eritrocitare','Leucocitare'],'ABC','');
q('lp6','HGMM se monitorizează (anti-Xa) obligatoriu în:',['Nefropatie','Tratament îndelungat','Sarcină','Prezența sângerării sau trombozei','Tromboză necomplicată'],'ABCD','');
q('lp6','Testul Koller: după administrarea de vitamina K, PT se normalizează. Concluzie:',['Deficit de vitamina K','Hepatopatie','Hemofilie','CID','Supradozaj de heparină'],'A','');

/* ═════════════ LP8 — DIABETUL ZAHARAT ═════════════ */
// grilele și cazurile din carte
q('lp8','Pacient 45 ani, supraponderal: scădere ponderală 5 kg într-o lună, poliurie, polidipsie, xerostomie. Glicemie à jeun 140 mg/dL. Ce suspicionați și ce mai cereți?',['Diabet zaharat (simptomatic)','Repetarea glicemiei à jeun (≥ 126 la 2 determinări)','HbA1c','TTGO e obligatoriu înaintea oricărei alte investigații','Hipoglicemie funcțională'],'ABC','140 ≥ 126 + simptome clasice. Confirmare: a doua glicemie à jeun și/sau HbA1c ≥ 6,5%.');
q('lp8','Bărbat 48 ani, DZ tip 2, la control: glicemie à jeun 120 mg/dL, HbA1c 6,5%. Ce putem afirma?',['Diabetul zaharat este bine controlat','Valoarea HbA1c este crescută','A prezentat hiperglicemii persistente în ultimele 2–3 luni','Va avea glicozurie','Va avea corpi cetonici în urină'],'A','Ținte: glicemie à jeun 90–130, HbA1c < 7%. 120 e sub pragul renal de 160–180 → fără glicozurie.');
q('lp8','Bărbat 45 ani, DZ tip 1, după o stare gripală, conștiență deprimată: glicemie 700 mg/dL, glicozurie +++, cetonurie crescută, Na 165 mEq/L, pH 7,30. Cel mai probabil diagnostic:',['Comă cetoacidozică','Comă hiperosmolară','Comă cu acidoză lactică','Comă hipoglicemică','Hipoglicemie'],'A','DZ tip 1 + cetonurie + acidoză (pH < 7,35) + conștiență alterată → comă cetoacidozică. În coma hiperosmolară cetonuria e absentă și pH-ul normal.');
q('lp8','Care dintre următoarele valori ale glicemiei à jeun sunt sugestive pentru diagnosticul de DZ?',['Sub 50–60 mg/dL','Sub 110 mg/dL','Între 70–110 mg/dL','Peste 200 mg/dL','145 mg/dL'],'DE','Prag diagnostic: ≥ 126 mg/dL.');
q('lp8','Pacientă 22 ani, diabetică: vărsături și dureri abdominale de 2 zile, obnubilată, tahipneică, halenă cu miros de mere verzi (acetonă). Diagnosticul cel mai probabil:',['Hipoglicemie','Cetoacidoză diabetică','Colică biliară','Sarcină','Pancreatopatie'],'B','Respirația acidotică (Kussmaul) + mirosul de acetonă.');
q('lp8','Criteriile diagnostice pentru DZ sunt:',['Glicemie à jeun 70–110 mg/dL','Glicemie à jeun ≥ 126 mg/dL (două determinări)','Glicemie ≥ 200 mg/dL fără semne clinice','HbA1c ≥ 6,5%','Glicemie à jeun sub 120 mg/dL'],'BD','Glicemia ocazională ≥ 200 mg/dL contează doar CU simptome.');
q('lp8','Afirmații adevărate despre hemoglobina glicozilată:',['Apreciază glicemia din ultimele 1–2 săptămâni','Este un indice al controlului glicemic chiar și după 2–3 luni','Valori normale 4–7% din Hb totală','Valorile ei scad în hipoalbuminemii','Creșterea glicemiei scade glicozilarea Hb'],'BC','1–2 săptămâni și scăderea în hipoalbuminemie sunt caracteristici ale fructozaminei.');
q('lp8','Ce sugerează prezența unei come hiperosmolare?',['Pacient cu DZ tip 1','Glicemie de 1.000 mg/dL','Absența cetonuriei la o glicemie de 700 mg/dL','Osmolaritate plasmatică > 330 mOsm/L','Acidoză metabolică'],'BCD','CDHO: DZ tip 2, glicemie > 600, osmolaritate > 330, fără cetoză, echilibru acido-bazic normal.');
q('lp8','Glicozuria are drept cauză diabetul zaharat la pacientul:',['Cu glicemie à jeun 90 mg/dL','Cu glicemie à jeun 190 mg/dL','La care glicozuria se asociază cu cetonuria','Căruia i s-a administrat vitamina C','Cu tubulopatie și glicemie normală'],'BC','Glicemie normală + glicozurie → tubulopatie sau reacție fals pozitivă (vitamina C, penicilină).');
// noi
q('lp8','Glicemia à jeun:',['Valori normale 70–100 mg/dL','Reflectă producția hepatică bazală de glucoză','O valoare normală nu exclude diabetul','Sub 50–60 mg/dL indică hipoglicemie chiar fără simptome','O valoare normală exclude diabetul'],'ABCD','');
q('lp8','Interpretarea TTGO (75 g glucoză):',['Normal: à jeun ≤ 109, la 2 h < 140 mg/dL','AGJ: à jeun 110–125, la 2 h < 140','STG: la 2 h 140–199','DZ: à jeun ≥ 126 sau la 2 h ≥ 200','STG: la 2 h ≥ 200'],'ABCD','AGJ și STG = prediabet.');
q('lp8','Glicemie à jeun 115 mg/dL, la 2 h în TTGO 155 mg/dL:',['Alterarea glicemiei à jeun (AGJ)','Scăderea toleranței la glucoză (STG)','Prediabet','Diabet zaharat','Normal'],'ABC','');
q('lp8','Glicemie à jeun 104 mg/dL, TTGO la 2 h = 212 mg/dL:',['Diabet zaharat','Normal','Doar AGJ','Hipoglicemie','STG'],'A','Glicemia bazală normală nu exclude DZ: la 2 h ≥ 200 → DZ.');
q('lp8','Indicațiile TTGO:',['Glicemie à jeun între 110 și 126 mg/dL','Glicozurie persistentă','Gravide cu ereditate diabetică, feți macrosomi, avorturi','Diabet deja confirmat cu glicemie 300 mg/dL','Cetoacidoză diabetică'],'ABC','În DZ confirmat sau în complicații acute TTGO nu se face.');
q('lp8','Condiții pentru efectuarea TTGO:',['75 g glucoză dizolvată în 250–300 mL apă','Glicemie à jeun, la 1 oră și la 2 ore','3 zile anterior, regim fără restricție de hidrocarbonați','Se exclud stresul, intervențiile chirurgicale, bolile febrile','100 g glucoză i.v.'],'ABCD','');
q('lp8','Hemoglobina glicozilată (HbA1c) se determină pentru monitorizare:',['La 3–4 luni la DZ tip 1','La 6 luni la DZ tip 2','La 2 luni în DZ gestațional','Săptămânal la DZ tip 2','O dată pe an la DZ tip 1'],'ABC','Reflectă glicemia pe ~2–3 luni (viața hematiei = 120 zile).');
q('lp8','Fructozamina:',['Reflectă controlul glicemic din ultimele 1–2 săptămâni','Scade în hipoalbuminemie (sindrom nefrotic, ciroză)','E utilă când HbA1c e greu de interpretat (anemii, hemoliză, Hb patologice)','E utilă în sarcină','Reflectă ultimele 3 luni'],'ABCD','VN 200–285 µmol/L la albumină 5 g/dL.');
q('lp8','Glicozuria:',['Normal e absentă calitativ (< 0,5 g/zi cantitativ)','Pragul renal la filtrare normală e glicemia de 160–180 mg/dL','În glomerulopatia diabetică poate lipsi la glicemii de 160–180','Tubulopatia dă glicozurie la glicemie normală','Glicozuria la glicemie normală permite diagnosticul de DZ'],'ABCD','Tubulopatia: glicozurie fără valoare diagnostică pentru DZ.');
q('lp8','Reacții fals pozitive pentru glicozurie (metode reducătoare) apar prin:',['Vitamina C','Penicilină','Fructoză, galactoză, pentoze','Acid homogentizinic, fenoli, dextran, creatinină','Metodele enzimatice'],'ABCD','Metodele enzimatice EXCLUD reacțiile fals pozitive.');
q('lp8','Corpii cetonici:',['Sunt acetona, acidul β-hidroxibutiric și acidul acetilacetic','Normal sunt absenți în urină','Cetonuria în DZ tip 1 indică decompensare metabolică (cetoacidoză)','Apar și în inaniție, vărsături/diaree prelungite','Normal sunt 50–100 mg/dL în urină'],'ABCD','Cantitativ: 1,5–3,5 mg/dL.');
q('lp8','Cetonurie în afara diabetului apare în:',['Inaniție','Diaree / vărsături prelungite','Tireotoxicoză severă, acromegalie activă','Efort fizic intens la neantrenați, stres prelungit','Hipotiroidism'],'ABCD','');
q('lp8','Diferențe DZ tip 1 vs tip 2 (conform LP):',['Tip 1: debut < 40 ani, deficit ABSOLUT de insulină','Tip 2: debut > 40 ani, deficit RELATIV, 80% obezi','Tip 1: complicație acută majoră — coma cetoacidozică','Tip 2: complicație acută majoră — coma hiperosmolară','Tip 1: tratament cu antidiabetice orale'],'ABCD','Tip 1: insulină obligatoriu toată viața.');
q('lp8','Simptomele clinice ale diabetului:',['Poliurie osmotică (diureză > 2000 mL/24 h)','Polidipsie','Xerostomie','Polifagie și scădere ponderală','Bradicardie'],'ABCD','');
q('lp8','Alte tipuri specifice de DZ (secundare):',['Pancreatite cronice, neoplasm pancreatic, fibroză chistică','Corticoterapie, tiazide','Sindrom Cushing, feocromocitom, acromegalie, hipertiroidism','Rubeolă congenitală, citomegalovirus, virusul urlian','Hipotiroidism'],'ABCD','Hipotiroidismul scade glicemia.');
q('lp8','Glicemia scade (hipoglicemie) în:',['Hipopituitarism, boala Addison, hipotiroidism','Insulinom, deficit de glucagon','Tratament cu insulină sau hipoglicemiante orale','Intoxicații hepatice severe (arsenic, cloroform, CCl4)','Feocromocitom'],'ABCD','Feocromocitomul crește glicemia (catecolamine).');
q('lp8','Hipoglicemia:',['Glicemie < 70 mg/dL cu simptome de neuroglicopenie și contrareglare','Exogenă: insulină, antidiabetice orale, alcool','Endogenă organică: insulinom','Endogenă funcțională: idiopatică, rezecții gastrice/intestinale','Glicemie < 100 mg/dL'],'ABCD','');
q('lp8','Insulinemia:',['VN 6–26 µU/mL','Scăzută în DZ','Crescută în insulinom, obezitate (insulinorezistență), acromegalie, Cushing','Necesită post ≥ 8 h și oprirea antidiabeticelor','Crescută în DZ tip 1'],'ABCD','Anticorpii antiinsulină interferă cu determinarea.');
q('lp8','Peptidul C:',['VN 0,78–1,89 ng/mL','Crește în insulinom și insuficiență renală','Scade în falsa hipoglicemie prin supradozaj de insulină','Se eliberează echimolar cu insulina','Se degradă predominant hepatic'],'ABCD','Insulina se metabolizează mai ales hepatic; peptidul C mai ales renal.');
q('lp8','Pacient cu hipoglicemie, insulină crescută și peptid C scăzut:',['Administrare exogenă de insulină (supradozaj)','Insulinom','Insuficiență renală','Transplant de pancreas','Obezitate'],'A','Insulina exogenă nu conține peptid C.');
q('lp8','DZ tip 1 se asociază cu antigenele HLA:',['B8','B15','DR3','DR4','B27'],'ABCD','HLA-B27 = spondilartrite.');
q('lp8','Control glicemic „acceptabil” la diabetic:',['Glicemie à jeun 90–130 mg/dL','La 1 oră după masă < 180 mg/dL','La 2 ore după masă < 150 mg/dL','HbA1c < 7% (la vârstnici acceptat 8%)','HbA1c < 5%'],'ABCD','');
q('lp8','Profilul glicemic:',['Glicemie la 7:00 à jeun','La 1–2 ore după fiecare din cele 5 mese','La 24:00','La 3:00, când glicemia e cea mai mică','La 3:00, când glicemia e cea mai mare'],'ABCD','');
q('lp8','Criteriile de prediabet:',['Glicemie à jeun 110–125 mg/dL (AGJ)','TTGO la 2 h 140–199 mg/dL (STG)','HbA1c 5,7–6,4%','HbA1c ≥ 6,5%','Glicemie à jeun ≥ 126'],'ABC','');
q('lp8','Cetoacidoza diabetică (CAD):',['Cea mai frecventă complicație metabolică acută a DZ tip 1','Triada: hiperglicemie > 250 mg/dL, cetoză, acidoză metabolică','Acidoză metabolică cu anioni nedeterminați crescuți','Frecvent hipopotasemie prin diureză osmotică','pH normal'],'ABCD','');
q('lp8','În cetoacidoza diabetică, ionograma și biochimia arată:',['K⁺ frecvent scăzut (VN 3,5–4,5 mmol/L)','Na⁺ scăzut (diluțional) sau crescut (pierdere de apă)','Osmolaritate crescută','Uree și creatinină crescute prin deshidratare','Corpi cetonici absenți'],'ABCD','ECG: modificări date mai ales de potasemie.');
q('lp8','Na⁺ 140, K⁺ 5, glicemie 540 mg/dL, uree 60 mg/dL. Osmolaritatea = 2 × (Na + K) + glicemie/18 + uree/6:',['≈ 330 mOsm/L — crescută','≈ 290 mOsm/L — normală','≈ 360 mOsm/L','≈ 300 mOsm/L','≈ 250 mOsm/L'],'A','2 × 145 + 30 + 10 = 330 (VN 275–295).');
q('lp8','Coma diabetică hiperosmolară (CDHO):',['Apare la pacienții cu DZ tip 2','Glicemie > 600 mg/dL','Osmolaritate > 330 mOsm/L','Corpi cetonici serici normali, cetonurie absentă','Acidoză metabolică severă'],'ABCD','Echilibrul acido-bazic e normal.');
q('lp8','Vârstnic cu DZ tip 2, confuz: glicemie 920 mg/dL, osmolaritate 360 mOsm/L, cetonurie absentă, pH 7,39:',['Comă diabetică hiperosmolară','Cetoacidoză diabetică','Comă hipoglicemică','Acidoză lactică','Normal'],'A','');
q('lp8','Neuropatia diabetică senzitivă se evaluează prin:',['Monofilament Semmes-Weinstein de 10 g (sensibilitate tactilă)','Diapazon 128 Hz (sensibilitate vibratorie)','Ac (sensibilitate dureroasă)','Cald/rece (sensibilitate termică)','Spirometrie'],'ABCD','Neperceperea monofilamentului = pierderea sensibilității protective.');
q('lp8','Neuropatia autonomă diabetică:',['Tahicardie de repaus','Hipotensiune ortostatică','Scăderea variabilității FC la respirație profundă pe ECG','Bradicardie de repaus','Hipertensiune ortostatică'],'ABC','');
q('lp8','Macroangiopatia diabetică — boala coronariană se explorează:',['Ischemia silențioasă — Holter și angiografie','Angina stabilă — ECG și ecocardiografie','IMA — ECG și biomarkeri de necroză','IMA — doar HbA1c','Angina — TTGO'],'ABC','');
q('lp8','Complicații ale diabetului cu implicații în medicina dentară:',['Vindecare lentă a plăgilor, abcese periapicale/periodontale','Gingivită, parodontoză, halitoză','Xerostomie, sialoză, candidoză bucală','Disgeuzie (hipogeuzie, ageuzie), glosodinie, fragilitate osoasă','Hipersalivație și hipertrofie gingivală leucemică'],'ABCD','');
q('lp8','Glucometrele (sânge capilar) pot da erori prin:',['Modificări ale hematocritului','Calibrare pentru 60–160 mg/dL','Administrare parenterală de alte glucide decât glucoza','Ora determinării','Culoarea pielii'],'ABC','');
q('lp8','Hiperglicemia apare, în afara DZ, în:',['Feocromocitom, acromegalie, Cushing, tireotoxicoză','Pancreatită acută și cronică, fibroză chistică, hemocromatoză','Efort intens, arsuri severe, șoc, IMA, AVC','Boala Addison','Hipopituitarism'],'ABC','Addison și hipopituitarismul scad glicemia.');
q('lp8','Diabetul gestațional:',['Apare în a 2-a jumătate a sarcinii','HbA1c se monitorizează la 2 luni','Fructozamina e utilă (turnover modificat al Hb)','Apare doar în primul trimestru','Nu necesită monitorizare'],'ABC','');

/* ═════════════ FIȘE ═════════════ */
// LP4
c('lp4','Eritrocite','B 4,2–5,9 mil/µL · F 3,7–5,2 mil/µL');
c('lp4','Hemoglobină','B 16 ± 2 g/dL · F 14 ± 2 g/dL. Critic: < 5 g/dL insuficiență cardiacă; > 20 g/dL blocarea capilarelor');
c('lp4','Hematocrit','B 47 ± 5% · F 42 ± 5%. Critic: < 20% insuficiență cardiacă; > 60% coagulare spontană');
c('lp4','VEM','80–100 fL. < 80 microcitar · > 100 macrocitar');
c('lp4','HEM / CHEM','HEM 27–33 pg/E · CHEM 32–36 g/dL (scad → hipocromie)');
c('lp4','VDE','11–15% — gradul de anizocitoză');
c('lp4','Reticulocite','0,5–1,5% din eritrocite');
c('lp4','Reticulocitoză (anemii regenerative)','Feriprivă și Biermer la 7–10 zile de la tratament · posthemoragică la 7 zile · hemolitice');
c('lp4','Reticulocitopenie','Anemii hipo-/aregenerative: anemia aplastică');
c('lp4','Microcitare hipocrome','Feriprivă, sideroblastică, talasemia');
c('lp4','Macrocitare normocrome','Carență de vitamina B12, carență de acid folic');
c('lp4','Normocitare normocrome','Posthemoragică, hemolitică, aplastică, siclemia, din bolile cronice');
c('lp4','Sideremie','B 60–160 · F 50–150 µg/dL; ↓ feriprivă, ↑ sideroblastică');
c('lp4','CTLF','250–450 µg/dL (transferina); ↑ în feriprivă');
c('lp4','Saturația transferinei','Sideremie × 100 / CTLF; VN 16–45%; < 15% în feriprivă');
c('lp4','Feritina','B 30–400 · F 15–150 ng/mL; ↓ feriprivă; ↑ sideroblastică, hepatopatii, cancere');
c('lp4','Vitamina B12 / acid folic','B12 200–600 pg/mL · folat 3–16 ng/mL');
c('lp4','Coloraţia Perls (măduvă)','Fier supraîncărcat în sideroblastică; redus/absent în feriprivă');
c('lp4','Frotiu medular normal','2/3 seria granulocitară, 1/3 precursori eritrocitari; puncție sternală sau creastă iliacă posterioară');
c('lp4','Hipocelularitate medulară','Idiopatică sau radiații, benzen, insecticide, cloramfenicol, citostatice → pancitopenie');
c('lp4','Fragilitate osmotică','Normal: începe la NaCl 5,0 g/L, completă la 3,0 g/L. Sferocitoză: începe la 6–7 g/L (crescută)');
c('lp4','Hemoliză extravasculară','Bilirubină neconjugată ↑, icter acoluric, urobilinogen ↑, pleiocromie fecală, reticulocitoză, LDH ↑');
c('lp4','Hemoliză intravasculară (în plus)','Haptoglobină ↓, hemoglobinemie, hemoglobinurie, methemalbumină');
c('lp4','Electroforeza Hb','HbS ↑ siclemie · HbH ↑ α-talasemie');
c('lp4','Coombs','Direct: anticorpi fixați pe hematii · indirect: anticorpi liberi în ser → anemii imunohemolitice');
c('lp4','Feriprivă — gură','Stomatită angulară, glosită atrofică, Plummer-Vinson (disfagie), tulburări de gust');
c('lp4','B12 / folat — gură','Glosita Hunter: limbă roșie, lucioasă, depapilată, ulcerații dureroase');
c('lp4','Aplastică — gură','Sângerări orale (trombocitopenie) + ulcerații (granulocitopenie)');
c('lp4','Anemie relativă','Număr normal de eritrocite, fals scăzut prin creșterea volumului plasmatic (sarcină: Hb −2–3 g/dL)');
// LP5
c('lp5','Leucocite','4.000–10.000/µL. Leucocitoză > 10.000 · leucopenie < 4.000');
c('lp5','Formula leucocitară','NE 55–70% · EO 1–3% · BA 0–1% · LY 20–40% · MO 3–7%');
c('lp5','Neutropenie / agranulocitoză','Neutrofile < 1.500/µL / absența granulocitelor → infecții severe, ulcerații orale');
c('lp5','Neutrofilie fiziologică','Sarcină, temperaturi extreme, stres, efort, intervenții (trecere din compartimentul marginal)');
c('lp5','Neutrofilie patologică','Infecții bacteriene, IMA, arsuri, colagenoze, hipertiroidism, gută, cetoacidoză, LMC, policitemia vera');
c('lp5','Reacție leucemoidă','30.000–50.000/mm³, reversibilă; FAL ↑, B12 N/ușor ↑, fără Philadelphia');
c('lp5','Eozinofilie','Parazitoze (lambliază, trichineloză), alergii (penicilină, astm, urticarie), LMC, metastaze');
c('lp5','Bazofilie','Alergii (astm extrinsec, urticarie, anafilaxie), PR, colită ulcerativă, LMC, policitemia vera');
c('lp5','Monocitoză','TBC, endocardită subacută, bruceloză, mononucleoză, enterită regională, leucemii, tumori sân/ovar/rinichi');
c('lp5','Limfocitoză','Viroze acute (mononucleoză, hepatite, oreion), sifilis, TBC, tireotoxicoză, insuficiență CSR, LLC');
c('lp5','Eozinopenie / bazopenie / monocitopenie','Corticosteroizi (și Cushing); bazopenie și în hipertiroidism; monocitopenie în stres, aplazie, leucemii acute');
c('lp5','Limfopenie','Acută: septicemii, pneumonii, stres. Cronică: imunodeficiențe, radio-/chimioterapie, corticoizi, limfoame, SIDA, LES');
c('lp5','Sindrom Felty','Artrită reumatoidă + splenomegalie + neutropenie');
c('lp5','Citochimie','Peroxidaze, esteraze, negru Sudan + → LAM · PAS + → LAL');
c('lp5','Triada leucemiilor acute','Anemie severă + granulocitopenie (infecții, ulcerații) + trombocitopenie (hemoragii)');
c('lp5','LLC','Limfocite mature mici, adesea > 100.000/mm³; 95% B, 5% T; măduvă infiltrată cu limfocite mici');
c('lp5','LMC — faza cronică','Leucocite > 50.000, mielocite/metamielocite, mieloblaști < 10%, eozinofilie + bazofilie, trombocitoză inițial');
c('lp5','LMC — faze','Accelerată: mieloblaști 10–19% · criză blastică după ~3–4 ani');
c('lp5','LMC vs alte neutrofilii','FAL ↓↓, B12 ↑, Philadelphia > 95%, gena BCR-ABL');
c('lp5','Infiltrare gingivală','Frecventă în leucemia acută monocitară (și mieloidă acută)');
c('lp5','Leucemii în MD','Hipertrofie gingivală, sângerări, peteșii, infecții, ulcerații, mobilitate dentară; consult oncologic; tratamentul dentar se termină înainte de chimioterapie');
c('lp5','Limfoame','Tumori solide limfoide; diagnostic: biopsie ganglionară; Sternberg-Reed doar în Hodgkin');
// LP6
c('lp6','Trombocite','150.000–400.000/mm³. Trombocitoză > 400.000 · trombocitopenie < 150.000');
c('lp6','APTT','25–35 s. Calea intrinsecă (XII, XI, IX, VIII) + comună (X, V, II, I); heparină standard: țintă 1,5–2,5 ×');
c('lp6','PT (Quick)','12–15 s. Calea extrinsecă (VII) + comună; monitorizează AVK; alungit dacă factorii scad < 40%');
c('lp6','INR','0,8–1 netratat · 2,0–3,0 embolie/TVP/FiA · 2,5–3,5 valve mecanice, embolie recurentă');
c('lp6','TT','14–21 s; alungit în deficit de fibrinogen, PDF, CID, heparină');
c('lp6','Fibrinogen','200–400 mg/dL. ↓ hepatopatii severe, CID, fibrinoliză primară. ↑ IMA, cancer, inflamații, sarcină, estrogeni');
c('lp6','PDF / D-dimeri','PDF < 10 mg/L · D-dimeri 20–400 µg/L');
c('lp6','PT ↑, APTT N','Deficit de VII: hepatopatie precoce, deficit de vitamina K, AVK');
c('lp6','PT N, APTT ↑','XII, XI, IX, VIII: hemofilie A/B, von Willebrand, heparină, anticoagulant lupic');
c('lp6','PT ↑, APTT ↑','X, II, V, I: CID, insuficiență hepatică, deficit de vitamina K');
c('lp6','PT N, APTT N, sângerare','Deficit de XIII, disfuncție plachetară, HGMM; sau cauză chirurgicală / hipotermie');
c('lp6','CID','Tr ↓, fibrinogen ↓, TT ↑, PDF ↑, PT ↑, APTT ↑, D-dimeri ↑');
c('lp6','Test Koller','Vitamina K, PT repetat după 48 h: se normalizează → deficit de vit. K; nu → hepatopatie');
c('lp6','Frotiu medular în trombocitopenie','Megacariocite ↑ → distrugere periferică · ↓ → producție medulară scăzută');
c('lp6','Boala von Willebrand','Defect de ADERARE (FvW leagă GP Ib-IX de colagen)');
c('lp6','Heparina standard','Antitrombină → trombină; APTT la 4–6 h după bolus; trombocite zilnic; antidot protamină; t½ ~30 min');
c('lp6','TIH','Trombocite ↓ 30–50% la 2–5 zile → oprești heparina, dai inhibitor de trombină');
c('lp6','AVK','Blochează gama-carboxilarea II, VII, IX, X; efect în 2–7 zile; monitorizare INR');
c('lp6','HGMM','Antitrombină → Xa; monitorizare anti-Xa doar în nefropatie, tratament lung, sarcină, sângerare/tromboză');
c('lp6','Argatroban / lepirudină','Înlocuiesc heparina în TIH; APTT țintă 1,5–3 ×');
c('lp6','NOAC','Dabigatran (IIa); rivaroxaban, apixaban (Xa); fără monitorizare de rutină');
c('lp6','Anticoagulant și stomatologie','Risc mare (extracții complexe, chirurgie parodontală, implanturi, biopsii) → poate necesita întrerupere. 1–3 dinți / abces → la 18–24 h de la ultima doză, reluare după 6 h');
c('lp6','Trombocitoză — cauze','Trombocitemie esențială, policitemia vera, LMC, cancer, ciroză, post-splenectomie (2 luni), postoperator (2 săpt.), PR, TBC, colită ulcerativă');
c('lp6','Trombocitopenie — cauze','Infiltrare medulară, consum (CID, hemoragii, dializă, proteze, uremie), PTI, radiații, splenomegalie');
// LP8
c('lp8','Glicemie à jeun','70–100 mg/dL; ≥ 126 (2 determinări) → DZ; < 50–60 → hipoglicemie');
c('lp8','Criterii DZ (ADA)','À jeun ≥ 126 · TTGO 2 h ≥ 200 · simptome + glicemie ocazională ≥ 200 · HbA1c ≥ 6,5%');
c('lp8','Prediabet','AGJ 110–125 · STG 140–199 la 2 h · HbA1c 5,7–6,4%');
c('lp8','TTGO','75 g glucoză în 250–300 mL apă; glicemie la 0, 1 h, 2 h; 3 zile fără restricție de glucide');
c('lp8','Interpretare TTGO','Normal ≤ 109 / < 140 · AGJ 110–125 / < 140 · STG < 126 / 140–199 · DZ ≥ 126 / ≥ 200');
c('lp8','HbA1c','VN 4–7%; reflectă ~2–3 luni; la 3–4 luni (tip 1), 6 luni (tip 2), 2 luni (gestațional)');
c('lp8','Fructozamina','200–285 µmol/L; ultimele 1–2 săptămâni; scade în hipoalbuminemie; utilă în anemii, hemoliză, sarcină');
c('lp8','Glicozurie','Absentă / < 0,5 g/zi; prag renal 160–180 mg/dL; fals pozitive: vit. C, penicilină, alte glucide');
c('lp8','Corpi cetonici','Acetonă, β-hidroxibutirat, acetilacetat; absenți în urină (1,5–3,5 mg/dL cantitativ)');
c('lp8','DZ tip 1 vs tip 2','Tip 1: < 40 ani, deficit absolut, greutate normală, CAD, insulină. Tip 2: > 40 ani, relativ, 80% obezi, CDHO, ADO');
c('lp8','Simptome DZ','Poliurie (> 2000 mL/24 h), polidipsie, xerostomie, polifagie, scădere ponderală');
c('lp8','Insulinemie','6–26 µU/mL; ↓ DZ; ↑ insulinom, obezitate, acromegalie, Cushing');
c('lp8','Peptid C','0,78–1,89 ng/mL; ↑ insulinom, insuficiență renală, transplant; ↓ supradozaj de insulină, pancreatectomie');
c('lp8','HLA în DZ tip 1','B8, B15, DR3, DR4');
c('lp8','Control glicemic acceptabil','À jeun 90–130 · 1 h postprandial < 180 · 2 h < 150 · HbA1c < 7% (vârstnici 8%)');
c('lp8','Cetoacidoză (CAD)','Glicemie > 250 + cetoză + acidoză metabolică cu AN ↑; K⁺ adesea ↓; tip 1');
c('lp8','Comă hiperosmolară (CDHO)','Glicemie > 600, osmolaritate > 330, fără cetoză, pH normal; tip 2');
c('lp8','Osmolaritate','2 × (Na + K) + glicemie/18 + uree/6; VN 275–295 mOsm/L');
c('lp8','Hipoglicemie','< 70 mg/dL + simptome. Exogenă: insulină, ADO, alcool. Endogenă: insulinom, funcțională');
c('lp8','Neuropatie diabetică','Monofilament 10 g, diapazon 128 Hz, ac, cald/rece; autonomă: tahicardie, hipotensiune ortostatică');
c('lp8','DZ în medicina dentară','Vindecare lentă, gingivită, parodontoză, xerostomie, candidoză, abcese, disgeuzie, glosodinie, halitoză');
