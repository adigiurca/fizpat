/* Banca de grile + fișe — Fiziopatologie LP (UMFT, MD anul II)
   Sursă principală: Îndreptar practic de fiziopatologie clinică (coord. D. Muntean, UMFT 2016).
   q(topic, întrebare, [5 variante], "litere corecte", explicație)  — 1 literă = CS, mai multe = CM
   c(topic, față, verso) */
const TOPICS = [
  ['str','Stres, burnout, markeri tumorali'],
  ['inf','Inflamație și hipersensibilitate'],
  ['feb','Febră și durere'],
  ['resp','Explorare respiratorie'],
  ['hta','HTA și arteriopatii'],
  ['ecg','ECG'],
  ['card','Biomarkeri cardiaci, test de efort'],
  ['fc','Metabolism fosfo-calcic'],
  ['endo','Endocrin (CSR, tiroidă)'],
  ['nutr','Nutriție și lipide'],
  ['rosu','Seria roșie (anemii)'],
  ['alb','Seria albă (leucocite)'],
  ['hem','Hemostază și anticoagulante'],
  ['dig','Digestiv și pancreas'],
  ['fic','Ficat și icter'],
  ['he','Hidro-electrolitic'],
  ['ab','Acido-bazic'],
  ['ren','Rinichi și urină'],
  ['dz','Diabet și hipoglicemii'],
  ['prot','Proteine, acid uric, reumatologie']
];
const Q = [], C = [];
function q(t, text, o, a, e) { Q.push({ t, q: text, o, a: a.split('').map(x => 'ABCDE'.indexOf(x)), e }); }
function c(t, f, b) { C.push({ t, f, b }); }

/* ───────── STRES, BURNOUT, MARKERI TUMORALI ───────── */
q('str','Chestionarul MSSQ (stresul la studenții la medicină):',['are 22 de itemi pe o scală 0–6','are 40 de itemi grupați în 6 domenii','fiecare item se notează de la 0 (fără stres) la 4 (stres sever)','are valoare diagnostică pentru depresie','un scor de 2,01–3 înseamnă stres ridicat'],'BCE','MSSQ: 40 itemi, 6 domenii, notare 0–4. Interpretare: 0–1 ușor, 1,01–2 moderat, 2,01–3 ridicat, 3,01–4 sever.');
q('str','Un student are scorul MSSQ 3,4 pe un domeniu. Interpretarea:',['stres ușor','stres moderat','stres ridicat','stres sever','scor invalid'],'D','3,01–4 = stres sever.');
q('str','Inventarul Maslach (MBI) pentru burnout:',['are 22 de itemi','folosește o scală de frecvență 0–6','evaluează epuizarea emoțională, depersonalizarea și realizările personale','pune diagnosticul de certitudine de burnout','are 40 de itemi'],'ABC','MBI: 22 itemi, scală 0–6, 3 secțiuni. Nu are valoare de diagnostic, doar orientativă.');
q('str','Burnout-ul la MBI se asociază cu:',['epuizare emoțională crescută','depersonalizare crescută','realizări personale crescute','realizări personale scăzute','depersonalizare scăzută'],'ABD','Profilul de burnout: epuizare și depersonalizare mari, realizare personală scăzută.');
q('str','Markeri tumorali folosiți și pentru screening:',['PSA','calcitonina','CEA','CA 125','AFP'],'AB','Doar PSA (prostată) și calcitonina (carcinom medular tiroidian) au rol de screening.');
q('str','Utilizări clinice corecte ale markerilor tumorali:',['monitorizarea răspunsului la tratament','detecția recidivei','diagnosticul de certitudine al cancerului','prognostic','stadializare'],'ABDE','Markerii nu pun diagnosticul de certitudine — acesta e histopatologic.');
q('str','Scorul ROMA (risc de cancer ovarian) se calculează din:',['CA 125 și HE4','CA 19-9 și CEA','PSA și PSA liber','AFP și β-hCG','CA 15-3 și CEA'],'A','ROMA = CA 125 + HE4, cu praguri diferite pre- și postmenopauză.');
q('str','Un raport PSA liber/PSA total scăzut (mult sub 25%) sugerează:',['hipertrofie benignă de prostată','cancer de prostată','prostatită acută','valoare normală','eroare de laborator'],'B','Normal ~25%. Raport scăzut → probabilitate crescută de cancer.');
q('str','Markeri oncofetali:',['CEA','AFP','PSA','calcitonina','CA 15-3'],'AB','CEA și AFP sunt oncofetali; PSA e proteină tisulară, calcitonina e hormon.');
c('str','MSSQ — structură','40 itemi, 6 domenii, notare 0–4. 0–1 ușor · 1,01–2 moderat · 2,01–3 ridicat · 3,01–4 sever');
c('str','MBI — structură','22 itemi, scală 0–6. Epuizare emoțională, depersonalizare, realizări personale. Fără valoare diagnostică.');
c('str','Markeri cu rol de screening','Doar PSA și calcitonina');
c('str','Scor ROMA','CA 125 + HE4 (cancer ovarian), praguri pre/postmenopauză');
c('str','Raport PSA liber/total','Normal ~25%; scăzut → suspiciune de cancer prostatic');

/* ───────── INFLAMAȚIE ───────── */
q('inf','Leucocite 14.500/mm³, neutrofile 82%, PCR 140 mg/L, fibrinogen 620 mg/dL. Interpretare:',['leucocitoză cu neutrofilie','sindrom inflamator','sugestiv pentru infecție bacteriană acută','limfocitoză','valori normale'],'ABC','Leucocite >10.000, NE >70%, PCR >100 mg/L (tipic bacterian), fibrinogen >400.');
q('inf','Valori normale ale reactanților de fază acută:',['PCR < 5 mg/L','fibrinogen 200–400 mg/dL','VSH 3–15 mm/h la bărbatul sub 50 ani','fibrinogen 2–4 mg/dL','PCR < 50 mg/L'],'ABC','PCR <5 mg/L; fibrinogen 200–400 mg/dL; VSH bărbat <50 ani 3–15, femeie <50 ani 7–20.');
q('inf','Formula leucocitară normală la adult:',['neutrofile 50–70%','eozinofile 1–4%','bazofile 0–1%','limfocite 60–80%','monocite 30–40%'],'ABC','LY 20(25)–40%, MO 3–11% (2–8%).');
q('inf','Electroforeza în inflamația acută arată:',['albumine scăzute','α1-globuline crescute','α2-globuline crescute','γ-globuline cu vârf monoclonal','albumine crescute'],'ABC','Inflamația acută: ↓ albumine, ↑ α1 și α2. Inflamația cronică: ↑ și γ (policlonal).');
q('inf','Electroforeza normală — procente:',['albumine 50–60%','α1 3–6%','α2 7–10%','β 11–14%','γ 40–50%'],'ABCD','γ normal 15–23%.');
q('inf','Testarea hipersensibilității de tip I:',['IgE totale > 150 UI/mL sugerează atopie','IgE specifice > 0,35 UI/mL sunt pozitive','prick-test pozitiv la papulă ≥ 3 mm la 15 minute','IDR la tuberculină se citește la 15 minute','tipul I e mediat de IgG'],'ABC','Tipul I e mediat de IgE. IDR la PPD (tip IV) se citește la 48–72 h.');
q('inf','IDR la tuberculină: papulă de 7 mm la un pacient HIV pozitiv. Interpretare:',['negativă','pozitivă (prag 5 mm la imunocompromiși)','pozitivă doar peste 15 mm','ambiguă, se repetă','nu se poate citi'],'B','Praguri: ≥5 mm imunocompromis; ≥10 mm boli cronice/contact TBC; ≥15 mm persoană sănătoasă.');
q('inf','IDR la tuberculină: papulă de 12 mm la o persoană sănătoasă fără factori de risc:',['pozitivă','negativă după pragul de 15 mm','anergie','hipersensibilitate tip I','obligatoriu TBC activ'],'B','La persoana sănătoasă pragul e 15 mm.');
q('inf','Diagnosticul de lupus eritematos sistemic (ACR 1997) cere:',['4 din 11 criterii','2 din 7 criterii','6 puncte','biopsie renală obligatorie','doar anticorpi antinucleari'],'A','ACR 1997: 4 din 11 criterii. Pentru AR (ACR/EULAR 2010): ≥6 puncte.');
q('inf','Scorul ACR/EULAR 2010 pentru artrita reumatoidă — prag de diagnostic:',['≥ 4 puncte','≥ 6 puncte','≥ 10 puncte','4 din 11 criterii','3 din 5 criterii'],'B','≥6/10 puncte = AR definită.');
c('inf','Leucocite normale','4.500–10.000/mm³ (copii 9.000–12.000)');
c('inf','Formula leucocitară','NE 50–70% · EO 1–4% · BA 0–1% · LY 20–40% · MO 3–11%');
c('inf','PCR','Normal < 5 mg/L; > 100 mg/L în infecții bacteriene acute');
c('inf','Fibrinogen','200–400 mg/dL');
c('inf','VSH','Bărbați <50 ani 3–15; femei <50 ani 7–20; >50 ani: B 3–20, F 7–30 mm/h');
c('inf','Electroforeza proteinelor','Alb 50–60% · α1 3–6% · α2 7–10% · β 11–14% · γ 15–23%');
c('inf','IgE','Totale > 150 UI/mL → atopie; specifice > 0,35 UI/mL → pozitive');
c('inf','Prick-test pozitiv','Papulă ≥ 3 mm la 15 minute');
c('inf','IDR la PPD — praguri','Citire la 48–72 h. ≥5 mm imunocompromis · ≥10 mm boli cronice/contact · ≥15 mm sănătos');

/* ───────── FEBRĂ ȘI DURERE ───────── */
q('feb','Temperatura axilară de 39,6 °C se încadrează ca:',['subfebrilitate','febră moderată','febră înaltă','hiperpirexie','hipotermie'],'C','Subfebrilitate 37–38, moderată 38–39, înaltă 39–41, hiperpirexie >41 °C.');
q('feb','Despre temperatura corporală:',['normal axilar 36,8 ± 0,4 °C','axilar e cu ~0,5 °C sub rectal','axilar e cu ~0,2 °C sub sublingual','axilar e cu 1 °C peste rectal','hiperpirexia începe de la 39 °C'],'ABC','Rectal > sublingual > axilar.');
q('feb','Febra care durează peste 2 săptămâni se numește:',['efemeră','tranzitorie','prelungită','recurentă','intermitentă'],'C','Efemeră = 1 zi; tranzitorie = câteva zile; prelungită > 2 săptămâni.');
q('feb','Asocieri curbă febrilă — boală:',['febră periodică — malarie','febră bifazică — leptospiroză','febră bifazică — malarie','febră periodică — leptospiroză','febra nu are tipuri de curbe'],'AB','Malaria → febră periodică; leptospiroza → bifazică.');
q('feb','Durerea devine cronică după:',['24 de ore','2 săptămâni','3–6 luni','1 an','5 ani'],'C','Durere cronică = peste 3–6 luni.');
q('feb','Scale unidimensionale pentru intensitatea durerii nociceptive:',['scala numerică 0–10','scala analog vizuală de 10 cm','scala facială','chestionarul PainDETECT','inventarul Maslach'],'ABC','PainDETECT e pentru componenta neuropată.');
q('feb','PainDETECT = 22 puncte. Interpretare:',['componentă neuropată improbabilă','rezultat ambiguu','componentă neuropată foarte probabilă','durere psihogenă','scor invalid (maxim 12)'],'C','0–12 improbabilă · 13–18 ambiguu · 19–38 foarte probabilă.');
q('feb','În schema PQRST de anamneză a durerii, „S” înseamnă:',['sediul','severitatea (intensitatea)','senzația','simptomele asociate','spontaneitatea'],'B','P provocare/paliație, Q calitate, R regiune/iradiere, S severitate, T timp.');
c('feb','Temperatura normală','36,8 ± 0,4 °C axilar (rectal +0,5; sublingual +0,2)');
c('feb','Grade de febră (axilar)','Subfebril 37–38 · moderată 38–39 · înaltă 39–41 · hiperpirexie > 41 °C');
c('feb','Febră după durată','Efemeră 1 zi · tranzitorie câteva zile · prelungită > 2 săptămâni');
c('feb','Curbe febrile tipice','Periodică → malarie · bifazică → leptospiroză');
c('feb','PainDETECT','0–12 neuropat improbabil · 13–18 ambiguu · 19–38 foarte probabil');
c('feb','Durere cronică','> 3–6 luni');

