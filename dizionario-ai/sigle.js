// Tabelle per le risposte di due lettere
const PROVINCE = 'AG Agrigento|AL Alessandria|AN Ancona|AO Aosta|AP Ascoli Piceno|AQ L’Aquila|AR Arezzo|AT Asti|AV Avellino|BA Bari|BG Bergamo|BI Biella|BL Belluno|BN Benevento|BO Bologna|BR Brindisi|BS Brescia|BT Barletta-Andria-Trani|BZ Bolzano|CA Cagliari|CB Campobasso|CE Caserta|CH Chieti|CL Caltanissetta|CN Cuneo|CO Como|CR Cremona|CS Cosenza|CT Catania|CZ Catanzaro|EN Enna|FC Forlì-Cesena|FE Ferrara|FG Foggia|FI Firenze|FM Fermo|FR Frosinone|GE Genova|GO Gorizia|GR Grosseto|IM Imperia|IS Isernia|KR Crotone|LC Lecco|LE Lecce|LI Livorno|LO Lodi|LT Latina|LU Lucca|MB Monza e Brianza|MC Macerata|ME Messina|MI Milano|MN Mantova|MO Modena|MS Massa-Carrara|MT Matera|NA Napoli|NO Novara|NU Nuoro|OR Oristano|PA Palermo|PC Piacenza|PD Padova|PE Pescara|PG Perugia|PI Pisa|PN Pordenone|PO Prato|PR Parma|PT Pistoia|PU Pesaro e Urbino|PV Pavia|PZ Potenza|RA Ravenna|RC Reggio Calabria|RE Reggio Emilia|RG Ragusa|RI Rieti|RM Roma|RN Rimini|RO Rovigo|SA Salerno|SI Siena|SO Sondrio|SP La Spezia|SR Siracusa|SS Sassari|SU Sud Sardegna|SV Savona|TA Taranto|TE Teramo|TN Trento|TO Torino|TP Trapani|TR Terni|TS Trieste|TV Treviso|UD Udine|VA Varese|VB Verbano-Cusio-Ossola|VC Vercelli|VE Venezia|VI Vicenza|VR Verona|VT Viterbo|VV Vibo Valentia';
const ELEMENTI = 'Ac attinio|Ag argento|Al alluminio|Am americio|Ar argon|As arsenico|At astato|Au oro|Ba bario|Be berillio|Bi bismuto|Br bromo|Ca calcio|Cd cadmio|Ce cerio|Cl cloro|Cm curio|Co cobalto|Cr cromo|Cs cesio|Cu rame|Dy disprosio|Er erbio|Es einsteinio|Eu europio|Fe ferro|Fm fermio|Fr francio|Ga gallio|Gd gadolinio|Ge germanio|He elio|Hf afnio|Hg mercurio|Ho olmio|In indio|Ir iridio|Kr cripto|La lantanio|Li litio|Lr laurenzio|Lu lutezio|Md mendelevio|Mg magnesio|Mn manganese|Mo molibdeno|Na sodio|Nb niobio|Nd neodimio|Ne neon|Ni nichel|No nobelio|Np nettunio|Os osmio|Pa protoattinio|Pb piombo|Pd palladio|Pm promezio|Po polonio|Pr praseodimio|Pt platino|Pu plutonio|Ra radio|Rb rubidio|Re renio|Rh rodio|Rn radon|Ru rutenio|Sb antimonio|Sc scandio|Se selenio|Si silicio|Sm samario|Sn stagno|Sr stronzio|Ta tantalio|Tb terbio|Tc tecnezio|Te tellurio|Th torio|Ti titanio|Tl tallio|Tm tulio|Xe xeno|Yb itterbio|Zn zinco|Zr zirconio';
const TRUCCHI = [
  ['In mezzo al mare', 'AR', 'Le lettere centrali della parola: m-AR-e. Così anche <i>al centro di Roma</i>: <b>OM</b>.'],
  ['Fine di corsa', 'SA', 'Le ultime lettere: cor-SA. <i>Inizio di partita</i> o <i>un po’ di pane</i> danno invece <b>PA</b>.'],
  ['Le estreme del podio', 'PO', 'La prima e l’ultima lettera. Si trova anche come <i>i confini di</i>, <i>i limiti di</i>.'],
  ['Le pari in casa', 'AA', 'Le lettere in posizione pari: c-A-s-A. <i>Le dispari in casa</i>: <b>CS</b>.'],
  ['Le doppie in palla', 'LL', 'Le lettere raddoppiate; anche <i>le gemelle di</i>, <i>una coppia in</i>.'],
  ['Comuni a eco e oca', 'CO', 'Le lettere che si trovano in tutte e due le parole.'],
  ['Vocali in cane', 'AE', 'Solo le vocali, nell’ordine. <i>Senza vocali</i> o <i>consonanti in</i> danno <b>CN</b>.'],
  ['Comincia domani', 'DO', 'Il verbo può riferirsi alla parola, non al fatto: DO-mani. Così <i>finisce tardi</i>: <b>DI</b>.'],
  ['Il contrario di «sì» a Londra', 'NO', 'Un luogo nella definizione indica spesso una lingua straniera.'],
  ['Quattro romani', 'IV', 'Numeri romani. <i>Nove a Cesare</i>: <b>IX</b>; <i>sei per Nerone</i>: <b>VI</b>; <i>cento e uno</i>: <b>CI</b>.'],
  ['E latina', 'ET', 'Parole latine ricorrenti: <b>ET</b>, <b>EGO</b> (io), <b>IPSE</b> (egli stesso), <b>IDEM</b> (lo stesso), <b>CRAS</b> (domani).'],
  ['L’Antico Testamento', 'AT', 'Iniziali e sigle. Un nome proprio seguito da «iniziali di» dà nome e cognome: <i>iniziali di Manzoni</i>, <b>AM</b>.'],
  ['Tra est e sud', 'SE', 'Punti cardinali: <b>NE NO SE SO</b>, e a tre lettere <b>ENE ESE NNE SSO</b>.'],
  ['La nota dopo il sol', 'LA', 'Note: <b>DO RE MI FA SOL LA SI</b>.'],
];
const BREVI = [
  ['Fiumi', 'Po, Inn, Don, Adda, Arno, Elba, Ebro, Oder, Nera, Oglio, Tago, Reno, Nilo, Aniene'],
  ['Isole', 'Cos, Elba, Giava, Creta, Itaca, Ischia, Iona, Malta, Samo, Delo'],
  ['Dèi e miti', 'Era, Eos, Ade, Ate, Ares, Eros, Iside, Ra, Odino, Thor, Leda, Io, Ero, Enea'],
  ['Lettere greche', 'mi, ni, pi, ro, xi, chi, fi, psi, eta, tau, beta, iota, zeta, teta, alfa, omega'],
  ['Uccelli', 'ara, ibis, gru, emù, moa, nandù, upupa, otarda'],
  ['Parole poetiche', 'aere (aria), alma (anima), speme (speranza), desio (desiderio), ei (egli), etra (cielo), ora (soffio d’aria), rio (malvagio)'],
];