/* ───────── EXPLORARE RESPIRATORIE ───────── */
q('resp','Fumător: CVF = 80%, VEMS = 54%, VEMS/CVF = 60%, FEF25–75 = 30%, creștere VEMS post-bronhodilatator = 4%, variabilitate PEFR = 8%. Ce prezintă?',['criză ușoară/moderată de astm bronșic','BPOC','disfuncție ventilatorie obstructivă moderată','disfuncție ventilatorie restrictivă moderată','fibroză pulmonară'],'BC','IPB 60% < 70% → obstrucție; VEMS 54% (40–59%) → moderată. Test BD negativ (4% < 12%) și PEFR < 10–15% → ireversibil, deci BPOC, nu astm. CVF 80% → nu e restricție.');
q('resp','Pacient: CVF = 55%, VEMS = 52%, VEMS/CVF = 88%, CPT = 60%, DLCO = 50%. Interpretare:',['disfuncție ventilatorie restrictivă','disfuncție ventilatorie obstructivă','compatibil cu fibroză pulmonară','astm bronșic','transfer gazos scăzut'],'ACE','CVF și CPT scăzute cu IPB normal/crescut → restricție. DLCO scăzut → membrană îngroșată, tipic fibroză.');
q('resp','Tânără: VEMS = 65%, VEMS/CVF = 62%, creștere VEMS post-salbutamol = 18%, variabilitate PEFR = 25%, DLCO normal. Sugerează:',['astm bronșic','BPOC','obstrucție reversibilă','emfizem pulmonar','fibroză pulmonară'],'AC','Test BD pozitiv (>12%), PEFR variabil (>15%), DLCO normal → astm.');
q('resp','Pacient: CVF = 92%, VEMS = 85%, VEMS/CVF = 78%, FEF25–75 = 48%. Interpretare:',['spirometrie normală','sindrom obstructiv bronșic distal (căi aeriene mici)','disfuncție restrictivă','disfuncție obstructivă severă','disfuncție mixtă'],'B','Singurul parametru scăzut e FEF25–75 (<65%) → obstrucție distală.');
q('resp','Formule corecte ale volumelor pulmonare:',['CVL = VT + VIR + VER','CPT = CVL + VR','CRF = VER + VR','IPB = VEMS × 100 / CVF','CPT = VT + VR'],'ABCD','Toate cele patru sunt corecte; CPT ≠ VT + VR.');
q('resp','Severitatea scăderii VEMS: VEMS = 35% din ideal înseamnă:',['ușoară','moderată','severă','normală','nu se poate aprecia'],'C','60–79% ușoară, 40–59% moderată, < 40% severă.');
q('resp','Test de bronhomotricitate pozitiv:',['bronhoconstricție: scăderea VEMS > 20%','bronhodilatator: creșterea VEMS > 12%','PC20 ≤ 16 mg/mL metacolină = hiperreactivitate bronșică','bronhodilatator: creșterea VEMS > 50%','bronhoconstricție: creșterea VEMS > 20%'],'ABC','Sau creșterea Raw > 40% la bronhoconstricție / scăderea Raw > 40% la bronhodilatație.');
q('resp','Variabilitatea PEFR:',['la sănătoși este < 10%','peste 15% sugerează astm','se măsoară cu debitmetrul (peak-flow meter)','se măsoară prin DLCO','peste 15% e tipică BPOC'],'ABC','Variabilitatea mare e caracteristică astmului.');
q('resp','DLCO este scăzut în:',['emfizem','fibroză pulmonară','astm bronșic necomplicat','hipertensiune pulmonară','pneumectomie'],'ABDE','În astm transferul gazos e de regulă normal. Scădere = DLCO < 80% din ideal.');
q('resp','Raportul VR/CPT:',['normal < 35%','crește în emfizem (hiperinflație)','scade în emfizem','normal > 60%','nu are valoare'],'AB','VR/CPT crescut = aer captiv, hiperinflație.');
q('resp','Ventilația maximă indirectă (Vmax ind) se calculează:',['30 × VEMS','VEMS / CVF','35 × CVF','220 − vârsta','VT × FR'],'A','Vmax ind = 30 × VEMS (sau 35–40× în alte surse; în îndreptar: 30).');
q('resp','Valorile normale spirometrice:',['CVF ≥ 80% din ideal','VEMS ≥ 80% din ideal','IPB (Tiffeneau) ≥ 70%','FEF25–75 ≥ 65%','DLCO 40–60% din ideal'],'ABCD','DLCO normal 80–120% din ideal.');
q('resp','Obezitatea severă produce de regulă:',['disfuncție ventilatorie restrictivă (extraparenchimatoasă)','IPB normal','DLCO mult scăzut','test bronhodilatator pozitiv','obstrucție severă'],'AB','Restricție de cauză parietală, cu DLCO de regulă normal.');
c('resp','Tiffeneau (IPB)','VEMS × 100 / CVF; normal ≥ 70%. Sub 70% → obstrucție');
c('resp','Normal spirometrie','CVF ≥ 80% · VEMS ≥ 80% · IPB ≥ 70% · FEF25–75 ≥ 65%');
c('resp','Pletismografie normal','CVL ≥ 80% · VR 80–135% · CPT 80–120% · VR/CPT ≤ 35%');
c('resp','Severitate VEMS','60–79% ușoară · 40–59% moderată · < 40% severă');
c('resp','Test bronhodilatator pozitiv','VEMS crește > 12% (sau Raw scade > 40%)');
c('resp','Test bronhoconstricție pozitiv','VEMS scade > 20% (sau Raw crește > 40%); PC20 ≤ 16 mg/mL = hiperreactivitate');
c('resp','Variabilitate PEFR','< 10% sănătoși · > 15% astm');
c('resp','DLCO','Normal 80–120%. ↓ emfizem, fibroză, HTP, pneumectomie. Normal în astm');
c('resp','Restricție vs obstrucție','DVR: CVF/CPT ↓, IPB normal sau ↑. DVO: VEMS ↓, IPB < 70%');
c('resp','Formule volume','CVL = VT+VIR+VER · CPT = CVL+VR · CRF = VER+VR · CI = CVL−VER');

/* ───────── HTA ȘI ARTERIOPATII ───────── */
q('hta','TA = 165/95 mmHg în cabinet. Clasificare ESC:',['normal-înaltă','HTA grad 1','HTA grad 2','HTA grad 3','HTA sistolică izolată'],'C','Se încadrează după valoarea cea mai mare: TAS 160–179 → grad 2.');
q('hta','TA = 150/82 mmHg. Clasificare:',['HTA grad 1','HTA sistolică izolată','normal-înaltă','HTA grad 2','optimă'],'AB','TAS ≥ 140 cu TAD < 90 → HTA sistolică izolată, gradată după TAS (140–159 = grad 1).');
q('hta','Praguri de diagnostic al HTA:',['cabinet ≥ 140/90','automăsurare la domiciliu ≥ 135/85','Holter 24 h (medie) ≥ 130/80','cabinet ≥ 130/80','domiciliu ≥ 160/100'],'ABC','Pragurile scad la măsurătorile din afara cabinetului.');
q('hta','Categorii ESC corecte:',['optimă < 120/80','normală 120–129/80–84','normal-înaltă 130–139/85–89','grad 3 ≥ 180/110','grad 1 ≥ 160/100'],'ABCD','Grad 1: 140–159/90–99.');
q('hta','Afectare subclinică de organ în HTA:',['HVS la ECG (Sokolow-Lyon > 35 mm)','indice gleznă-braț < 0,9','microalbuminurie','hipokaliemie','IMT carotidian crescut'],'ABCE','Hipokaliemia sugerează hiperaldosteronism (HTA secundară), nu afectare de organ.');
q('hta','Indicele gleznă-braț (ABI) = 0,7. Interpretare:',['normal','stenoză ușoară','stenoză moderată','ischemie critică','artere calcificate'],'C','0,9–1,3 normal; 0,8–0,9 ușoară; 0,6–0,8 moderată; 0,4–0,6 severă; < 0,4 ischemie critică; > 1,3 calcificare.');
q('hta','ABI = 1,45 la un diabetic vârstnic sugerează:',['circulație normală','artere rigide, calcificate (necompresibile)','ischemie critică','stenoză ușoară','eroare obligatorie'],'B','ABI > 1,3 → mediacalcinoză, valoare falsă.');
q('hta','În arteriopatia periferică:',['standardul de aur e angiografia cu contrast','gradient de presiune segmentar > 20 mmHg localizează stenoza','presiunea la gleznă < 50 mmHg = ischemie critică','tcpO2 > 40 mmHg indică vindecare slabă','ABI 1,0 indică stenoză severă'],'ABC','tcpO2 < 40 mmHg → vindecare slabă.');
q('hta','Investigații de rutină la pacientul hipertensiv:',['glicemie à jeun și profil lipidic','creatinină și clearance','potasemie și acid uric','ECG și examen de urină cu microalbuminurie','coronarografie'],'ABCD','Coronarografia nu e de rutină.');
c('hta','Clasificare TA (ESC)','Optimă <120/80 · normală 120–129/80–84 · normal-înaltă 130–139/85–89 · gr.1 140–159/90–99 · gr.2 160–179/100–109 · gr.3 ≥180/110');
c('hta','HTA sistolică izolată','TAS ≥ 140 și TAD < 90');
c('hta','Praguri HTA după metodă','Cabinet 140/90 · domiciliu 135/85 · Holter 24 h 130/80');
c('hta','Indice gleznă-braț','0,9–1,3 normal · 0,8–0,9 ușoară · 0,6–0,8 moderată · 0,4–0,6 severă · <0,4 ischemie critică · >1,3 calcificare');
c('hta','Arteriopatie — praguri','Gradient segmentar > 20 mmHg · P gleznă < 50 mmHg = ischemie critică · tcpO2 < 40 mmHg vindecare slabă');

/* ───────── ECG ───────── */
q('ecg','Standardizarea ECG la 25 mm/s:',['1 mm orizontal = 0,04 s','1 mm vertical = 0,1 mV','5 mm orizontal = 0,20 s','1 mm orizontal = 0,2 s','10 mm vertical = 0,1 mV'],'ABC','10 mm = 1 mV.');
q('ecg','Ritm regulat, distanța RR = 20 mm (25 mm/s). Frecvența cardiacă:',['60/min','75/min','100/min','150/min','300/min'],'B','FC = 1500 / RR(mm) = 1500/20 = 75/min.');
q('ecg','Ritm regulat, RR = 3 pătrate mari (15 mm). Frecvența este:',['60/min','75/min','100/min','150/min','300/min'],'C','Regula 300-150-100-75-60-50: 3 pătrate mari → 100/min (= 1500/15).');
q('ecg','Durate normale pe ECG:',['PR 0,12–0,20 s','QRS 0,08–0,10 s','unda P 0,08–0,10 s','QTc ≤ 0,45 s','QRS 0,12–0,20 s'],'ABCD','QRS ≥ 0,12 s = bloc de ramură / origine ventriculară.');
q('ecg','Criterii de ritm sinusal:',['P pozitivă în DI, DII, aVF','P negativă în aVR','fiecare P urmată de QRS, PR constant 0,12–0,20 s','unde f neregulate','P negativă în DII'],'ABC','Unde f = fibrilație atrială.');
q('ecg','Unda P = 3 mm înălțime în DII, durată 0,09 s. Sugerează:',['hipertrofie atrială dreaptă („P pulmonar”)','hipertrofie atrială stângă („P mitral”)','hipertrofie ventriculară stângă','ritm joncțional','normal'],'A','P > 2,5 mm în DII = HAD.');
q('ecg','Criterii de hipertrofie atrială stângă:',['P > 0,12 s, bifidă în DII („P mitral”)','P difazică în V1 cu componenta negativă dominantă','P > 2,5 mm în DII','P difazică în V1 cu componenta pozitivă dominantă','PR scurt'],'AB','C și D sunt criterii de HAD.');
q('ecg','Pacient hipertensiv: S în V1 = 15 mm, R în V5 = 28 mm, ax deviat la stânga, ST subdenivelat cu T negativ în V5–V6. Interpretare:',['hipertrofie ventriculară stângă','indice Sokolow-Lyon = 43 mm (> 35)','hipertrofie ventriculară dreaptă','bloc de ramură dreaptă','modificări de fază terminală (suprasolicitare) în V5–V6'],'ABE','Sokolow-Lyon = S V1 + R V5/V6 = 43 mm > 35 → HVS.');
q('ecg','Criterii de hipertrofie ventriculară dreaptă:',['R/S ≥ 1 în V1','ax deviat la dreapta','rotație orară','indice Sokolow-Lyon > 35 mm','ST subdenivelat și T inversat în V1–V2'],'ABCE','Sokolow-Lyon e pentru HVS.');
q('ecg','PR = 0,26 s, constant, fiecare P urmată de QRS:',['BAV gradul I','BAV II Mobitz I','BAV II Mobitz II','BAV III','sindrom WPW'],'A','PR > 0,20 s constant = BAV I.');
q('ecg','PR se alungește progresiv până când o undă P nu mai e urmată de QRS:',['BAV gradul I','BAV II Mobitz I (Wenckebach)','BAV II Mobitz II','BAV III','fibrilație atrială'],'B','Mobitz II: blocare bruscă cu PR constant. BAV III: disociație AV completă.');
q('ecg','Undele P și complexele QRS au frecvențe proprii, fără relație între ele; frecvența ventriculară e mai mică decât cea atrială:',['BAV gradul III','disociație atrio-ventriculară','BAV gradul I','flutter atrial','tahicardie ventriculară'],'AB','BAV complet: P și QRS independente, QRS de scăpare.');
q('ecg','QRS = 0,14 s, rSR′ („M”) în V1–V2, S larg în DI, aVL, V5–V6:',['bloc de ramură dreaptă','bloc de ramură stângă','hemibloc anterior stâng','sindrom WPW','HVS'],'A','BRS: absența q septal, R crestat în V5–V6, QS/rS în V1–V2.');
q('ecg','PR = 0,10 s, undă delta, QRS = 0,12 s:',['sindrom Wolff-Parkinson-White','sindrom Lown-Ganong-Levine','BAV gradul I','pre-excitație ventriculară','bloc de ramură stângă'],'AD','LGL: PR scurt fără undă delta.');
q('ecg','Supradenivelare ST de 3 mm în DII, DIII, aVF, cu subdenivelare în oglindă în DI și aVL:',['infarct miocardic acut STEMI','localizare inferioară','localizare anterioară','angină stabilă','localizare laterală'],'AB','Inferior: DII, DIII, aVF. Anterior: V1–V4. Lateral: DI, aVL, V5–V6.');
q('ecg','Criterii ECG de STEMI:',['supradenivelare ST > 1 mm în derivațiile membrelor','supradenivelare ST > 2 mm în precordiale','în cel puțin 2 derivații concordante','subdenivelare ST izolată de 0,5 mm','unda Pardee („în dom”)'],'ABCE','Q patologic (≥ 0,04 s, > 25% din R) apare după câteva ore.');
q('ecg','Unda Q patologică:',['durată ≥ 0,04 s','amplitudine > 25% din R-ul următor','apare în primele minute de la ocluzie','e semn de necroză','apare normal în aVR'],'ABDE','Q apare la câteva ore (8–10 h), nu în primele minute.');
q('ecg','Absența undelor P, unde f fine, ritm ventricular complet neregulat:',['fibrilație atrială','flutter atrial','frecvența atrială ~400–600/min','deficit de puls','BAV gradul I'],'ACD','Flutter: unde F „în dinți de fierăstrău” 250–350/min, conducere 2:1, 3:1, 4:1.');
q('ecg','Unde F „în dinți de fierăstrău” la 300/min, alură ventriculară 150/min, regulată:',['flutter atrial cu bloc 2:1','fibrilație atrială','tahicardie sinusală','tahicardie ventriculară','BAV III'],'A','300/2 = 150 → flutter 2:1.');
q('ecg','Pacient cu insuficiență renală: unde T înalte, ascuțite „în cort”, QRS lărgit, P aplatizată, PR alungit:',['hiperkaliemie','hipokaliemie','hipercalcemie','efect digitalic','risc de aritmii grave'],'AE','K⁺ > 5 mEq/L. Hipokaliemia: T aplatizat, undă U, QT(U) alungit.');
q('ecg','Modificări ECG în hipokaliemie:',['unde T aplatizate','unde U proeminente','subdenivelare ST','unde T „în cort”','QRS foarte larg'],'ABC','T „în cort” = hiperkaliemie.');
q('ecg','Interval QT scurtat:',['hipercalcemie','efect digitalic','hipocalcemie','hipokaliemie','BAV I'],'AB','Hipocalcemia alungește QT.');
q('ecg','Efectul digitalei în doze terapeutice:',['ST subdenivelat „în covată”','QT scurtat','T aplatizat','scăderea frecvenței ventriculare în FA','QT foarte alungit'],'ABCD','Toxicitatea: ESV multifocale, tahicardie atrială cu bloc, BAV.');
q('ecg','Extrasistole ventriculare cu potențial malign:',['polimorfe','cuplate (în salve)','precoce (fenomen R/T)','izolate, monomorfe, rare','frecvente (> 10/oră)'],'ABCE','ESV: QRS ≥ 0,12 s, larg, neprecedat de P.');
q('ecg','Tahicardia ventriculară se definește ca:',['≥ 3 ESV consecutive','frecvență 120–220/min','QRS ≥ 0,14 s','QRS îngust','unde P înainte de fiecare QRS'],'ABC','QRS larg, fără P asociate.');
c('ecg','Hârtie ECG (25 mm/s)','1 mm = 0,04 s; 1 mm = 0,1 mV; pătrat mare = 0,20 s');
c('ecg','Frecvența cardiacă','Ritm regulat: 1500 / RR (mm) sau 300-150-100-75-60-50. Neregulat: nr. QRS în 6 s × 10');
c('ecg','Durate normale','P 0,08–0,10 s · PR 0,12–0,20 s · QRS 0,08–0,10 s · QTc ≤ 0,45 s');
c('ecg','HAD vs HAS','HAD: P > 2,5 mm în DII (P pulmonar). HAS: P > 0,12 s bifid (P mitral), V1 cu componentă negativă');
c('ecg','HVS','Sokolow-Lyon (SV1 + RV5/V6) > 35 mm · R V5–V6 > 25 mm · ax stânga · ST↓/T− în V5–V6');
c('ecg','HVD','R/S ≥ 1 în V1 · ax dreapta · rotație orară · ST↓/T− în V1–V2');
c('ecg','BAV','I: PR > 0,20 constant · II Mobitz I: PR crește până la P blocată · Mobitz II: blocaj brusc, PR constant · III: disociație AV');
c('ecg','BRD / BRS','QRS ≥ 0,12 s. BRD: rSR′ în V1–V2. BRS: fără q septal, R crestat V5–V6, QS în V1');
c('ecg','WPW vs LGL','WPW: PR < 0,12 + undă delta + QRS larg. LGL: PR scurt fără delta');
c('ecg','STEMI','ST↑ > 1 mm membre / > 2 mm precordiale, ≥ 2 derivații concordante; Pardee; Q patologic ≥ 0,04 s');
c('ecg','Localizare IMA','Anterior V1–V4 · lateral DI, aVL, V5–V6 · inferior DII, DIII, aVF · posterior: R/S ≥ 1 în V1–V2');
c('ecg','FiA vs flutter','FiA: unde f 400–600/min, RR neregulat. Flutter: unde F 250–350/min, bloc 2:1/3:1/4:1');
c('ecg','Potasiu pe ECG','Hiper-K: T în cort, QRS lat, P plată, PR lung. Hipo-K: T plată, undă U, ST↓');
c('ecg','Calciu pe ECG','Hipercalcemie → QT scurt · hipocalcemie → QT lung');
c('ecg','Digitală','ST „în covată”, QT scurt, T plat; toxic: ESV multifocale, BAV');

/* ───────── BIOMARKERI CARDIACI, TEST DE EFORT ───────── */
q('card','Markerul de necroză care crește cel mai precoce, dar e nespecific:',['mioglobina','troponina','CK-MB','LDH','BNP'],'A','Mioglobina: crește la 2–4 h, maxim 6–9 h, normal în 24 h.');
q('card','Troponinele în STEMI:',['cresc la 3–4 h','maxim la 18–36 h','revin la normal în 7–10 zile','revin la normal în 24 h','sunt nespecifice pentru miocard'],'ABC','Sunt markerii cei mai specifici; rămân crescute cel mai mult.');
q('card','CK-MB:',['crește la 3–6 h','are maxim la ~24 h','revine la normal în 2–4 zile','e utilă pentru detectarea reinfarctului precoce','rămâne crescută 2 săptămâni'],'ABCD','Revenirea rapidă o face utilă la reinfarct.');
q('card','Criteriul de infarct miocardic acut:',['creștere și/sau scădere a troponinei peste percentila 99','plus cel puțin un criteriu clinic, ECG, imagistic sau angiografic','doar o valoare de CK totală crescută','doar durere toracică','doar mioglobină crescută'],'AB','Definiția universală a IMA.');
q('card','Cauze non-coronariene de creștere a troponinelor:',['embolie pulmonară','miocardită','insuficiență renală','sepsis / pacient critic','hipertrigliceridemie'],'ABCD','Și: tahiaritmii, IC severă, disecție de aortă, AVC, rabdomioliză, efort extrem.');
q('card','Pacient cu durere toracică și supradenivelare ST pe ECG:',['reperfuzia nu se amână pentru rezultatul troponinei','se așteaptă troponina la 6 h înainte de decizie','e STEMI','se exclude IMA dacă troponina inițială e normală','se face test de efort'],'AC','Testul de efort e contraindicat în sindromul coronarian acut.');
q('card','hs-CRP ca marker de risc cardiovascular:',['< 1 mg/L risc scăzut','1–3 mg/L risc moderat','> 3 mg/L risc crescut','se cer 2 determinări la 2 săptămâni','> 3 mg/L risc scăzut'],'ABCD','Clasificare pentru risc pe 10 ani.');
q('card','Markeri de insuficiență cardiacă:',['BNP','NT-proBNP','troponina I','mioglobina','galectina-3'],'ABE','NT-proBNP: timp de înjumătățire mai lung (60–120 min) și valori de 3–5× mai mari decât BNP (~20 min).');
q('card','Frecvența cardiacă maximă teoretică la 50 de ani:',['150/min','170/min','180/min','200/min','220/min'],'B','FC max = 220 − vârsta = 170.');
q('card','Criterii de oprire a testului de efort:',['angină','TAS ≥ 250 mmHg sau TAD ≥ 120 mmHg','scăderea TAS în efort','dorința pacientului','atingerea FC de 100/min'],'ABCD','Și: semne de hipoperfuzie cerebrală, Borg 17–18, aritmii severe.');
q('card','Test de efort pozitiv pentru ischemie:',['subdenivelare ST orizontală sau descendentă ≥ 1 mm','persistentă cel puțin 3 cicluri','subdenivelare ST ascendentă rapidă de 0,5 mm','creșterea FC','creșterea TAS la 170 mmHg'],'AB','Creșterea FC și TAS e normală la efort.');
q('card','La testarea cardiopulmonară (ergospirometrie):',['RER ≥ 1,1 indică un test maximal','pragul anaerob normal ≥ 40% din VO2 max','VO2 max normal ≥ 85% din prezis','RER = 0,7 la arderea glucozei','pragul anaerob < 40% e normal la sportivi'],'ABC','Coeficient respirator: 1 pentru glucoză, 0,7 pentru acizi grași.');
c('card','Cinetica markerilor de necroză','Mioglobină 2–4 h → 24 h · CK-MB 3–6 h, max 24 h → 2–4 zile · troponine 3–4 h, max 18–36 h → 7–10 zile');
c('card','Definiția IMA','Troponină ↑/↓ > percentila 99 + criteriu clinic/ECG/imagistic');
c('card','hs-CRP (risc CV)','< 1 scăzut · 1–3 moderat · > 3 mg/L crescut');
c('card','Peptide natriuretice','BNP t½ ~20 min; NT-proBNP t½ 60–120 min, valori 3–5× mai mari → insuficiență cardiacă');
c('card','FC maximă','220 − vârsta');
c('card','Ischemie la efort','ST↓ orizontal/descendent ≥ 1 mm, ≥ 3 cicluri');
c('card','Ergospirometrie','RER ≥ 1,1 test maximal · AT ≥ 40% VO2max · VO2max ≥ 85% din prezis');

/* ───────── FOSFO-CALCIC ───────── */
q('fc','Valori normale ale metabolismului fosfo-calcic:',['calcemie totală 8,5–10,5 mg/dL','fosfatemie 3–4,5 mg/dL','calciu ionizat ~50% din total','PTH 10–65 ng/L','calcemie 4,5–5,5 mg/dL'],'ABCD','Ca ionizat 1,18–1,30 mmol/L.');
q('fc','Calcemie totală 7,6 mg/dL, albumină 2,6 g/dL. Calcemia corectată (Ca − albumină + 4) este:',['9,0 mg/dL — normocalcemie','5,0 mg/dL — hipocalcemie severă','7,6 mg/dL — hipocalcemie','11,2 mg/dL — hipercalcemie','nu se poate calcula'],'A','7,6 − 2,6 + 4 = 9,0. Hipocalcemia era falsă, dată de hipoalbuminemie.');
q('fc','Calcemie 12,1 mg/dL, fosfatemie 2,4 mg/dL, PTH crescut:',['hiperparatiroidism primar','cauza cea mai frecventă: adenom paratiroidian','hipoparatiroidism','hipervitaminoză D','pseudohipoparatiroidism'],'AB','Ca ↑ + P ↓ + PTH ↑. Adenomul = ~85% din cazuri.');
q('fc','Cauze de hipercalcemie:',['hiperparatiroidism primar','metastaze osoase și mielom multiplu','PTHrP paraneoplazic','hipervitaminoză D, tiazide','tiroidectomie cu lezarea paratiroidelor'],'ABCD','Tiroidectomia → hipoparatiroidism → hipocalcemie.');
q('fc','Cauze de hipocalcemie:',['hipoparatiroidism postchirurgical','pseudohipoparatiroidism Albright','hipovitaminoză D','boală cronică de rinichi','hiperparatiroidism primar'],'ABCD','În BCR: deficit de 1,25(OH)2D.');
q('fc','Tetania hipocalcemică:',['semnul Chvostek','semnul Trousseau','spasm carpo-pedal și parestezii','e precipitată de alcaloză','e precipitată de acidoză'],'ABCD','Alcaloza scade Ca ionizat → precipită tetania.');
q('fc','Investigația de elecție în tetanie:',['electromiografia (EMG)','DEXA','scintigrafia paratiroidiană','ECG','radiografia de mână'],'A','Dublete/triplete repetitive în repaus = tetanie manifestă; după hiperpnee/ischemie = latentă.');
q('fc','DEXA: scor T = −2,8. Interpretare:',['normal','osteopenie','osteoporoză','osteomalacie','boala Paget'],'C','T ≥ −1 normal; −1 la −2,5 osteopenie; ≤ −2,5 osteoporoză.');
q('fc','Testul Ellsworth-Howard (PTH i.v.) — creșterea fosfaturiei și a AMPc urinar sub 2 ori sugerează:',['pseudohipoparatiroidism (rezistență la PTH)','hipoparatiroidism primar','hiperparatiroidism','hipervitaminoză D','normal'],'A','Creștere > 10× = hipoparatiroidism primar (rinichiul răspunde).');
c('fc','Calcemie','Totală 8,5–10,5 mg/dL; ionizat ~50% (1,18–1,30 mmol/L)');
c('fc','Calcemie corectată','Ca măsurat − albumină + 4');
c('fc','Fosfatemie','3–4,5 mg/dL');
c('fc','PTH','10–65 ng/L (pg/mL)');
c('fc','DEXA scor T','≥ −1 normal · −1 … −2,5 osteopenie · ≤ −2,5 osteoporoză');
c('fc','Hiperparatiroidism primar','Ca ↑, P ↓, PTH ↑; adenom ~85%');
c('fc','Tetanie','Chvostek, Trousseau, spasm carpo-pedal; precipitată de alcaloză; EMG = investigație de elecție');

/* ───────── ENDOCRIN ───────── */
q('endo','TSH = 0,02 mUI/L, FT4 = 3,1 ng/dL (N 0,82–1,77). Interpretare:',['hipertiroidism clinic (manifest)','hipertiroidism subclinic','hipotiroidism primar','hipotiroidism secundar','normal'],'A','TSH ↓ + FT4 ↑ = hipertiroidism manifest. Subclinic: TSH ↓ cu FT4/FT3 normale.');
q('endo','TSH = 14 mUI/L, FT4 scăzut, anti-TPO pozitivi:',['hipotiroidism primar','tiroidită Hashimoto','hipotiroidism secundar (hipofizar)','boala Graves','hipertiroidism subclinic'],'AB','Primar: TSH ↑. Secundar: TSH ↓ sau inadecvat normal.');
q('endo','Scintigrafia tiroidiană:',['Graves — captare difuz crescută','adenom toxic — nodul „cald” cu parenchim restant „rece”','gușă multinodulară toxică — noduli calzi multipli','Graves — nodul rece unic','adenom toxic — captare difuz scăzută'],'ABC','');
q('endo','Cortizol scăzut, ACTH crescut, Na⁺ 128 mEq/L, K⁺ 5,8 mEq/L:',['insuficiență corticosuprarenală primară (boala Addison)','insuficiență corticosuprarenală secundară','hiponatremie și hiperpotasemie prin deficit de aldosteron','sindrom Cushing','hiperaldosteronism'],'AC','În insuficiența secundară: ACTH ↓, K⁺ normal (aldosteronul e păstrat).');
q('endo','Testul de supresie cu 1 mg dexametazonă (ora 23), cortizol la ora 8 = 1,2 µg/dL:',['exclude sindromul Cushing','sugerează sindrom Cushing','confirmă boala Addison','obligă la RMN hipofizar','e neinterpretabil'],'A','< 1,8 µg/dL exclude; > 10 µg/dL sugerează (necesită confirmare).');
q('endo','Sindrom Cushing confirmat, ACTH nedetectabil:',['tumoră suprarenaliană (ACTH-independent)','secreție ectopică de ACTH','boala Cushing (adenom hipofizar)','se indică CT/RMN suprarenal','se indică cateterism de sinus pietros'],'AD','Ectopic: ACTH foarte crescut; boala Cushing: ACTH normal-moderat crescut.');
q('endo','Testul cu ACTH (Synacthen 250 µg) — cortizol stimulat > 20 µg/dL:',['exclude insuficiența corticosuprarenală','confirmă boala Addison','indică insuficiență secundară','indică sindrom Cushing','e patologic'],'A','Răspuns normal.');
q('endo','Testul cu CRH: ACTH crește după stimulare la un pacient cu insuficiență CSR centrală. Localizarea:',['terțiară (hipotalamică)','secundară (hipofizară)','primară (suprarenală)','ectopică','periferică'],'A','Dacă ACTH nu crește → secundară (hipofiza nu răspunde).');
c('endo','Tiroidă — valori','FT4 0,82–1,77 ng/dL · FT3 2,21–4,43 pg/mL');
c('endo','Hipertiroidism','Manifest: TSH ↓, FT4 ↑. Subclinic: TSH ↓, FT4/FT3 normale');
c('endo','Hipotiroidism','Primar: TSH ↑, FT4 ↓. Secundar: TSH ↓. Hashimoto: anti-TPO, anti-TG +');
c('endo','Insuficiență CSR','Primară: cortizol ↓, ACTH ↑, Na ↓, K ↑. Secundară: ACTH ↓, K normal');
c('endo','Dexametazonă 1 mg overnight','Cortizol 8:00 < 1,8 µg/dL exclude Cushing; > 10 sugerează');
c('endo','ACTH în Cushing','Hipofizar: N/moderat ↑ · ectopic: foarte ↑ · suprarenal: ↓/nedetectabil');

/* ───────── NUTRIȚIE ȘI LIPIDE ───────── */
q('nutr','Bărbat, 94 kg, 1,75 m. IMC și încadrare:',['IMC ≈ 30,7 — obezitate gradul I','IMC ≈ 26 — supraponderal','IMC ≈ 35 — obezitate gradul II','IMC ≈ 22 — normoponderal','IMC ≈ 40 — obezitate gradul III'],'A','94 / 1,75² = 94 / 3,06 ≈ 30,7. Obezitate gr. I: 30–34,9.');
q('nutr','Încadrări corecte după IMC:',['18,5–24,9 normoponderal','25–29,9 supraponderal','35–39,9 obezitate gradul II','< 18,5 subponderal','30–34,9 obezitate gradul III'],'ABCD','Gr. III ≥ 40.');
q('nutr','Sindromul metabolic se diagnostichează la 3 din 5 criterii (circumferința abdominală obligatorie). Criterii:',['circumferință abdominală > 102 cm (B) / > 88 cm (F)','trigliceride ≥ 150 mg/dL','HDL < 40 mg/dL (B) / < 50 mg/dL (F)','glicemie à jeun ≥ 110 mg/dL și TA ≥ 130/85','LDL > 100 mg/dL'],'ABCD','LDL nu e criteriu de sindrom metabolic.');
q('nutr','CT = 260, HDL = 40, TG = 200 mg/dL. LDL calculat (Friedewald):',['180 mg/dL','220 mg/dL','140 mg/dL','260 mg/dL','nu se poate calcula'],'A','LDL = CT − HDL − TG/5 = 260 − 40 − 40 = 180. Valabil doar la TG < 400.');
q('nutr','Formula Friedewald nu se poate aplica când:',['TG > 400 mg/dL','CT > 200 mg/dL','HDL < 40 mg/dL','pacientul e diabetic','LDL > 160 mg/dL'],'A','');
q('nutr','CT = 320, HDL = 35, TG normale, la un bărbat de 38 de ani cu xantoame tendinoase:',['hipercolesterolemie severă (CT ≥ 300)','raport CT/HDL ≈ 9 (risc crescut, prag > 5)','suspiciune de hipercolesterolemie familială','se aplică scorul SCORE','hipertrigliceridemie'],'ABC','SCORE nu se aplică în hipercolesterolemia familială.');
q('nutr','Lipoproteine:',['LDL e principala lipoproteină aterogenă','HDL face transportul invers al colesterolului','VLDL transportă TG endogene','chilomicronii transportă TG exogene','HDL migrează în poziția beta'],'ABCD','Electroforeză: HDL α, LDL β, VLDL pre-β, chilomicroni la start.');
q('nutr','Cauze secundare de hipercolesterolemie:',['hipotiroidism','colestază (icter obstructiv)','sindrom nefrotic','hipertiroidism','malabsorbție'],'ABC','Hipertiroidismul și malabsorbția scad colesterolul.');
q('nutr','Hipertrigliceridemia severă (> 500 mg/dL) crește riscul de:',['pancreatită acută','pancreatită cronică exclusiv','hepatită virală','anemie hemolitică','gută'],'A','TG > 500–1000 mg/dL → risc de pancreatită acută.');
q('nutr','Scorul SCORE NU se aplică la:',['boală cardiovasculară documentată','diabet zaharat','boală cronică de rinichi','hipercolesterolemie familială','adult asimptomatic de 55 ani'],'ABCD','Acești pacienți sunt automat la risc crescut/foarte crescut.');
q('nutr','Markeri biologici de denutriție:',['albumină < 35 g/L','prealbumină scăzută','transferină scăzută','limfopenie','colinesterază crescută'],'ABCD','Prealbumina și transferina au timp de înjumătățire scurt → reflectă rapid statusul.');
q('nutr','Greutatea reală raportată la cea ideală — interpretare:',['90–115% normal','> 115% obezitate','< 90% subnutriție','> 200% normal la sportivi','< 50% normal'],'ABC','');
c('nutr','IMC','Normal 18,5–24,9 · supraponderal 25–29,9 · ob. I 30–34,9 · II 35–39,9 · III ≥ 40');
c('nutr','Circumferință abdominală','Obezitate abdominală > 102 cm (B), > 88 cm (F)');
c('nutr','Sindrom metabolic','3/5 (CA obligatorie): TG ≥ 150 · HDL < 40 B / < 50 F · glicemie ≥ 110 · TA ≥ 130/85');
c('nutr','LDL calculat','CT − HDL − TG/5 (doar dacă TG < 400)');
c('nutr','Lipide — valori','CT 140–200 · TG < 150 · HDL ≥ 40 B / ≥ 50 F · LDL < 130 (130–159 graniță, ≥ 160 risc)');
c('nutr','Severitate dislipidemie','CT: 200–239 graniță, 240–299 moderat, ≥ 300 sever. TG: 150–199, 200–499, ≥ 500 sever');
c('nutr','CT/HDL','Risc crescut > 5 (B), > 4,5 (F)');
c('nutr','Lp(a)','Normal < 20 mg/dL; risc independent > 50 mg/dL');
c('nutr','Albumină','35–55 g/L; < 35 hipoalbuminemie (30–35 moderată, 25–30 severă)');
c('nutr','Repartiția calorică','Glucide 50–55% · lipide 20–25% · proteine 10–15%');

/* ───────── SERIA ROȘIE ───────── */
q('rosu','Femeie: Hb 9,2 g/dL, VEM 70 fL, HEM 22 pg, feritină 6 ng/mL, sideremie scăzută, CTLF crescută:',['anemie microcitară hipocromă','anemie feriprivă','anemie macrocitară','anemie moderată','anemie din boală cronică'],'ABD','Feritina ↓ + CTLF ↑ = deficit de fier. Hb 8–10 g/dL = moderată.');
q('rosu','Hb 10 g/dL, VEM 74 fL, sideremie scăzută, feritină crescută, CTLF scăzută, la un pacient cu poliartrită reumatoidă:',['anemie din boala cronică (inflamatorie)','anemie feriprivă','fierul e sechestrat în macrofage','anemie megaloblastică','talasemie'],'AC','Feritina e reactant de fază acută; CTLF scăzută o diferențiază de feriprivă.');
q('rosu','Hb 8,5 g/dL, VEM 118 fL, neutrofile hipersegmentate, acid metilmalonic crescut, homocisteină crescută:',['anemie megaloblastică','deficit de vitamina B12','deficit izolat de acid folic','anemie feriprivă','anemie hemolitică'],'AB','În deficitul de folat crește doar homocisteina; în deficitul de B12 cresc ambele.');
q('rosu','Clasificarea anemiilor după VEM:',['< 80 fL microcitară','80–100 fL normocitară','> 100 fL macrocitară','> 120 fL megalocitară','< 100 fL microcitară'],'ABCD','');
q('rosu','Anemii microcitare hipocrome:',['feriprivă','talasemii','sideroblastică','deficit de vitamina B12','hemoragie acută'],'ABC','Hemoragia acută → normocitară; B12 → macrocitară.');
q('rosu','Anemii macrocitare:',['deficit de B12','deficit de folat','alcoolism','hepatopatii cronice','talasemie'],'ABCD','');
q('rosu','Anemii normocitare normocrome:',['posthemoragică acută','boala cronică de rinichi','hemolitică','aplastică','feriprivă avansată'],'ABCD','');
q('rosu','Reticulocite corectate = 6%, bilirubină indirectă crescută, haptoglobină absentă, LDH foarte crescut, hemoglobinurie:',['anemie regenerativă','hemoliză intravasculară','hemoliză extravasculară pură','aplazie medulară','anemie feriprivă'],'AB','Reticulocite corectate > 3% = regenerativă. Hemoglobinuria și haptoglobina absentă indică hemoliză intravasculară.');
q('rosu','Calculul reticulocitelor corectate: Rt 4%, Ht 27%:',['2,4% — hipo/aregenerativă','2,4% — regenerativă','6,7% — regenerativă','4% — regenerativă','1,2% — aregenerativă'],'A','Rt × Ht pacient / 45 = 4 × 27 / 45 = 2,4% < 3% → hipo-/aregenerativă.');
q('rosu','Valori normale eritrocitare:',['VEM 80–100 fL','HEM 27–33 pg','CHEM 32–36 g/dL','RDW 11–15%','reticulocite 10–15%'],'ABCD','Reticulocite 0,5–1,5%.');
q('rosu','Grade de severitate a anemiei:',['ușoară: Hb 10–12 (F) / 10–13,5 (B) g/dL','moderată: Hb 8–10 g/dL','severă: Hb < 8 g/dL','severă: Hb < 11 g/dL','moderată: Hb 11–12 g/dL'],'ABC','');
q('rosu','Testul Coombs direct pozitiv indică:',['anticorpi fixați pe hematii','anemie hemolitică autoimună','anticorpi liberi în ser','deficit de fier','talasemie'],'AB','Coombs indirect = anticorpi liberi în ser.');
q('rosu','Electroforeza hemoglobinei:',['HbS — siclemie','HbF și HbA2 crescute — beta-talasemie','HbS — beta-talasemie','HbA2 scăzută — siclemie','e normală în talasemie'],'AB','');
q('rosu','Pacient cu BCR stadiul G4: Hb 9 g/dL, VEM 88 fL, reticulocite scăzute:',['anemie normocitară normocromă','aregenerativă','prin deficit de eritropoietină','prin deficit de fier obligatoriu','megaloblastică'],'ABC','');
c('rosu','Hb normal','B 15,5 ± 2 g/dL · F 14 ± 2 g/dL. Severă < 8; moderată 8–10');
c('rosu','Hematocrit','B 47 ± 5% · F 42 ± 5%; Ht ≈ 3 × Hb');
c('rosu','Indici eritrocitari','VEM 80–100 fL · HEM 27–33 pg · CHEM 32–36 g/dL · RDW 11–15%');
c('rosu','Reticulocite','0,5–1,5%. Corectate = Rt × Ht/45; > 3% regenerativă');
c('rosu','Fier — valori','Sideremie B 60–160, F 50–150 µg/dL · CTLF 250–450 · saturație 15–45% · feritină B 30–400, F 15–150');
c('rosu','Feriprivă vs boală cronică','Feriprivă: feritină ↓, CTLF ↑. Boală cronică: feritină N/↑, CTLF ↓');
c('rosu','B12 vs folat','B12 ↓: metilmalonic ↑ + homocisteină ↑. Folat ↓: doar homocisteină ↑');
c('rosu','Hemoliză','Extravasculară: BI ↑↑, haptoglobină N/↓. Intravasculară: haptoglobină absentă, LDH ↑↑, hemoglobinurie, hemosiderinurie');

/* ───────── SERIA ALBĂ ───────── */
q('alb','Neutrofile absolute 400/mm³:',['agranulocitoză','neutropenie severă cu risc infecțios major','neutrofilie','normal','limfocitoză'],'AB','Neutropenie < 1.500/mm³; agranulocitoză < 500/mm³.');
q('alb','Cauze de eozinofilie:',['reacții alergice (inclusiv medicamentoase)','parazitoze','boala Addison','sindrom Loeffler','corticoterapie'],'ABCD','Corticoterapia produce eozinopenie.');
q('alb','Cauze de limfocitoză:',['infecții virale acute','tuberculoză','leucemie limfatică cronică','tireotoxicoză','corticoterapie'],'ABCD','');
q('alb','Adolescent cu febră, angină, adenopatii: limfomonocitoză, limfocite atipice 18%, Monospot pozitiv:',['mononucleoză infecțioasă','infecție cu virusul Epstein-Barr','leucemie acută','anticorpi heterofili prezenți','LMC'],'ABD','Limfocite atipice > 10% sugestive; VCA-IgM confirmă infecția acută.');
q('alb','Leucocite 45.000/mm³, FAL crescută, fără cromozom Philadelphia, pacient cu pneumonie severă:',['reacție leucemoidă','leucemie mieloidă cronică','proces reversibil','leucemie acută','leucemie limfatică cronică'],'AC','LMC: FAL scăzută/absentă, B12 mult ↑, Philadelphia > 95%.');
q('alb','Prezența blaștilor în sângele periferic fără forme intermediare se numește:',['hiatus leucemic','caracteristic leucemiei acute','reacție leucemoidă','deviere la stânga','caracteristic LMC în faza cronică'],'AB','');
q('alb','Leucemia acută:',['> 20% blaști în măduvă','triada: anemie, infecții, sângerări','t(15;17) — leucemie promielocitară, risc de CID','umbre Gumprecht','cromozom Philadelphia obligatoriu'],'ABC','Umbrele Gumprecht = LLC.');
q('alb','Leucemia limfatică cronică:',['limfocitoză cu limfocite B mature','umbre Gumprecht pe frotiu','leucocitoză 15.000–200.000/mm³','blaști > 20% în măduvă','FAL absentă și Philadelphia +'],'ABC','');
q('alb','Mielomul multiplu:',['bandă M (monoclonală) la electroforeză','plasmocitoză medulară crescută','proteinurie Bence-Jones (lanțuri ușoare)','proteina Bence-Jones precipită la 50–60 °C și se redizolvă la fierbere','IgM monoclonală — tipic'],'ABCD','IgM monoclonală = macroglobulinemia Waldenström.');
q('alb','Leucemia mieloidă cronică:',['leucocitoză cu bazofilie','cromozom Philadelphia > 95%','FAL scăzută','vitamina B12 mult crescută','umbre Gumprecht'],'ABCD','Criza blastică: > 20% blaști.');
c('alb','Leucocitoză / leucopenie','> 10.000 / < 4.000 per mm³');
c('alb','Neutropenie','< 1.500/mm³; agranulocitoză < 500/mm³');
c('alb','Reacție leucemoidă vs LMC','Leucemoidă: FAL ↑, B12 N, Ph absent. LMC: FAL ↓, B12 ↑↑, Ph > 95%');
c('alb','Mononucleoză (EBV)','Limfocite atipice > 10%, anticorpi heterofili (Paul-Bunnell, Monospot), VCA-IgM');
c('alb','Leucemie acută','> 20% blaști medular, hiatus leucemic, triadă: anemie + infecții + sângerări');
c('alb','t(15;17)','Leucemie promielocitară → CID, răspunde la acid retinoic');
c('alb','LLC','Limfocite B mature, umbre Gumprecht');
c('alb','Mielom','Bandă M, plasmocite medulare ↑, Bence-Jones (precipită 50–60 °C), β2-microglobulina = prognostic');

/* ───────── HEMOSTAZĂ ───────── */
q('hem','Valori normale ale hemostazei:',['trombocite 150.000–450.000/mm³','timp de sângerare (Ivy) 2–8 min','aPTT 25–35 s','PT (Quick) 11–14 s','INR 2–3 la persoana sănătoasă'],'ABCD','INR normal 0,8–1,2; 2–3 e ținta sub AVK.');
q('hem','Băiat cu hemartroze: trombocite normale, TS normal, aPTT 68 s, PT normal:',['coagulopatie pe calea intrinsecă','compatibil cu hemofilie A sau B','trombocitopatie','deficit de factor VII','boala von Willebrand obligatoriu'],'AB','aPTT ↑ cu PT normal: hemofilie, heparină, anticoagulant lupic. Sângerări tardive, hemartroze.');
q('hem','Femeie cu menoragii și sângerări gingivale: trombocite normale, TS prelungit, aPTT ușor prelungit, PT normal:',['boala von Willebrand','cea mai frecventă coagulopatie ereditară','hemofilie A','trombocitopenie imună','deficit de factor XIII'],'AB','FvW mediază aderarea plachetară și transportă FVIII → TS ↑ și aPTT ↑.');
q('hem','Timpul de sângerare se alungește în:',['trombocitopenii','tratament cu aspirină / AINS','trombastenia Glanzmann','sindrom Bernard-Soulier','hemofilia A'],'ABCD','TS e normal în coagulopatii (hemofilii).');
q('hem','PT alungit cu aPTT normal:',['tratament cu antivitamine K','deficit de factor VII','hepatopatie (precoce)','hemofilie A','heparină nefracționată'],'ABC','FVII are cel mai scurt timp de înjumătățire → se scurtează primul.');
q('hem','Testul Koller: după vitamina K i.m. 3 zile, PT nu se normalizează. Concluzie:',['hepatopatie cronică (insuficiență de sinteză)','carență de vitamina K','colestază pură','supradozaj de heparină','hemofilie'],'A','Normalizarea PT → carență de vitamina K (ex. colestază, malabsorbție).');
q('hem','Pacient cu sepsis: trombocite 45.000, fibrinogen 90 mg/dL, PT și aPTT prelungite, D-dimeri foarte crescuți, schizocite:',['coagulare intravasculară diseminată (CID)','fibrinoliză primară','consum de factori și trombocite','trombocitopenie imună izolată','hemofilie'],'AC','În fibrinoliza primară trombocitele și D-dimerii sunt normali.');
q('hem','Fibrinoliza primară:',['trombocite normale','fibrinogen scăzut','PDF crescuți','D-dimeri normali','D-dimeri foarte crescuți'],'ABCD','');
q('hem','INR țintă la un pacient cu fibrilație atrială sub acenocumarol (Sintrom):',['2,0–3,0','2,5–3,5','0,8–1,2','1,5–2,5 ori aPTT','4,0–5,0'],'A','Valve protetice mecanice: 2,5–3,5. INR > 5 → risc hemoragic.');
q('hem','Pacient sub AVK, înainte de o extracție dentară. Ce e corect?',['se verifică INR în ziua intervenției / cu puțin timp înainte','INR < 1,5 indică risc trombotic','INR > 5 indică risc hemoragic crescut','aPTT e testul de monitorizare a AVK','AVK acționează pe factorii II, VII, IX, X'],'ABCE','AVK se monitorizează prin INR; aPTT monitorizează heparina nefracționată.');
q('hem','Monitorizarea anticoagulantelor:',['heparina nefracționată — aPTT (țintă 1,5–2,5×)','HGMM — activitate anti-Xa','AVK — INR','NOAC — INR de rutină','HGMM — aPTT obligatoriu'],'ABC','NOAC nu necesită monitorizare de rutină.');
q('hem','Antidoturi:',['heparină — sulfat de protamină','dabigatran — idarucizumab','xabani (rivaroxaban, apixaban) — andexanet alfa','AVK — vitamina K','heparină — vitamina K'],'ABCD','');
q('hem','Pacient pe heparină de 7 zile; trombocitele scad cu 50%:',['suspiciune de trombocitopenie indusă de heparină (TIH)','se oprește heparina','se trece la un inhibitor direct de trombină','se crește doza de heparină','e un efect normal, fără importanță'],'ABC','');
q('hem','Trombocitopenii prin consum/distrucție crescută:',['CID','trombocitopenie imună','TIH (heparină)','anemie aplastică','chimioterapie'],'ABC','Aplazia și chimioterapia → scăderea producției.');
q('hem','Hemostaza primară vs secundară — tipul de sângerare:',['primară: peteșii, purpură, sângerări imediate (gingivale, epistaxis)','secundară: hematoame, hemartroze, sângerări tardive','primară: hemartroze','secundară: peteșii izolate','factorul von Willebrand mediază aderarea plachetară'],'ABE','');
q('hem','D-dimerii:',['au valoare predictivă negativă mare pentru TVP/TEP','normal < 500 µg/L','cresc și în sarcină, postoperator, cancer','un rezultat crescut confirmă TEP','sunt normali în CID'],'ABC','Sunt nespecifici: valoarea lor e să excludă trombembolismul.');
c('hem','Trombocite','150.000–450.000/mm³; VPM 8–13 fL');
c('hem','Timp de sângerare (Ivy)','2–8 min; ↑ în trombocitopenii, trombocitopatii, vW, aspirină. Normal în hemofilie');
c('hem','aPTT','25–35 s; cale intrinsecă + comună; heparină nefracționată țintă 1,5–2,5×');
c('hem','PT / INR','PT 11–14 s (cale extrinsecă: VII). INR 0,8–1,2; țintă AVK 2–3 (valve 2,5–3,5)');
c('hem','aPTT ↑, PT normal','Hemofilie A/B, heparină, anticoagulant lupic');
c('hem','PT ↑, aPTT normal','AVK, deficit VII, hepatopatie precoce');
c('hem','Test Koller','Vit. K i.m. × 3 zile: PT se normalizează → carență K; nu → hepatopatie');
c('hem','CID','Trombocite ↓, fibrinogen ↓, PT/aPTT/TT ↑, PDF ↑, D-dimeri ↑');
c('hem','Fibrinoliză primară','Trombocite N, fibrinogen ↓, PDF ↑, D-dimeri N');
c('hem','D-dimeri','< 500 µg/L; VPN mare pentru TVP/TEP');
c('hem','Antidoturi','Heparină → protamină · dabigatran → idarucizumab · xabani → andexanet · AVK → vit. K');
c('hem','HGMM / NOAC','HGMM: anti-Xa. NOAC: fără monitorizare de rutină');

/* ───────── DIGESTIV ───────── */
q('dig','pH-metria esofagiană 24 h:',['standardul pentru boala de reflux gastro-esofagian','reflux acid: pH < 4','reflux biliar (alcalin): pH > 8','standardul pentru acalazie','sonda la 5 cm deasupra SEI'],'ABCE','Acalazia → manometrie.');
q('dig','Semne de alarmă care impun endoscopia digestivă superioară:',['disfagie','scădere ponderală','anemie','hemoragie digestivă superioară','pirozis izolat la un tânăr'],'ABCD','Tinerii fără alarmă: tratament empiric cu IPP.');
q('dig','Biopsia este obligatorie în:',['ulcerul gastric (excluderea malignității)','esofagul Barrett','ulcerul duodenal necomplicat','suspiciunea de cancer esofagian','diagnosticul de certitudine al malabsorbției (biopsie intestinală)'],'ABDE','Ulcerul duodenal nu se biopsiază de rutină.');
q('dig','Testele pentru Helicobacter pylori:',['testul respirator cu uree marcată — standard de aur neinvaziv','antigenul fecal — util în monitorizarea eradicării','serologia nu poate confirma eradicarea (IgG persistă)','testul ureazei rapide e invaziv (biopsie)','serologia e testul de elecție după tratament'],'ABCD','');
q('dig','Steatoree:',['grăsimi fecale > 7 g/zi','normal 2–6 g/zi','pe un regim cu 100 g lipide/zi','azotoreea apare precoce în insuficiența pancreatică','grăsimi fecale > 20 g/zi obligatoriu'],'ABC','Azotoreea apare tardiv (> 70% din parenchim afectat).');
q('dig','Hiperamilazemie apare în:',['pancreatita acută','parotidită (urliană)','ulcer perforat','ocluzie intestinală','hepatita A'],'ABCD','Lipaza e mai specifică pentru pancreas.');
q('dig','În pancreatita acută:',['amilaza crește în primele 24 h și revine în ~3 zile','lipaza persistă mai mult și e mai specifică','amilazuria crește tardiv și persistă 7–10 zile','amilaza crescută izolat exclude originea salivară','lipaza e normală'],'ABC','Amilază + lipază crescute împreună exclud originea salivară.');
q('dig','Elastaza fecală = 80 µg/g:',['insuficiență pancreatică exocrină severă','normal','insuficiență ușoară','test pentru H. pylori','test pentru steatoză hepatică'],'A','> 200 normal; 100–200 ușoară-moderată; < 100 severă.');
q('dig','Hemocult pozitiv la un pacient de 60 de ani:',['colonoscopie — standard de aur','irigoscopia e mai puțin sensibilă','se repetă hemocultul peste 5 ani','biopsie hepatică','gastroscopie obligatoriu, fără colon'],'AB','');
q('dig','Gastrinemia se cere la suspiciunea de:',['sindrom Zollinger-Ellison','boală celiacă','pancreatită acută','acalazie','colită ulcerativă'],'A','Ulcere multiple, distale, refractare.');
c('dig','pH-metrie 24 h','Standard pentru RGE; acid pH < 4, alcalin pH > 8');
c('dig','Manometrie esofagiană','Standard pentru acalazie');
c('dig','H. pylori','Test respirator cu uree = standard neinvaziv; Ag fecal pentru control; serologia nu confirmă eradicarea');
c('dig','Steatoree','> 7 g grăsimi/zi (normal 2–6 g/zi la 100 g lipide)');
c('dig','Amilază / lipază','Amilaza 30–220 U/L, ↑ primele 24 h, normal în 3 zile. Lipaza 10–160 U/L, mai specifică, persistă');
c('dig','Elastaza fecală','> 200 µg/g normal · 100–200 ușoară · < 100 severă');
c('dig','Ulcer gastric','Biopsie obligatorie (ulcerul duodenal — nu)');

/* ───────── FICAT ȘI ICTER ───────── */
q('fic','ALAT 1.200 UI/L, ASAT 950 UI/L, bilirubină 6 mg/dL, anti-HAV IgM pozitiv:',['hepatită acută virală A','hepatocitoliză (> 10× normal)','raport De Ritis < 1','raport De Ritis > 2','colestază pură'],'ABC','De Ritis < 1 în hepatite virale; > 2 în hepatita etanolică.');
q('fic','ASAT 180, ALAT 70, GGT 420 UI/L, VEM 104 fL, IgA crescute:',['sugestiv pentru afectare hepatică etanolică','raport De Ritis > 2','hepatită virală acută','GGT reflectă consumul cronic de alcool','macrocitoză prin etilism'],'ABDE','');
q('fic','Sindromul colestatic:',['GGT crescută','fosfatază alcalină crescută','bilirubină directă crescută','colinesterază crescută','raport GGT/ASAT > 1'],'ABCE','');
q('fic','Sindromul hepatopriv (insuficiență de sinteză):',['albumină scăzută','index de protrombină scăzut','colinesterază scăzută','fibrinogen scăzut','GGT crescută'],'ABCD','Colinesteraza scade cel mai precoce. GGT = colestază.');
q('fic','Ciroză decompensată: IP 52%, albumină 2,6 g/dL, trombocite 80.000/mm³, amoniac crescut. Importanță practică:',['risc hemoragic crescut (inclusiv la extracții)','sindrom hepatopriv sever','hipersplenism','amoniacul — factor principal al encefalopatiei','funcție hepatică normală'],'ABCD','IP < 60% în ciroze.');
q('fic','Icter: BT 4 mg/dL, BD 10% din BT, urină fără bilirubină, urobilinogen crescut, LDH crescut:',['icter hemolitic (prehepatic)','icter acoluric','icter mecanic','icter hepatocelular','bilirubină indirectă crescută'],'ABE','Bilirubina indirectă nu trece în urină.');
q('fic','Icter: BT 14 mg/dL, BD 80%, urobilinogen urinar absent, scaune decolorate, urini închise, FAL > 10× normal:',['icter mecanic (obstructiv)','colestază extrahepatică','icter hemolitic','raport GGT/ASAT > 3','icter acoluric'],'ABD','Urobilinogenul lipsește pentru că bilirubina nu ajunge în intestin.');
q('fic','Icter hepatocelular:',['BD 20–50% din BT','bilirubinurie prezentă','urobilinogen crescut','scaune hipercrome','haptoglobină absentă'],'ABC','');
q('fic','FAL crescută — originea hepatică se confirmă prin:',['5′-nucleotidază crescută','GGT crescută','FAL osoasă crescută','PTH crescut','calcemie crescută'],'AB','');
q('fic','Markeri și asocieri:',['AMA — ciroză biliară primitivă','ANA — hepatită autoimună','AFP > 200 ng/mL + nodul — suspiciune de carcinom hepatocelular','IgG crescute — hepatita etanolică','anti-HAV IgM — hepatită B acută'],'ABC','IgG ↑ → hepatită autoimună; IgA ↑ → etanolică.');
q('fic','Creșterea izolată a GGT sugerează:',['steatoză alcoolică / consum cronic de alcool','hemoliză','hepatită virală acută','obstrucție biliară completă','insuficiență hepatică'],'A','');
c('fic','Transaminaze','ASAT < 38/32, ALAT < 41/31 UI/L (B/F). > 10× hepatită acută; 5–10× cronică activă/ciroză');
c('fic','De Ritis (ASAT/ALAT)','~1,3 normal; < 1 hepatite virale; > 2 etanolică');
c('fic','Colestază','GGT ↑, FAL ↑, BD ↑; GGT/ASAT > 1');
c('fic','Hepatopriv','Albumină ↓, IP ↓ (< 60% în ciroză), colinesterază ↓ (precoce), fibrinogen ↓');
c('fic','Bilirubină','BT ~1 mg/dL; icter > 2–2,5; BD < 20% din BT');
c('fic','Icter hemolitic','BI ↑, BD < 20%, acoluric, urobilinogen ↑, fără bilirubinurie');
c('fic','Icter hepatocelular','BD 20–50%, coluric, urobilinogen ↑, bilirubinurie +');
c('fic','Icter mecanic','BD > 50%, urobilinogen absent, scaune decolorate, GGT/ASAT > 3');
c('fic','Autoanticorpi hepatici','ANA → hepatită autoimună · AMA → ciroză biliară primitivă');
c('fic','AFP','> 200 ng/mL + nodul ecografic → hepatocarcinom (biopsie)');

/* ───────── HIDRO-ELECTROLITIC ───────── */
q('he','Compartimentele hidrice la adult:',['apa totală ~60% din greutate','intracelular ~40% (2/3)','extracelular ~20% (1/3)','plasma ~5% din greutate','interstițiul ~40% din greutate'],'ABCD','Interstițiul ~15% din greutate (3/4 din EC).');
q('he','Na⁺ 140 mEq/L, glicemie 180 mg/dL, uree 30 mg/dL. Osmolaritatea plasmatică:',['295 mOsm/L — normală','280 mOsm/L','320 mOsm/L — crescută','260 mOsm/L — scăzută','350 mOsm/L'],'A','2 × 140 + 180/18 + 30/6 = 280 + 10 + 5 = 295 (normal 275–295).');
q('he','Na⁺ = 128 mEq/L, glicemie = 700 mg/dL. Natremia corectată:',['≈ 137,6 mEq/L — hiponatremie falsă (diluțională prin hiperglicemie)','128 — hiponatremie reală','≈ 150 — hipernatremie','≈ 118','nu se corectează'],'A','128 + 1,6 × (700 − 100)/100 = 128 + 9,6 = 137,6.');
q('he','Hiponatremie cu osmolaritate plasmatică normală (pseudohiponatremie) apare în:',['hiperlipidemie severă','hiperproteinemie (mielom)','SIADH','ciroză','vărsături'],'AB','');
q('he','Hiponatremie diluțională (hipervolemică/euvolemică):',['insuficiență cardiacă congestivă','ciroză decompensată','SIADH','diabet insipid','boala Addison'],'ABC','Diabetul insipid → hipernatremie. Addison → pierdere de sodiu.');
q('he','Cauze de hipernatremie:',['diabet insipid','pierderi de apă (transpirații, diaree osmotică)','lipsa accesului la apă (vârstnic, comă)','exces de mineralocorticoizi','SIADH'],'ABCD','');
q('he','Hiponatremie hipovolemică cu Na⁺ urinar < 20 mEq/L sugerează:',['pierderi extrarenale (digestive)','pierderi renale (diuretice precoce, nefropatie)','SIADH','insuficiență cardiacă','hiperaldosteronism'],'A','Na urinar > 20 → pierderi renale.');
q('he','Bărbat 70 kg, Na⁺ = 125 mEq/L. Deficitul de sodiu ((140 − Na) × G × 0,6):',['630 mmol','525 mmol','1050 mmol','105 mmol','315 mmol'],'A','15 × 70 × 0,6 = 630 mmol. La femei × 0,5.');
q('he','Semne de deshidratare (hipovolemie):',['tahicardie și hipotensiune ortostatică','mucoase uscate, turgor scăzut','timp de reumplere capilară > 2 s','hemoconcentrație (Ht ↑)','edeme și creștere în greutate'],'ABCD','Edemele = hipervolemie.');
q('he','Hiperkaliemie:',['K⁺ > 5 mEq/L','cauza principală — insuficiența renală','T „în cort” pe ECG','K⁺ < 3,5 mEq/L','e corectată cu 1 ml KCl 7,45%'],'ABC','KCl se dă în hipokaliemie (1 ml KCl 7,45% = 1 mmol K⁺).');
c('he','Apa corporală','60% din G: IC 40% · EC 20% (plasmă 5%, interstițiu 15%)');
c('he','Ionograma','Na 135–145 · K 3,5–5 · Cl 98–106 · HCO₃ 22–26');
c('he','Osmolaritate','275–295 mOsm/L = 2·Na + glicemie/18 + uree/6');
c('he','Na corectat (hiperglicemie)','Na + 1,6 × (glicemie − 100)/100');
c('he','Deficit Na','(140 − Na) × G × 0,6 (B) / 0,5 (F)');
c('he','Deficit K','(4 − K) × G × 0,4; max ~150 mmol/zi');
c('he','Pseudohiponatremie','Osmolaritate normală: hiperlipidemie, hiperproteinemie');
c('he','Na urinar în hiponatremia hipovolemică','< 20 → extrarenal (digestiv) · > 20 → renal');
c('he','Severitate deshidratare','Pierdere ponderală 2% ușoară · 5–8% moderată · > 8% severă; reumplere capilară > 2 s');

/* ───────── ACIDO-BAZIC ───────── */
q('ab','pH 7,24, PaCO₂ 28 mmHg, HCO₃⁻ 12 mmol/L:',['acidoză metabolică','parțial compensată respirator','acidoză respiratorie','alcaloză metabolică','total compensată'],'AB','pH și HCO₃ scad în același sens → metabolică; PaCO₂ scăzută = compensare.');
q('ab','pH 7,28, PaCO₂ 62 mmHg, HCO₃⁻ 29 mmol/L, la un pacient cu BPOC:',['acidoză respiratorie','compensată parțial renal (cronică)','acidoză metabolică','alcaloză respiratorie','normal'],'AB','pH și HCO₃ în sens opus → respiratorie. HCO₃ crescut = compensare renală.');
q('ab','pH 7,53, PaCO₂ 28 mmHg, HCO₃⁻ 23 mmol/L, la o pacientă anxioasă cu parestezii:',['alcaloză respiratorie acută','hiperventilație','alcaloză metabolică','acidoză respiratorie','compensare renală completă'],'AB','HCO₃ încă normal → acută, necompensată.');
q('ab','pH 7,51, PaCO₂ 47 mmHg, HCO₃⁻ 35 mmol/L după vărsături repetate:',['alcaloză metabolică','sensibilă la clor (se corectează cu ser fiziologic)','alcaloză respiratorie','acidoză metabolică','hipoventilație compensatorie'],'ABE','');
q('ab','Valori gazometrice normale:',['pH 7,35–7,45','PaCO₂ 35–45 mmHg','HCO₃⁻ 22–26 mmol/L','BE −3 … +3 mmol/L','PaO₂ 40–60 mmHg'],'ABCD','PaO₂ ≥ 80 mmHg.');
q('ab','Na⁺ 140, Cl⁻ 100, HCO₃⁻ 10 mmol/L. Anionul nedeterminat:',['30 — crescut','12 — normal','50','8 — scăzut','nu se poate calcula'],'A','AN = Na − (Cl + HCO₃) = 140 − 110 = 30 (normal 12 ± 4).');
q('ab','Acidoză metabolică cu anion gap crescut:',['cetoacidoză diabetică','acidoză lactică','intoxicație cu metanol, etilenglicol, salicilați','boală cronică de rinichi avansată','diaree'],'ABCD','Diareea → acidoză cu AN normal (hipercloremică).');
q('ab','Acidoză metabolică cu anion gap normal (hipercloremică):',['diaree','acidoză tubulară renală','fistule digestive','cetoacidoză','acidoză lactică'],'ABC','Pierderi de bicarbonat digestive sau renale.');
q('ab','Alcaloză respiratorie apare în:',['anxietate / hiperventilație','sarcină (trimestrul III)','intoxicație cu salicilați (inițial)','embolie pulmonară (debut)','BPOC cu hipercapnie'],'ABCD','');
q('ab','Compensarea tulburărilor acido-bazice:',['respiratorie — în minute','renală — începe în 12–24 h, maxim la 3–5 zile','o tulburare total compensată înainte de tratament este mixtă','compensarea readuce întotdeauna pH-ul exact la 7,40','compensarea renală e instantanee'],'ABC','');
q('ab','pH 7,40, PaCO₂ 25 mmHg, HCO₃⁻ 15 mmol/L, febră și insuficiență renală acută:',['tulburare mixtă','alcaloză respiratorie + acidoză metabolică','normal (pH normal)','acidoză respiratorie pură','alcaloză metabolică pură'],'AB','pH normal cu valori anormale = mixt.');
q('ab','Necesarul de bicarbonat în acidoza metabolică:',['0,3 × G (kg) × BE','0,6 × G × (140 − Na)','30 × VEMS','G × 0,4 × (4 − K)','Na − (Cl + HCO₃)'],'A','');
q('ab','Alcaloză metabolică rezistentă la clor:',['hiperaldosteronism','exces de bicarbonat administrat','vărsături','aspirație nazogastrică','diuretice (după oprire)'],'AB','Vărsăturile și diureticele → sensibile la clor.');
c('ab','Gazometrie normală','pH 7,35–7,45 · PaCO₂ 35–45 · HCO₃ 22–26 · BE ±3 · PaO₂ ≥ 80');
c('ab','Regula sensului','pH și HCO₃ în același sens → metabolic; în sens opus → respirator');
c('ab','Anion gap','Na − (Cl + HCO₃) = 12 ± 4');
c('ab','AG crescut','Cetoacidoză, acidoză lactică, metanol/etilenglicol/salicilați, BCR avansată');
c('ab','AG normal','Diaree, fistule, acidoză tubulară renală');
c('ab','Alcaloză metabolică','Sensibilă la Cl: vărsături, diuretice. Rezistentă: hiperaldosteronism, exces HCO₃');
c('ab','Alcaloză respiratorie','Anxietate, febră, sarcină, salicilați (inițial), embolie, durere');
c('ab','Compensare','Respiratorie: minute. Renală: 12–24 h, maxim 3–5 zile. Total compensat = mixt');
c('ab','Necesar bicarbonat','0,3 × G × BE');

/* ───────── RINICHI ȘI URINĂ ───────── */
q('ren','Uree 110 mg/dL, creatinină 2,1 mg/dL după diaree severă; Na urinar scăzut, densitate urinară 1030:',['BUN ≈ 50 mg/dL','raport BUN/creatinină ≈ 24 — leziune renală acută prerenală','necroză tubulară acută','funcție tubulară păstrată','obstrucție postrenală'],'ABD','BUN = uree/2,2 = 50; 50/2,1 ≈ 24 > 20 → prerenal.');
q('ren','Raportul BUN/creatinină:',['normal 10–20','> 20 — cauză prerenală','< 10 — cauză renală intrinsecă (NTA)','10–20 — poate fi postrenal','> 20 — necroză tubulară acută'],'ABCD','');
q('ren','Leziunea renală acută (LRA):',['creatinina crește cu ≥ 0,3 mg/dL în 48 h','e de regulă reversibilă','NGAL normal pledează pentru cauză prerenală','FENa < 1% sugerează cauză prerenală','e ireversibilă prin definiție'],'ABCD','');
q('ren','Boala cronică de rinichi (BCR):',['RFG < 60 ml/min/1,73 m² cel puțin 3 luni','G3a = RFG 45–59','G4 = RFG 15–29','G5 = RFG < 15','G2 = RFG < 30'],'ABCD','G1 ≥ 90; G2 60–89; G3b 30–44.');
q('ren','Pacient cu BCR G4: modificări biologice așteptate:',['anemie normocitară aregenerativă (deficit de EPO)','hipocalcemie (deficit de 1,25(OH)₂D)','hiperfosfatemie și hiperparatiroidism secundar','acidoză metabolică cu AG crescut','hipokaliemie severă'],'ABCD','Tipic apare hiperkaliemia.');
q('ren','Sindromul nefrotic:',['proteinurie > 3,5 g/zi','hipoalbuminemie și edeme','hipercolesterolemie','lipidurie, cilindri grași','hematurie macroscopică obligatorie'],'ABCD','');
q('ren','Diureză 300 ml/24 h:',['oligurie','anurie','poliurie','normală','nicturie'],'A','Oligurie < 400 ml/zi; anurie < 50(–100) ml/zi; poliurie > 2500 ml/zi.');
q('ren','Densitate urinară fixă 1010 la determinări repetate:',['izostenurie','pierderea capacității de concentrare/diluție','BCR avansată','hiperstenurie','normal'],'ABC','Normal 1015–1025.');
q('ren','Albuminurie 150 mg/24 h la un diabetic:',['categoria A2 (moderat crescută)','sugestivă pentru boala renală diabetică (mai ales cu retinopatie)','normală','categoria A3','sindrom nefrotic'],'AB','A1 < 30; A2 30–300; A3 > 300 mg/24 h.');
q('ren','Urocultură — interpretare:',['> 100.000 UFC/mL — infecție urinară','< 1.000 UFC/mL — fiziologic','10.000–100.000 — zonă de graniță, se repetă','1.000–10.000 — infecție certă','> 100.000 — contaminare'],'ABC','');
q('ren','Glicozuria apare când glicemia depășește:',['160–180 mg/dL (pragul renal)','100 mg/dL','126 mg/dL','250 mg/dL','70 mg/dL'],'A','');
q('ren','Examen de urină normal:',['proteine, glucoză, corpi cetonici absente','urobilinogen prezent (pozitiv)','hematii și leucocite < 5/câmp','bilirubină pozitivă','nitriți pozitivi'],'ABC','Nitriții pozitivi → bacterii gram-negative.');
c('ren','Uree / BUN','Uree 15–45 mg/dL; BUN = uree/2,2 (7–18)');
c('ren','Creatinină','B 0,8–1,3 · F 0,6–1 mg/dL');
c('ren','BUN/creatinină','10–20 normal · > 20 prerenal · < 10 renal (NTA)');
c('ren','LRA','Creatinina ↑ ≥ 0,3 mg/dL în 48 h; FENa < 1% prerenal');
c('ren','Stadii BCR (RFG)','G1 ≥ 90 · G2 60–89 · G3a 45–59 · G3b 30–44 · G4 15–29 · G5 < 15');
c('ren','Albuminurie','A1 < 30 · A2 30–300 · A3 > 300 mg/24 h (sau mg/g creatinină)');
c('ren','Diureză','1200–1500 ml/zi · oligurie < 400 · anurie < 50 · poliurie > 2500');
c('ren','Densitate urinară','1015–1025; izostenurie 1008–1012');
c('ren','Proteinurie','Normal < 150 mg/zi; nefrotică > 3,5 g/zi');
c('ren','Urocultură','> 100.000 UFC/mL infecție · 10.000–100.000 repetă · < 1.000 fiziologic');
c('ren','Prag renal glucoză','160–180 mg/dL');

/* ───────── DIABET ───────── */
q('dz','Glicemie à jeun 132 mg/dL, confirmată în altă zi; HbA1c 6,9%:',['diabet zaharat','alterarea glicemiei à jeun','toleranță normală','HbA1c ≥ 6,5% — criteriu de diabet','prediabet'],'AD','');
q('dz','Glicemie à jeun 118 mg/dL, TTGO la 2 h 165 mg/dL:',['alterarea glicemiei à jeun (110–125)','scăderea toleranței la glucoză (140–199)','diabet zaharat','normal','prediabet'],'ABE','');
q('dz','Criterii de diagnostic al diabetului zaharat:',['glicemie à jeun ≥ 126 mg/dL','TTGO la 2 h ≥ 200 mg/dL','HbA1c ≥ 6,5%','glicemie aleatorie ≥ 200 mg/dL cu simptome','HbA1c 5,7–6,4%'],'ABCD','HbA1c 5,7–6,4% = prediabet.');
q('dz','Tânăr de 19 ani: glicemie 480 mg/dL, pH 7,15, HCO₃⁻ 8 mmol/L, cetonurie +++, respirație Kussmaul:',['cetoacidoză diabetică','stadiul de comă (pH ≤ 7,2, HCO₃ ≤ 10)','acidoză metabolică cu AG crescut','comă hiperosmolară','tipic pentru DZ tip 2'],'ABC','Triada CAD: hiperglicemie > 250, cetoză, acidoză metabolică. Tipică pentru DZ tip 1.');
q('dz','Vârstnic cu DZ tip 2, confuz: glicemie 850 mg/dL, osmolaritate 360 mOsm/L, pH 7,38, cetonurie absentă:',['comă diabetică hiperosmolară','cetoacidoză diabetică','deshidratare severă','acidoză lactică','hipoglicemie'],'AC','CDHO: glicemie > 600, osmolaritate > 320–330, fără cetoză, pH normal.');
q('dz','Diferențe DZ tip 1 vs tip 2:',['tip 1: debut de regulă < 30 ani','tip 1: deficit absolut de insulină, tendință la cetoză','tip 2: frecvent obezi (~80%)','tip 2: debut de regulă > 40 ani','tip 1: peptid C crescut'],'ABCD','În tipul 1 peptidul C e scăzut/absent.');
q('dz','Hipoglicemie (glicemie 45 mg/dL) cu insulină crescută și peptid C scăzut:',['administrare exogenă de insulină','insulinom','sulfoniluree','post prelungit','normal'],'A','Insulina exogenă nu conține peptid C. Insulinom/sulfoniluree: insulină ↑ și peptid C ↑.');
q('dz','Hipoglicemia:',['glicemie < 70 mg/dL cu simptome','manifestări neuroglicopenice și de contrareglare (adrenergice)','cauze exogene: insulină, antidiabetice orale, alcool','cauză organică endogenă: insulinom','glicemie < 110 mg/dL'],'ABCD','');
q('dz','Ținte terapeutice la diabeticul adult (ADA):',['HbA1c < 7%','glicemie à jeun 80–130 mg/dL','glicemie postprandială < 180 mg/dL','HbA1c < 5%','glicemie à jeun < 60 mg/dL'],'ABC','');
q('dz','Diabet gestațional (TTGO 75 g, săpt. 24–28) — praguri:',['à jeun ≥ 92 mg/dL','la 1 h ≥ 180 mg/dL','la 2 h ≥ 153 mg/dL','à jeun ≥ 126 mg/dL obligatoriu','la 2 h ≥ 200 mg/dL obligatoriu'],'ABC','Ajunge o singură valoare depășită.');
q('dz','Screeningul neuropatiei diabetice:',['monofilament Semmes-Weinstein 10 g','diapazon 128 Hz (vibratorie)','hipotensiune ortostatică (neuropatie autonomă)','ECG de efort','spirometrie'],'ABC','');
q('dz','Glicemie 300 mg/dL, Na⁺ 130 mEq/L, K⁺ 4, uree 60 mg/dL. Osmolaritatea (2×(Na+K) + glicemie/18 + uree/6):',['≈ 295 mOsm/L','≈ 330 mOsm/L','≈ 268 mOsm/L','≈ 360 mOsm/L','≈ 250 mOsm/L'],'A','2 × 134 + 16,7 + 10 = 268 + 26,7 ≈ 295.');
c('dz','Glicemie à jeun','70–110 normal · 110–125 AGJ · ≥ 126 DZ');
c('dz','TTGO 2 h','< 140 normal · 140–199 STG · ≥ 200 DZ');
c('dz','HbA1c','< 5,7 normal · 5,7–6,4 prediabet · ≥ 6,5% DZ; țintă < 7%');
c('dz','Cetoacidoză','Glicemie > 250 + cetoză + acidoză. Comă: pH ≤ 7,2, HCO₃ ≤ 10');
c('dz','Comă hiperosmolară','Glicemie > 600, osmolaritate > 320–330, fără cetoză, pH normal');
c('dz','Hipoglicemie','< 70 mg/dL cu simptome; insulină ↑ + peptid C ↓ → insulină exogenă');
c('dz','DZ gestațional','à jeun ≥ 92 · 1 h ≥ 180 · 2 h ≥ 153 mg/dL');
c('dz','Insulinemie','6–26 µU/mL');

/* ───────── PROTEINE, ACID URIC, REUMATOLOGIE ───────── */
q('prot','Valori normale ale proteinelor:',['proteine totale 6,7–8,4 g/dL','albumine 3,5–5,5 g/dL','proteinurie < 150 mg/zi','γ-globuline 40–50%','raport A/G < 1'],'ABC','A/G < 1 apare în hepatopatii cronice.');
q('prot','Imunoglobuline:',['IgG e singura care traversează placenta','IgA e imunoglobulina majoră din secreții (inclusiv salivă)','IgM apare în răspunsul primar','IgE intervine în hipersensibilitatea de tip I','IgM traversează placenta'],'ABCD','');
q('prot','Electroforeza în ciroza hepatică:',['albumine scăzute','creștere policlonală de γ-globuline („dom” cirotic)','fuziune beta-gama','vârf monoclonal îngust','albumine crescute'],'ABC','Vârful monoclonal = mielom / gamapatie.');
q('prot','Electroforeza în sindromul nefrotic:',['albumine scăzute','α2-globuline crescute','hipoproteinemie','γ-globuline mult crescute','proteine totale crescute'],'ABC','');
q('prot','Bărbat 55 ani, acid uric 9,8 mg/dL, monoartrită acută a halucelui după o masă copioasă cu alcool:',['criză de gută','cauza cea mai frecventă: scăderea excreției renale (~90%)','se evită aspirina','tratament acut: AINS și colchicină','allopurinol obligatoriu în criza acută ca primă măsură'],'ABCD','Aspirina scade excreția renală de acid uric. Hipouricemiantele se încep după criză.');
q('prot','Allopurinolul și febuxostatul acționează prin:',['inhibarea xantin-oxidazei','creșterea excreției renale','blocarea receptorilor IL-1','inhibarea COX','legarea acidului uric în intestin'],'A','Probenecidul e uricozuric.');
q('prot','Spondilartritele seronegative:',['factor reumatoid absent','asociere frecventă cu HLA-B27','entesita e leziunea inițială','sacroiliită, oligoartrită asimetrică','factor reumatoid prezent obligatoriu'],'ABCD','');
q('prot','Spondilita anchilozantă:',['HLA-B27 prezent la 90–95%','durere lombară inflamatorie, ameliorată de mișcare, nu de repaus','aspect radiologic de „coloană de bambus” (sindesmofite)','RMN — metoda cea mai sensibilă precoce','predomină la femei'],'ABCD','Raport B/F ~4:1, debut 20–40 ani.');
q('prot','Manifestări extraarticulare în spondilita anchilozantă:',['uveită anterioară','aortită / insuficiență aortică','bloc atrio-ventricular','fibroză pulmonară apicală','eritem malar în fluture'],'ABCD','Eritemul malar = lupus.');
q('prot','Artrita psoriazică:',['factor reumatoid și ANA absente','aspect radiologic „toc în călimară” (pencil-in-cup)','poate fi artrită mutilantă','afectează interfalangienele distale','HLA-B27 prezent la 100%'],'ABCD','');
c('prot','Proteine plasmatice','Totale 6,7–8,4 g/dL; albumine 3,5–5,5 g/dL');
c('prot','Imunoglobuline','IgG ~70%, traversează placenta · IgA în secreții · IgM răspuns primar · IgE hipersensibilitate I');
c('prot','Disproteinemii','Acută: α1, α2 ↑ · ciroză: dom γ policlonal · nefrotic: alb ↓, α2 ↑ · mielom: vârf M îngust');
c('prot','Acid uric','B 2–7 · F 2–5,7 mg/dL. Gută: ~90% excreție scăzută');
c('prot','Gută — tratament','Criză: AINS (nu aspirină), colchicină. Cronic: allopurinol/febuxostat (xantin-oxidază), probenecid');
c('prot','Spondilită anchilozantă','HLA-B27 90–95%, B/F 4:1, coloană de bambus, uveită anterioară; RMN cel mai sensibil');
c('prot','Criterii New York (SA)','Sacroiliită bilaterală ≥ gr. II sau unilaterală gr. III–IV + ≥ 1 criteriu clinic');
