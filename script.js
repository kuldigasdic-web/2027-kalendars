/* ==========================================================================
   1. LATVIJAS 2027. GADA SVĒTKU DIENAS UN VĀRDA DIENAS
   ========================================================================== */
const MONTHS_LV = [
  "Janvāris", "Februāris", "Marts", "Aprīlis", "Maijs", "Jūnijs",
  "Jūlijs", "Augusts", "Septembris", "Oktobris", "Novembris", "Decembris"
];

const WEEKDAYS_LV = ["Pirmd.", "Otrd.", "Trešd.", "Ceturtd.", "Piektd.", "Sestd.", "Svētd."];

const HOLIDAYS_2027 = {
  "2027-01-01": "Jaungada diena",
  "2027-03-26": "Lielā Piektdiena",
  "2027-03-28": "Pirmās Lieldienas",
  "2027-03-29": "Otrās Lieldienas",
  "2027-05-01": "Darba svētki; Satversmes sapulces sasaukšanas diena",
  "2027-05-04": "Latvijas Republikas Neatkarības atjaunošanas diena",
  "2027-05-09": "Mātes diena",
  "2027-05-16": "Vasarsvētki",
  "2027-06-23": "Līgo diena",
  "2027-06-24": "Jāņu diena",
  "2027-11-18": "Latvijas Republikas proklamēšanas diena",
  "2027-12-24": "Ziemassvētku vakars",
  "2027-12-25": "Pirmie Ziemassvētki",
  "2027-12-26": "Otrie Ziemassvētki",
  "2027-12-31": "Vecgada diena"
};

const NAMEDAYS_LV = {
  "01-01": "Laimnesis, Solvita, Solvija",
  "01-02": "Indulis, Ivo, Iva, Ivis",
  "01-03": "Miervaldis, Miervalda, Ringolds",
  "01-04": "Spodra, Ilva, Ilvita",
  "01-05": "Sīmanis, Zintis",
  "01-06": "Spulga, Arnita",
  "01-07": "Rota, Zigmārs, Juliāns, Digmārs",
  "01-08": "Gatis, Ivanda",
  "01-09": "Kaspars, Aksels, Alta",
  "01-10": "Tatjana, Dorisa",
  "01-11": "Smaida, Franciska",
  "01-12": "Reinis, Reina, Reinholds, Renāts",
  "01-13": "Harijs, Ārijs, Āris, Aira",
  "01-14": "Roberts, Roberta, Raitis, Raits",
  "01-15": "Fēlikss, Felicita",
  "01-16": "Lidija, Lida",
  "01-17": "Tenis, Dravis",
  "01-18": "Antons, Antis, Antonijs",
  "01-19": "Andulis, Alnis",
  "01-20": "Oļģerts, Orests, Aļģirds, Aļģis",
  "01-21": "Agnese, Agnija, Agne",
  "01-22": "Austris",
  "01-23": "Grieta, Strauta, Rebeka",
  "01-24": "Krišs, Ksenija, Eglons, Egle",
  "01-25": "Zigurds, Sigurds, Sigvards",
  "01-26": "Ansis, Agnis, Agneta",
  "01-27": "Ilze, Ildze, Izolde",
  "01-28": "Kārlis, Spodris",
  "01-29": "Aivars, Valērijs, Bille",
  "01-30": "Tīna, Valentīna, Pārsla",
  "01-31": "Tekla, Violeta",
  "02-01": "Brigita, Indra, Indars, Indris",
  "02-02": "Spīdola, Sonora",
  "02-03": "Aīda, Ida, Vida",
  "02-04": "Daila, Veronika, Dominiks",
  "02-05": "Agate, Selga, Silga, Sinilga",
  "02-06": "Dace, Dārta, Dora",
  "02-07": "Nelda, Rihards, Ričards, Rišards",
  "02-08": "Aldona, Česlavs",
  "02-09": "Simona, Apolonija",
  "02-10": "Paulīne, Paula, Jasmīna",
  "02-11": "Laima, Laimdota",
  "02-12": "Karlīna, Līna",
  "02-13": "Malda, Melita",
  "02-14": "Valentīns",
  "02-15": "Alvils, Olafs, Aloizs, Olavs",
  "02-16": "Jūlija, Džuljeta",
  "02-17": "Donats, Konstance",
  "02-18": "Kora, Kintija",
  "02-19": "Zane, Zuzanna",
  "02-20": "Vitauts, Smuidra, Smuidris",
  "02-21": "Eleonora, Ariadne",
  "02-22": "Ārija, Rigonda, Adrians, Adriāna, Adrija",
  "02-23": "Haralds, Almants",
  "02-24": "Diāna, Dina, Dins",
  "02-25": "Alma, Annemarija",
  "02-26": "Evelīna, Aurēlija, Mētra",
  "02-27": "Līvija, Līva, Andra",
  "02-28": "Skaidrīte, Justs, Skaidra",
  "03-01": "Ivars, Ilgvars",
  "03-02": "Lavīze, Luīze, Laila",
  "03-03": "Tālis, Tālavs, Marts",
  "03-04": "Alise, Auce, Enija",
  "03-05": "Austra, Aurora",
  "03-06": "Vents, Centis, Gotfrīds",
  "03-07": "Ella, Elmīra",
  "03-08": "Dagmāra, Marga, Margita",
  "03-09": "Ēvalds",
  "03-10": "Silvija, Laimrota, Liliāna",
  "03-11": "Konstantīns, Agita",
  "03-12": "Aija, Aiva, Aivis",
  "03-13": "Ernests, Balvis",
  "03-14": "Matīss, Ulrika, Rūta",
  "03-15": "Amilda, Amalda, Imalda",
  "03-16": "Guntis, Guntars, Guntris",
  "03-17": "Ģertrūde, Gerda",
  "03-18": "Ilona, Adelīna",
  "03-19": "Jāzeps, Juzefa",
  "03-20": "Made, Irbe",
  "03-21": "Una, Unigunde, Dzelme, Benedikts, Benedikta",
  "03-22": "Tamāra, Dziedra, Gabriels, Gabriela",
  "03-23": "Mirdza, Žanete, Žanna",
  "03-24": "Kazimirs, Izidors",
  "03-25": "Māra, Mārīte, Marita, Mare",
  "03-26": "Eiženija, Ženija",
  "03-27": "Gustavs, Gusts, Tālrīts",
  "03-28": "Gunta, Ginta, Gunda",
  "03-29": "Aldonis, Agija",
  "03-30": "Nanija, Ilgmārs",
  "03-31": "Gvido, Atvars",
  "04-01": "Dagnis, Dagne",
  "04-02": "Irmgarde",
  "04-03": "Daira, Dairis, Daiva",
  "04-04": "Valda, Herta, Ārvalda, Ārvalds, Ārvaldis",
  "04-05": "Vija, Vidaga, Aivija",
  "04-06": "Zinta, Vīlips, Filips, Dzinta",
  "04-07": "Zina, Zinaīda, Helmuts",
  "04-08": "Edgars, Danute, Dana, Dans",
  "04-09": "Valērija, Žubīte, Alla",
  "04-10": "Anita, Anitra, Zīle, Annika",
  "04-11": "Hermanis, Vilmārs",
  "04-12": "Jūlijs, Ainis",
  "04-13": "Egils, Egīls, Nauris",
  "04-14": "Strauja, Gudrīte",
  "04-15": "Aelita, Gastons",
  "04-16": "Mintauts, Alfs, Bernadeta",
  "04-17": "Rūdolfs, Viviāna, Rūdis",
  "04-18": "Laura, Jadviga",
  "04-19": "Vēsma, Fanija",
  "04-20": "Mirta, Ziedīte",
  "04-21": "Marģers, Anastasija",
  "04-22": "Armands, Armanda",
  "04-23": "Jurģis, Juris, Georgs",
  "04-24": "Visvaldis, Nameda, Ritvaldis",
  "04-25": "Līksma, Bārbala",
  "04-26": "Alīna, Sandris, Rūsiņš",
  "04-27": "Tāle, Raimonda, Raina, Klementīne",
  "04-28": "Gundega, Terēze",
  "04-29": "Vilnis, Raimonds, Laine",
  "04-30": "Lilija, Liāna",
  "05-01": "Ziedonis",
  "05-02": "Zigmunds, Sigmunds, Zigismunds",
  "05-03": "Gints, Uvis",
  "05-04": "Vizbulīte, Viola, Vijolīte",
  "05-05": "Ģirts, Ģederts",
  "05-06": "Gaidis, Didzis",
  "05-07": "Henriete, Henrijs, Jete, Enriko",
  "05-08": "Staņislavs, Staņislava, Stefānija",
  "05-09": "Klāvs, Einārs, Ervīns",
  "05-10": "Maija, Paija",
  "05-11": "Milda, Karmena, Manfreds",
  "05-12": "Valija, Ināra, Ina, Inārs",
  "05-13": "Irēna, Irīna, Ira, Iraīda",
  "05-14": "Krišjānis, Elfa, Aivita, Elvita",
  "05-15": "Sofija, Taiga, Airita, Arita",
  "05-16": "Edvīns, Edijs",
  "05-17": "Herberts, Dailis, Umberts",
  "05-18": "Inese, Inesis, Ēriks",
  "05-19": "Lita, Sibilla, Teika",
  "05-20": "Venta, Salvis, Selva",
  "05-21": "Ernestīne, Ingmārs, Akvelīna",
  "05-22": "Emīlija",
  "05-23": "Leontīne, Leokādija, Lonija, Ligija",
  "05-24": "Ilvija, Marlēna, Ziedone",
  "05-25": "Anšlavs, Junora",
  "05-26": "Edvards, Edvarts, Eduards, Varis",
  "05-27": "Dzidra, Gunita, Loreta, Dzidris",
  "05-28": "Vilis, Vilhelms",
  "05-29": "Maksis, Maksimilians, Raivis, Raivo",
  "05-30": "Vitolds, Lolita, Letīcija",
  "05-31": "Alīda, Jūsma",
  "06-01": "Biruta, Mairita, Bernedīne",
  "06-02": "Lība, Emma",
  "06-03": "Inta, Ineta, Intra",
  "06-04": "Elfrīda, Sintija, Sindija",
  "06-05": "Igors, Margots, Ingvars",
  "06-06": "Ingrīda, Ardis",
  "06-07": "Gaida, Arnis, Arno",
  "06-08": "Frīdis, Frīda, Mundra",
  "06-09": "Ligita, Gita",
  "06-10": "Malva, Anatols, Anatolijs",
  "06-11": "Ingus, Mairis, Vidvuds",
  "06-12": "Nora, Lenora, Ija",
  "06-13": "Zigfrīds, Ainārs, Uva",
  "06-14": "Tija, Saiva, Sentis, Santis, Saivis",
  "06-15": "Baņuta, Žermēna, Vilija, Vits",
  "06-16": "Justīne, Juta",
  "06-17": "Artūrs, Artis",
  "06-18": "Alberts, Madis",
  "06-19": "Viktors, Nils",
  "06-20": "Rasma, Rasa, Maira",
  "06-21": "Emīls, Egita, Monvīds",
  "06-22": "Ludmila, Laimdots, Laimiņš",
  "06-23": "Līga",
  "06-24": "Jānis",
  "06-25": "Milija, Maiga",
  "06-26": "Ausma, Inguna, Ingūna, Inguns, Ausmis",
  "06-27": "Malvīne, Malvis",
  "06-28": "Viesturs, Kitija, Viestards",
  "06-29": "Pēteris, Pāvils, Pauls, Paulis",
  "06-30": "Tālivaldis, Mareks",
  "07-01": "Imants, Rimants, Ingars, Intars",
  "07-02": "Lauma, Ilvars, Halina",
  "07-03": "Benita, Everita, Verita, Emerita",
  "07-04": "Ulvis, Uldis, Sandis, Sandijs",
  "07-05": "Andžs, Andžejs, Edīte, Esmeralda",
  "07-06": "Anrijs, Arkādijs",
  "07-07": "Alda, Maruta",
  "07-08": "Antra, Adele, Ada",
  "07-09": "Zaiga, Asne, Asna",
  "07-10": "Lija, Olīvija, Olivers, Odrija",
  "07-11": "Leonora, Svens",
  "07-12": "Indriķis, Ints, Namejs",
  "07-13": "Margrieta, Margarita",
  "07-14": "Oskars, Ritvars, Anvars",
  "07-15": "Egons, Egmonts, Egija, Henriks, Heinrihs",
  "07-16": "Hermīne, Estere, Liepa",
  "07-17": "Aleksis, Aleksejs, Alekss",
  "07-18": "Rozālija, Roze",
  "07-19": "Jautrīte, Kamila, Digna, Sāra",
  "07-20": "Ritma, Ramona",
  "07-21": "Meldra, Meldris, Melisa",
  "07-22": "Marija, Marika, Marina",
  "07-23": "Magda, Magone, Mērija, Magdalēna",
  "07-24": "Kristīne, Kristīna, Krista, Kristiāna, Kristiāns",
  "07-25": "Jēkabs, Žaklīna",
  "07-26": "Anna, Ance, Annija",
  "07-27": "Marta, Dita, Dite",
  "07-28": "Cecīlija, Cilda",
  "07-29": "Edmunds, Edžus, Vidmants",
  "07-30": "Valters, Renārs, Regnārs",
  "07-31": "Rūta, Ruta, Angelika, Sigita",
  "08-01": "Albīns, Albīna",
  "08-02": "Normunds, Stefans",
  "08-03": "Augusts",
  "08-04": "Romāns, Romualds, Romualda",
  "08-05": "Osvalds, Arvils",
  "08-06": "Askolds, Aisma",
  "08-07": "Alfrēds, Madars, Fredis",
  "08-08": "Mudīte, Vladislavs, Vladislava",
  "08-09": "Madara, Genoveva, Genovēfa",
  "08-10": "Brencis, Audris, Inuta",
  "08-11": "Olga, Zita, Liega, Zigita",
  "08-12": "Vizma, Klāra",
  "08-13": "Elvīra, Velga, Rēzija",
  "08-14": "Zelma, Zemgus, Virma",
  "08-15": "Zenta, Dzelde, Zelda",
  "08-16": "Astra, Astrīda",
  "08-17": "Vineta, Oļegs",
  "08-18": "Liene, Helēna, Elena, Ellena, Liena",
  "08-19": "Melānija, Imanta",
  "08-20": "Bernhards, Boriss, Rojs",
  "08-21": "Janīna, Linda",
  "08-22": "Rudīte, Everts",
  "08-23": "Vitālijs, Ralfs, Valgudis",
  "08-24": "Bērtulis, Boļeslavs",
  "08-25": "Ludvigs, Ludis, Ivonna, Patrīcija, Patriks",
  "08-26": "Natālija, Tālija, Broņislavs, Broņislava",
  "08-27": "Žanis, Jorens, Alens",
  "08-28": "Auguste, Guste",
  "08-29": "Armīns, Vismants, Aiga",
  "08-30": "Alvis, Jolanta, Samanta",
  "08-31": "Vilma, Aigars",
  "09-01": "Ilmārs, Iluta, Austrums",
  "09-02": "Elīza, Lizete, Zete",
  "09-03": "Berta, Bella",
  "09-04": "Dzintra, Dzintara, Dzintars",
  "09-05": "Klaudija, Persijs, Vaida",
  "09-06": "Maigonis, Magnuss, Mariuss",
  "09-07": "Regīna, Ermīns",
  "09-08": "Ilga",
  "09-09": "Bruno, Telma",
  "09-10": "Jausma, Albertīne",
  "09-11": "Signe, Signija",
  "09-12": "Erna, Evita, Eva",
  "09-13": "Iza, Izabella",
  "09-14": "Sanita, Santa, Sanda, Sanija, Sandija",
  "09-15": "Sandra, Gunvaldis, Gunvaris, Sondra",
  "09-16": "Asja, Asnate, Dāgs",
  "09-17": "Vera, Vaira, Vairis",
  "09-18": "Liesma, Elita, Alita",
  "09-19": "Verners, Muntis",
  "09-20": "Guntra, Ginters, Marianna",
  "09-21": "Modris, Matīss, Mariss",
  "09-22": "Māris, Mārica, Maigurs",
  "09-23": "Vanda, Veneranda, Venija",
  "09-24": "Agris, Agrita",
  "09-25": "Rodrigo, Rauls",
  "09-26": "Gundars, Kurts, Knuts",
  "09-27": "Ādolfs, Ilgonis",
  "09-28": "Sergejs, Svetlana, Lana",
  "09-29": "Miķelis, Mikus, Miks, Mihails",
  "09-30": "Elma, Menarda, Elna",
  "10-01": "Zanda, Lāsma, Zandis",
  "10-02": "Ilma, Skaidris",
  "10-03": "Elza, Ilizana",
  "10-04": "Modra, Francis, Dmitrijs",
  "10-05": "Amālija, Amēlija",
  "10-06": "Monika, Zilgma, Zilga",
  "10-07": "Daumants, Druvvaldis",
  "10-08": "Aina, Anete",
  "10-09": "Elga, Helga, Elgars",
  "10-10": "Arvīds, Arvis, Druvis",
  "10-11": "Monta, Tince, Silva",
  "10-12": "Valfrīds, Kira",
  "10-13": "Irma, Mirga",
  "10-14": "Vilhelmīne, Minna",
  "10-15": "Eda, Hedviga, Helvijs",
  "10-16": "Daiga, Dinija, Dinārs",
  "10-17": "Gaits, Karīna, Gaitis",
  "10-18": "Rolands, Rolanda, Ronalds, Erlends, Lūkass",
  "10-19": "Elīna, Drosma, Drosmis",
  "10-20": "Leonīds, Leonīda",
  "10-21": "Urzula, Severīns",
  "10-22": "Īrisa, Irīda, Airisa",
  "10-23": "Daina, Dainis, Dainida",
  "10-24": "Renāte, Modrīte, Mudrīte",
  "10-25": "Beāte, Beatrise",
  "10-26": "Amanda, Kaiva, Amanta",
  "10-27": "Lilita, Irita, Ita",
  "10-28": "Ņina, Ninona, Antoņina, Oksana",
  "10-29": "Laimonis, Elvijs, Elva, Elvis, Laimis",
  "10-30": "Nadīna, Ulla, Adīna",
  "10-31": "Valts, Rinalds, Rinalda",
  "11-01": "Ikars",
  "11-02": "Vivita, Dzīle, Viva",
  "11-03": "Ērika, Dagnija",
  "11-04": "Atis, Otomārs, Oto",
  "11-05": "Šarlote, Lote",
  "11-06": "Linards, Leons, Leo, Leonards, Leonarda",
  "11-07": "Helma, Lotārs",
  "11-08": "Aleksandra, Agnese",
  "11-09": "Teodors",
  "11-10": "Mārtiņš, Mārcis, Markuss, Marks",
  "11-11": "Ojārs, Rainers, Nellija",
  "11-12": "Kaija, Kornēlija",
  "11-13": "Eižens, Jevgeņijs, Jevgeņija",
  "11-14": "Fricis, Vikentijs, Vincents",
  "11-15": "Leopolds, Undīne, Unda",
  "11-16": "Banga, Glorija",
  "11-17": "Hugo, Uga, Uģis",
  "11-18": "Aleksandrs, Doloresa, Brīve",
  "11-19": "Elizabete, Liza, Līze, Betija",
  "11-20": "Anda, Andīna, Vigo",
  "11-21": "Zeltīte, Andis",
  "11-22": "Aldis, Alfons, Aldris",
  "11-23": "Zigrīda, Zigfrīda, Zigrīds",
  "11-24": "Velta, Velda",
  "11-25": "Katrīna, Kate, Kadrija, Trīne, Katrīne",
  "11-26": "Konrāds, Sebastians",
  "11-27": "Lauris, Norberts",
  "11-28": "Rita, Vita, Olita",
  "11-29": "Ignats, Virgīnija",
  "11-30": "Andrievs, Andrejs, Andris",
  "12-01": "Arnolds, Emanuels",
  "12-02": "Meta, Sniedze",
  "12-03": "Evija, Raita, Jogita",
  "12-04": "Baiba, Barbara, Barba",
  "12-05": "Sabīne, Sarma, Klaudijs",
  "12-06": "Nikolajs, Niklāvs, Niks, Nikola",
  "12-07": "Antonija, Anta, Dzirkstīte",
  "12-08": "Gunārs, Vladimirs, Gunis",
  "12-09": "Tabita, Sarmīte",
  "12-10": "Guna, Judīte",
  "12-11": "Voldemārs, Valdemārs, Valdis",
  "12-12": "Otīlija, Iveta",
  "12-13": "Lūcija, Veldze",
  "12-14": "Auseklis, Gaisma",
  "12-15": "Johanna, Hanna, Jana",
  "12-16": "Alvīne",
  "12-17": "Hilda, Teiksma",
  "12-18": "Kristaps, Kristofers, Krists, Klinta, Kristers",
  "12-19": "Lelde, Sarmis",
  "12-20": "Arta, Minjona",
  "12-21": "Toms, Tomass, Saulcerīte",
  "12-22": "Saulvedis",
  "12-23": "Viktorija, Balva",
  "12-24": "Ādams, Ieva",
  "12-25": "Stella, Larisa",
  "12-26": "Dainuvīte, Gija, Megija",
  "12-27": "Elmārs, Inita, Helmārs",
  "12-28": "Inga, Ivita, Irvita, Ingeborga",
  "12-29": "Solveiga, Ilgona",
  "12-30": "Dāvids, Dāvis, Dāniels, Daniela, Daniels",
  "12-31": "Silvestrs, Silvis, Kalvis"
};

/* ==========================================================================
   2. SĀKOTNĒJIE DATI (VĀKS + 12 SEZONĀLAS LATVIEŠU RECEPTES)
   ========================================================================== */
const DEFAULT_COVER = {
  "layout": "classic",
  "accentColor": "#9E3B2B",
  "bodyTextColor": "#1F2421",
  "topTag": "Ģimenes recepšu un atmiņu krājums",
  "yearBadge": "2027",
  "mainTitle": "Garšu Gadalaiki",
  "subtitle": "Mūsu iemīļotākās receptes un mirkļi katram mēnesim",
  "dedication": "Gatavots ar mīlestību mājās",
  "editionNote": "Latvijas vārda dienas un svētki · 2027",
  "photo": null,
  "zoom": 100,
  "posX": 0,
  "posY": 0
};

const DEFAULT_RECIPES = [
  {
    "kicker": "",
    "title": "Žāvētu ābolu krēms ar vaniļas mērci",
    "time": "50 min",
    "servings": "1 porcija",
    "ingredients": "Žāvēti āboli 0.030\nŪdens vārīšanai 0.080\nSaldais krējums 0.050\nCukurs 0.030\nVanilas cukurs 0.003\nCitronskābe 0.002\nŽelatīns 0.003\nPiens 0.080\nOlas dzeltenumi 0.020/1gb\nCukurs 0.025\nKukurūzas ciete 0.002\nPiparmētra lapiņa 0.003\nDzērvenes 0.005",
    "instructions": "1. Izvāra žāvētos ābolus: Noskalotus žāvētos ābolus pārlej ar ūdeni un uz lēnas uguns izvāra mīkstus. Nokāš (pēc vēlēšanās paturot nedaudz novārījuma), atdzesē un samaļ viendabīgā masā.\n2. Saputo krējumu un savieno: Saputo saldo krējumu ar cukuru un vaniļas cukuru. Uzmanīgi iecilā atdzesēto ābolu masu. Ja izmantojat želatīnu, uzbriediniet to, izkausējiet un iemaisiet masā, un krēmu atdzesē.\n3. Pagatavo vaniļas mērci: Sakuļ olu dzeltenumus ar cukuru, vaniļu un nedaudz piena. Atlikušo pienu uzkarsē, lēnām tievā strūkliņā pielej olu maisījumu un, nepārtraukti maisot uz lēnas uguns, karsē\n(nevārot!), līdz mērce viegli sabiezē. Pirms pasniegšanas atdzesē. Dekorē ar piparmētru lapiņām un dzērveņu ogām.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Koča ar ceptu asinsdesu",
    "time": "80 min",
    "servings": "1 porcija",
    "ingredients": "Grūbas 0.075\nSāls 0.005\nŽāvēta gaļa 0.060\nMalti melnie pipari 0.001\nSīpols 0.030\nEļļa 0.005\nBurkāni 0.030\nLauru lapas 0.001\nLiellopa buljona koncentrāts 0.004\nŪdens 0.250\nAsinsdesa 0.100\nPētersīļa lapiņa 0.003",
    "instructions": "1. Grūbas uzber uz sausas pannas un maisot apgrauzdē spilgti brūnas.\n2. Tad katliņā ieber vienu kārtu grūbu, uzliek smalki sagrieztu un ar sīpoliem, sarīvētiem burkāniem, apceptu speķi, atkal grūbas un speķi, nobeidzot ar grūbām.\n3. Visu pārlej ar karstu ūdeni vai buljonu, kuram jau sāls ir klāt, un cep bez maisīšanas maizes krāsnī vai cepeškrāsnī, pēc vajadzības lejot šķidrumu klāt.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Krāsnī cepts sams",
    "time": "1 st 10 min",
    "servings": "1 porcija",
    "ingredients": "Sams 1.000\nDilles 0.050\nTimiāns 0.015\nSāls 0.050\nMalti melnie pipari 0.010\nSviests 0.050\nEļļa airesols 0.020\nĶiploki 0.025\nLapu salātu mikslis 0.030\nTomāti 0.100\nCitroni 0.100\nGarneļu čipši 0.040\nBalzamiko baltā mērce 0.015",
    "instructions": "1. Uzkarsē cepeškrāsni līdz 170 grādiem. Pārgriez samam vēderu (galvu atstāj klāt!), izķidā, kārtīgi nomazgā, nosusini ar papīra dvieli un dāsni ierīvē ar sāli un pipariem.\n2. Izķidātajam samam liec vēderā sviestu, ķiplokus, zaļumus, timiānu. Novieto uz cepamplāts, apslaki ar eļļu un liec uz 35 minūtēm cepties.\n3. Pirms pasniegšanas sagriez gabalos, liec uz šķīvja un dod klāt daiviņu citrona, lai katrs ēdājs var pats uzspiest zivij sulu, cik vēlas.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Šmorklopšu zupa",
    "time": "2 st",
    "servings": "1 porcija",
    "ingredients": "Liellopa šķiņķis 0.100\nŽāvēta gaļa 0.030\nSīpoli 0.035\nĶiploki 0.010\nSāls pēc garšas\nMaltie pipari pēc garšas\nApaļie pipari pēc garšas\nLauru lapas pēc garšas\nEļļa 0.020\nKartupeļi 0.125\nBurkāni 0.050\nSkābs krējums 0.030\nSaldēti zaļie zirnīši 0.010\n\nPasniegšanai\nZaļumi 0.003\nSkābs krējums 0.020",
    "instructions": "1. Liellopu gaļu sagriež šķēlēs, kārtīgi izklopē plānu ar gaļas āmuriņu, vidū liek saceptus mazos kubiciņos vai salmiņos sagrieztus un saceptus sīpolus ar žāvētu gaļu, kam pievienoti maltie pipari un sāls.\n2. Satin rulītī un notin ar baltu diegu, lai cepot neatveras rulītis vaļā. Liek ietaukotā sakarsētā pannā un apcep no visām pusēm brūnu.\n3. Tad rulīti liek kaliņā ar karstu ūdeni, tā lai rulītis nosegts ar ūdeni, pievieno apaļos piparus, sāli, lauru lapas, ķiplokus un vāra līdz gatavībai, izņem no buljona un atdzesē, noņem diegu, sagriež ripiņās un pievieno zupai pirms pasniegšanas.\n4. Kartupeļus, burkānus nomizo un sagriež nelielos kubiņos, liek pagatavotajā novārījumā un vāra līdz gatavībai, 5 minūtes pirms gatavības pievieno zupai zaļos zirnīšus un sasmalcinātus ķiplokus. Pievieno, ja nepieciešams garšvielas.\n5. Smalki sagriež zaļumus.\n6. Zupu lej šķīvjos, pievieno šmorklopšu ripiņas, krējumu un pārkaisa ar smalki sagrieztiem zaļumiem.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Piena zupa ar biezpiena klimpām",
    "time": "50 min",
    "servings": "1 porcija",
    "ingredients": "Piens 0.200\nŪdens 0.200\nMiežu putraimi 0.010\nSkābs krējums 0.015\nSāls pēc garšas\n\nBiezpiena klimpām:\nBiezpiens 0.050\nOla 0.015\nMilti kviešu 0.010\nKartupeļu ciete 0.005\nSāls, cukurs pēc garšas",
    "instructions": "1. Miežu putraimus vāra ūdenī gandrīz mīkstus.\n2. Tad pievieno sāli, biezpiena klimpas un vāra 5-8 minūtes.\n3. Pēc tam pielej pienu un uzvāra.\n4. Biezpienu klimpām:\n5. Biezpienu ( vēlams sausu) izmaļ gaļas mašīnā, pievieno olas, sāli, nedaudz cukura, miltus, kartupeļu cieti un labi izmaisa, izveido nelielas klimpas.\n6. Ja vēlās, piena zupai ar biezpienu klimpām var pievienot skābu krējumu.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Grilēts Jāņu siers ar spinātu mērci.",
    "time": "1 st",
    "servings": "1 porcija",
    "ingredients": "Jāņu siers 1.500\nĶiploks 0.100\nSpināti 0.500\nSāls pēc garšas\nDilles 0.050\nLoki 0.100\nTimiāns pēc garšas\nEļļa 0.100\nBaltvīna etiķis vai baltvīns 0.300\nSalds krējums 0.750\n\nDekorēšanai:\nĶiršu tomātiņi 0.250\nPētersīļu lapas 0.030",
    "instructions": "1. Sagriez Jāņu sieru palielos kubiņos, izcep uz pannas vai apgrilē.\n2. Pannā ielej nedaudz eļļas, apcep sakapātus ķiplokus zeltainus.\n3. Liec pannā klāt spinātus un zaļumus, mazliet pasautē, līdz tie saplok un iegūst košu krāsu.\n4. Pielej baltvīna etiķi vai baltvīnu un pasautē, lai asums izgaro.\n5. Pievieno sāli, saldo krējumu un, tiklīdz uzputo pirmais burbulis pārlej mērci saceptajam sieram pāri.\n6. Pasniedz uzreiz, kamēr viss karsts! Nodekorē ar ķirštomātiņiem un pētersīļu lapām.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Auzu pārslu cepums ar ābolu un riekstu un pildījumu",
    "time": "45 min",
    "servings": "1 cepums",
    "ingredients": "Mīklai:\nOlas 1gb\nAuzu pārslas 0.075\nSviests istabas temperatūrā 0.100\nCukurs 0.075\nMilti 0.200\nKaltētas dzērvenes 0.025\nĶirbju sēklas 0.020\n\nPildījumam:\nĀboli 0.250\nCukurs ievārījuma 0.050\nLazdu rieksti 0.010\nKanēļa standziņa 0.001\nZvaigžņu anīss 0.001\nKrustnagliņas 0.0005",
    "instructions": "1.Bļodā liek sviestu, pievieno olas un samaisa. Iejauc pārējās sastāvdaļas un samīca mīklu. Uz 15 minūtēm ievieto ledusskapī , lai nobriest mīkla.\n2.Mīklu liek uz plāts, izveido divus apļus (5 cm diametrā) ievieto 200 grādu karstā cepeškrāsnī un cep 5 minūtes. Izņem no krāsns un atdzesē.\n3.Ābolus nomizo, sagriež mazos gabaliņos un ber katlā kurā drusku ir ūdens. Pārber cukuru, pievieno garšvielas, uzvāra un uz lēnas uguns turpina vārīt, līdz āboli kļūst caurspīdīgi un daļēji pat izjuk. Kanēļi un\nzvaigžņu anīsu izņem un iemaisa riekstus, atdzesē. Apakšā liek vienu izcepto apli uz tā liek porciju veidnē iepildītu biezeni un virsū klāj otru cepuma apli.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Gaileņu zupa ar cūkas mēli un lociņiem",
    "time": "2 st",
    "servings": "1 porcija",
    "ingredients": "Vistas buljons 0.250\nGailenes svaigas 0.130\nVārīta cūkas mēle 0.050\nSāls pēc garšas\n\nPasniegšanai\nLoki 0.005\nEļļa rapšu 0.025\nBurkānu ripiņas 0.050\nKartupeļi stienīšos 0.150\nŠalotes sīpols 0.025\nSāls pēc garšas\nPasniegšanai\nLoki 0.005",
    "instructions": "1. Katlā sakarsē eļļu, ieber smalki sagriaeztus sīpolus, burkānus un kartupeļus un viegli apcep. Pievieno notīrītas gailenes un cep tik ilgi, līdz sāk izdalīties sula. Pielej buljonu un vāra, līdz dārzeņi gatavi.\n2. 2 minūtes pirms vārīšanās beigām pievieno ļoti plānu sagrieztas šķēlītēs cūku mēles.\n3. Zupu lej šķīvjos un pārkaisa ar smalki sagrieztiem lociņiem.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Uz oglēm cepta siļķe avīzē, ar mizu vārīts kartupelis, biezpiens ar zaļumiem un krējumu.",
    "time": "1 st 20 min",
    "servings": "1 porcija",
    "ingredients": "Siļķe mazsālīta 1gb\nDilles 0.020\nLoki 0.020\nKartupeļi 0.200\nSviests 0.010\nDilles 0.003\nSāls pēc garšas\nBiezpiens 0.070\nSkābs krējums 0.030\nDilles ar lokiem 0.025",
    "instructions": "1. Siļķei izņem iekšas un izmazgā vēderu,ieliekdilles ar lokiem, satin vairākās kārtās samitrinātā avīzē un liek uz sakarsētām oglēm cepties uz 30 minūtēm, apgriežot. Pasniedz ar visu papīru. Ja siļķe par sālītu tad nomērcē ūdenī vai pienā.\n2. Kartupeļus nomazgā rūpīgi nomazgā un liek vārīties ar visu mizu līdz gatavībai, tad atdesē, pārgriež uz pusēm un iesmērē sviestu, smalki sagrieztus zaļumus un sāli, tad abas puses saliek kopā un ietin folijā un arī liek uz oglēm cept 20.min. Pasniegt var ar foliju, var arī noņemt foliju.\n3. Biezpienam pievieno skābu krējumu un smalki sagrieztus zaļumus, sāli var arī ķimenes, visu rūpīgi samaisa.\n4. Kārto uz šķīvja pagatavoto siļķi, kartupeli un biezpienu un pasniedz.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Guļbešnīki ar sēņu mērci un tomātu salātiem",
    "time": "2 st",
    "servings": "1 porcija",
    "ingredients": "Kartupeļi 0.225\nSīpoli 0.030\nBurkāni 0.040\nOlas 0,5 gb\nSāls 0.001\nMilti 0.005\nCiete 0.007\nMalti melnie pipari 0.001\nEļļa 0.090\nMaltā gaļa 0.100\nSīpoli 0.030\nSalds krējums 0.075\nTomāti 0.100\nSāls 0.001\nCukurs 0.003\nSīpoli 0.017\nEtiķis 0.005\nSēnes 0.100\nSīpoli 0.040\nEļļa 0.025\nSalds krējums 0.075\nSāls 0.002",
    "instructions": "Kartupeļus nomizo, izvāra un sastampā vai samaļ gaļas mašīnā. Masai pievieno sāli, piparus, olas un miltus, kartupeļu cieti. Samaisa un ar rokām veido gareniskas laiviņas, kurās pilda gaļas masu. To gatavo no smalki sagrieztiem sīpoliem, sarīvētiem burkāniem un maltās gaļas, ko vispirms apcep, tad atdzesē un samaļ gaļas mašīnā. Pildītās kartupeļu laiviņas no abām pusēm apcep eļļā. Pasniedz ar sēņu mērci un/vai krējumu, tomātu salātiem un/vai mazsālītiem gurķīšiem.\nMērces pagatavošana:\n1. Apcep sēnes taukvielās, līdz gandrīz gatavs (tādas, kas līdzīgas sautētām, bet nepiededzināt). Tad tās izņem no pannas.\n2. Pannā liek sagrieztus sīpolus un cep līdz zeltītai nokrāsai.\n3. Tad klāt pievieno sēnes un turpina cept, kamēr sāk nedaudz, nedaudz piedegt.\n4. Tikai tad pievieno sāli.\n5. Un to visu pārlej ar saldo krējumu, pagaida, kamēr krējums sāk vārīties. Pavāra vēl 30-60 sekundes, tajā laikā pārbauda, vai pietiekoši ir sālīts (jābūt drusku par sāļu).",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Omlešu un frikadeļu zupa",
    "time": "2 st",
    "servings": "1 porcija",
    "ingredients": "Ola 0.050\nEļļa 0.005\nSāls 0.0005\nMaltā gaļa 0.050\nManna 0.005\nKartupeļu ciete 0.003\nMalti melnie pipari 0.0005\nSāls 0.007\nSīpols 0.010\nĶiploki 0.005\nLauru lapas 0.001\nVistas buljona koncentrāts 0.007\nSviests 0.005\nPētersīļu lapas 0.003",
    "instructions": "1.Olu sakuļ ar sāli un lej uzsakarsētas ar eļļu pannas, plānā kārtiņā, cep no vienas pusēm gaiši dzeltenīgu, tāi arī augšējā puse nav vairs jēla, tad liek uz šķīvja kaudzē ar necepto pusi uz leju, atdzesē un sagriež smalkos salmiņos 2-2.5 cm garus.\n2.Maltai gaļai pievieno smalki sarīvētu notīrītu sīpolu un ķiploku, manna, kartupeļu cieti, sāli, maltus piparus un samīca, ja masa pasausa pievieno nedaudz ūdeni, veido nelielas frikadeles un liek vārošā ūdenī vārīties, kam pievienotas lauru lapas un sāls, kad frikadeles uzpeld virspusē tās ir ar putukaroti jāizņem no ūdens.\n3.Uzvāra ūdeni, pievieno pēc garšas buljona koncentrāta pulveri un sviestu, pievieno klāt omleti un frikadeles, smalki sagrieztas pētersīļu lapiņas un lej porciju šķīvjos un pasniedz.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  },
  {
    "kicker": "",
    "title": "Ziemsvētku dzērveņu morss",
    "time": "45 min",
    "servings": "Apmēram 1 l dzēriena",
    "ingredients": "150–200 g svaigu vai saldētu dzērveņu\n5–8 kadiķogas (viegli saspaidītas)\n1gb Kanēļa miziņa\n1 l ūdens\n80–120 g cukura vai medus (pēc garšas)",
    "instructions": "1. Sagatavo ogas: Dzērvenes noskalo un saspiež. Kadiķogas viegli saspaida ar nazi vai piestā, lai atbrīvotu aromātu.\n2. Novāra uzlējumu: Katliņā lej ūdeni, pievieno kadiķogas ,kanēļa miziņu un dzērvenes. Vāra uz lēnas uguns 5–10 minūtes.\n3. Pievieno saldinātāju: Dzērienu nokāš caur sietu vai marli. Karstajā šķidrumā izšķīdina cukuru (vai pievieno medu, kad dzēriens nedaudz atdzisis).\n4. Pievieno svaigo sulu: Kad novārījums atdzisis, iemaisa svaigi spiesto dzērveņu sulu, lai saglabātu vairāk C vitamīna.",
    "photo": null,
    "zoom": 100,
    "posX": 0,
    "posY": 0
  }
];

/* ==========================================================================
   3. STĀVOKLIS UN DROŠA LOKĀLĀ SAGLABĀŠANA (INDEXEDDB + MEMORY FALLBACK)
   ========================================================================== */
const DB_NAME = "LatvianRecipeCalendar2027_DB";
const DB_STORE = "calendarState";
const DB_KEY = "mainData_v2";

let activePageIndex = 0; // 0 = Vāks, 1..12 = Janvāris..Decembris
let state = createInitialState();

function createInitialState() {
  return {
    cover: JSON.parse(JSON.stringify(DEFAULT_COVER)),
    months: DEFAULT_RECIPES.map((rec, idx) => ({
      monthIndex: idx,
      kicker: rec.kicker,
      title: rec.title,
      time: rec.time,
      servings: rec.servings,
      ingredients: rec.ingredients,
      instructions: rec.instructions,
      photo: rec.photo || null,
      zoom: Number.isFinite(Number(rec.zoom)) ? Number(rec.zoom) : 100,
      posX: Number.isFinite(Number(rec.posX)) ? Number(rec.posX) : 0,
      posY: Number.isFinite(Number(rec.posY)) ? Number(rec.posY) : 0
    }))
  };
}

function normalizeLoadedState(raw) {
  const base = createInitialState();
  if (!raw || typeof raw !== "object") return base;
  const cover = Object.assign({}, base.cover, raw.cover || {});
  cover.accentColor = cover.accentColor || DEFAULT_COVER.accentColor;
  cover.bodyTextColor = cover.bodyTextColor || DEFAULT_COVER.bodyTextColor;
  cover.yearBadge = DEFAULT_COVER.yearBadge;

  const months = Array.isArray(raw.months) && raw.months.length === 12
    ? raw.months.map((m, idx) => Object.assign({}, base.months[idx], m, { monthIndex: idx }))
    : base.months;

  return { cover, months };
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error("IndexedDB nav pieejams"));
      return;
    }
    try {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE);
        }
      };
      request.onsuccess = (e) => resolve(e.target.result);
      request.onerror = (e) => reject(e.target.error);
    } catch (err) {
      reject(err);
    }
  });
}

async function loadStateFromStorage() {
  try {
    const db = await openDatabase();
    return await new Promise((resolve) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const store = tx.objectStore(DB_STORE);
      const req = store.get(DB_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (e) {
    return null;
  }
}

let saveTimer = null;
function scheduleSave() {
  const badge = document.getElementById("saveStatus");
  badge.textContent = "● Saglabā...";
  badge.style.color = "#C8963E";
  badge.style.background = "#F9F2E2";

  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      const db = await openDatabase();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readwrite");
        const store = tx.objectStore(DB_STORE);
        const req = store.put(state, DB_KEY);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
      badge.textContent = "● Saglabāts pārlūkā";
      badge.style.color = "#4A6B5D";
      badge.style.background = "#E9EFEA";
    } catch (err) {
      badge.textContent = "● Aktīvs sesijā";
      badge.style.color = "#9E3B2B";
      badge.style.background = "#F6EAE6";
    }
  }, 250);
}

function showToast(msg, duration = 4500) {
  const el = document.getElementById("toastBanner");
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(el._timer);
  el._timer = setTimeout(() => {
    el.style.display = "none";
  }, duration);
}

/* ==========================================================================
   3B. JSON EKSPORTS UN IMPORTS
   ========================================================================== */
function exportStateToJson() {
  try {
    const payload = normalizeLoadedState(state);
    const jsonString = JSON.stringify(payload, null, 2);
    const blob = new Blob([jsonString], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "2027-recepsu-kalendars.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Kalendāra dati eksportēti kā JSON fails (2027-recepsu-kalendars.json).", 3500);
  } catch (err) {
    showToast("Neizdevās eksportēt JSON failu.");
  }
}

function importStateFromJsonFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      const parsed = JSON.parse(event.target.result);
      if (!parsed || typeof parsed !== "object" || !parsed.cover || !Array.isArray(parsed.months) || parsed.months.length !== 12) {
        showToast("Nederīgs JSON formāts. Gaidīts kalendāra objekts ar vāku un 12 mēnešiem.");
        return;
      }
      state = normalizeLoadedState(parsed);
      renderNavigation();
      syncEditorInputs();
      renderActiveSheet();
      scheduleSave();
      showToast("JSON dati veiksmīgi importēti!", 3500);
    } catch (err) {
      showToast("Neizdevās nolasīt JSON failu. Pārbaudi, vai fails nav bojāts.");
    }
  };
  reader.onerror = () => {
    showToast("Kļūda, lasot JSON failu.");
  };
  reader.readAsText(file, "utf-8");
}

/* ==========================================================================
   4. KALENDĀRA REŽĢA ĢENERĒŠANA 2027. GADAM
   ========================================================================== */
function pad2(n) {
  return n < 10 ? "0" + n : "" + n;
}

function getMonthGridInfo(monthIdx) {
  const year = 2027;
  const firstDay = new Date(year, monthIdx, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
  const rowCount = Math.ceil((startOffset + daysInMonth) / 7);
  const totalCells = rowCount * 7;

  let cellsHTML = "";
  for (let i = 0; i < totalCells; i++) {
    const dayNum = i - startOffset + 1;
    const colIndex = i % 7;
    const isWeekend = colIndex === 5 || colIndex === 6;

    if (dayNum < 1 || dayNum > daysInMonth) {
      cellsHTML += `<div class="day-cell empty"></div>`;
      continue;
    }

    const mm = pad2(monthIdx + 1);
    const dd = pad2(dayNum);
    const dateKey = `${year}-${mm}-${dd}`;
    const mmddKey = `${mm}-${dd}`;

    const holidayName = HOLIDAYS_2027[dateKey] || "";
    const nameDays = NAMEDAYS_LV[mmddKey] || "";

    const classes = ["day-cell"];
    if (isWeekend) classes.push("weekend");
    if (holidayName) classes.push("holiday");

    cellsHTML += `
      <div class="${classes.join(" ")}">
        <div class="day-top-line">
          <span class="day-num">${dayNum}</span>
          ${holidayName ? `<span class="holiday-tag">${escapeHTML(holidayName)}</span>` : ""}
        </div>
        <div class="namedays-text">${escapeHTML(nameDays)}</div>
      </div>
    `;
  }
  return { cellsHTML, rowCount };
}

function escapeHTML(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==========================================================================
   5. A4 LAPU HTML RENDERĒŠANA UN DINAMISKAIS MĒNEŠA RECEPŠU IZKĀRTOJUMS
   ========================================================================== */
function estimateRecipeLineCount(monthObj) {
  const charsPerLine = 44;
  let lines = 0;

  const ingLines = (monthObj.ingredients || "").split("\n").map((l) => l.trim()).filter(Boolean);
  for (const line of ingLines) {
    lines += Math.max(1, Math.ceil(line.length / charsPerLine));
  }

  const stepLines = (monthObj.instructions || "").split("\n").map((l) => l.trim()).filter(Boolean);
  for (const line of stepLines) {
    lines += Math.max(1, Math.ceil(line.length / charsPerLine));
  }

  return lines;
}

function applyDynamicMonthLayouts(container) {
  const sheets = container.querySelectorAll(".month-sheet-inner");
  sheets.forEach((inner) => {
    const monthIdx = Number(inner.dataset.monthIndex);
    const m = Number.isInteger(monthIdx) && state.months[monthIdx] ? state.months[monthIdx] : null;
    const estimatedLines = m ? estimateRecipeLineCount(m) : 0;

    inner.classList.remove("dynamic-recipe-expanded");
    inner.style.removeProperty("--top-band-h");
    inner.style.removeProperty("--media-box-h");
    inner.style.removeProperty("--cal-band-h");
    inner.style.removeProperty("--days-grid-h");

    const recipeCol = inner.querySelector(".recipe-column");
    const stepsBlock = inner.querySelector(".recipe-steps-block");
    const stepsText = inner.querySelector(".recipe-steps-text");
    const ingredientsList = inner.querySelector(".recipe-ingredients-list");

    const hasOverflow =
      (recipeCol && recipeCol.scrollHeight > recipeCol.clientHeight + 1) ||
      (stepsBlock && stepsBlock.scrollHeight > stepsBlock.clientHeight + 1) ||
      (stepsText && stepsText.scrollHeight > stepsText.clientHeight + 1) ||
      (ingredientsList && ingredientsList.scrollHeight > ingredientsList.clientHeight + 1);

    if (estimatedLines < 24 && !hasOverflow) {
      return;
    }

    const extraLines = Math.max(0, estimatedLines - 23);
    const topBandMm = Math.min(168, Math.max(134, 128 + extraLines * 1.35 + (hasOverflow ? 8 : 0)));
    const mediaBoxMm = Math.max(114, topBandMm - 6);
    const calBandMm = Math.max(110, 278 - topBandMm);
    const daysGridMm = Math.max(84, calBandMm - 30);

    inner.classList.add("dynamic-recipe-expanded");
    inner.style.setProperty("--top-band-h", `${topBandMm.toFixed(1)}mm`);
    inner.style.setProperty("--media-box-h", `${mediaBoxMm.toFixed(1)}mm`);
    inner.style.setProperty("--cal-band-h", `${calBandMm.toFixed(1)}mm`);
    inner.style.setProperty("--days-grid-h", `${daysGridMm.toFixed(1)}mm`);

    const stillOverflowing =
      (recipeCol && recipeCol.scrollHeight > recipeCol.clientHeight + 1) ||
      (stepsBlock && stepsBlock.scrollHeight > stepsBlock.clientHeight + 1) ||
      (stepsText && stepsText.scrollHeight > stepsText.clientHeight + 1);

    if (stillOverflowing) {
      const boostedTopMm = Math.min(174, topBandMm + 6);
      const boostedMediaMm = Math.max(114, boostedTopMm - 6);
      const boostedCalMm = Math.max(104, 278 - boostedTopMm);
      const boostedGridMm = Math.max(78, boostedCalMm - 30);

      inner.style.setProperty("--top-band-h", `${boostedTopMm.toFixed(1)}mm`);
      inner.style.setProperty("--media-box-h", `${boostedMediaMm.toFixed(1)}mm`);
      inner.style.setProperty("--cal-band-h", `${boostedCalMm.toFixed(1)}mm`);
      inner.style.setProperty("--days-grid-h", `${boostedGridMm.toFixed(1)}mm`);
    }
  });
}

function getPhotoTransformStyle(item) {
  const rawZoom = Number(item.zoom);
  const clampedZoom = Number.isFinite(rawZoom) ? Math.max(10, Math.min(260, rawZoom)) : 100;
  const scale = clampedZoom / 100;
  const x = item.posX || 0;
  const y = item.posY || 0;
  return `transform: translate(calc(-50% + ${x}%), calc(-50% + ${y}%)) scale(${scale});`;
}

function getSheetThemeStyle() {
  const accent = state.cover.accentColor || DEFAULT_COVER.accentColor;
  const bodyColor = state.cover.bodyTextColor || DEFAULT_COVER.bodyTextColor;
  return `--cal-accent: ${accent}; --cal-body: ${bodyColor};`;
}

function applyThemeColorsToSheets() {
  const themeStyle = getSheetThemeStyle();
  document.querySelectorAll(".a4-sheet").forEach((sheet) => {
    sheet.setAttribute("style", themeStyle);
  });
}

function renderCoverSheetHTML(isInteractive = true) {
  const c = state.cover;
  const layoutClass = c.layout === "hero" ? "cover-layout-hero" : "";
  const hasPhotoClass = c.photo ? "has-photo" : "";
  const photoHTML = c.photo
    ? `<img src="${c.photo}" alt="Kalendāra vāka foto" class="draggable-photo" style="${getPhotoTransformStyle(c)}" />`
    : `<div class="photo-empty-placeholder">
         <span>Vāka fotogrāfija</span>
         <small>Pieskaries vai uzklikšķini šeit, lai izvēlētos no galerijas</small>
       </div>`;

  return `
    <article class="a4-sheet" style="${getSheetThemeStyle()}">
      <div class="cover-page ${layoutClass}">
        <div class="cover-border-inner">
          <div class="cover-top-meta">
            <span>${escapeHTML(c.topTag)}</span>
          </div>

          <div class="cover-title-block">
            <div class="cover-year-badge">2027</div>
            <h2 class="cover-main-title">${escapeHTML(c.mainTitle)}</h2>
            <p class="cover-subtitle">${escapeHTML(c.subtitle)}</p>
          </div>

          <div class="cover-photo-frame ${hasPhotoClass}" ${isInteractive ? 'data-photo-stage="true" role="button" tabindex="0" aria-label="Pievienot vāka fotogrāfiju no galerijas"' : ""}>
            ${photoHTML}
          </div>

          <div class="cover-footer-block">
            <p class="cover-dedication">${escapeHTML(c.dedication)}</p>
            <p class="cover-edition-note">${escapeHTML(c.editionNote)}</p>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderMonthSheetHTML(monthIdx, isInteractive = true) {
  const m = state.months[monthIdx];
  const monthName = MONTHS_LV[monthIdx];
  const gridInfo = getMonthGridInfo(monthIdx);
  const hasPhotoClass = m.photo ? "has-photo" : "";

  const photoHTML = m.photo
    ? `<img src="${m.photo}" alt="${escapeHTML(m.title)}" class="draggable-photo" style="${getPhotoTransformStyle(m)}" />`
    : `<div class="photo-empty-placeholder">
         <span>${monthName} · Ēdiena foto</span>
         <small>Pieskaries vai uzklikšķini šeit, lai izvēlētos no galerijas</small>
       </div>`;

  const ingredientsLines = (m.ingredients || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<li>${escapeHTML(line)}</li>`)
    .join("");

  const weekdaysHTML = WEEKDAYS_LV.map(
    (d, idx) => `<div class="weekday-cell ${idx >= 5 ? "weekend" : ""}">${d}</div>`
  ).join("");

  return `
    <article class="a4-sheet" style="${getSheetThemeStyle()}">
      <div class="month-sheet-inner" data-month-index="${monthIdx}">
        <!-- AUGŠĒJĀ DAĻA: FOTO + RECEPTE -->
        <div class="top-editorial-band">
          <div class="photo-stage-box ${hasPhotoClass}" ${isInteractive ? `data-photo-stage="true" role="button" tabindex="0" aria-label="Pievienot ${monthName} ēdiena fotogrāfiju no galerijas"` : ""}>
            ${photoHTML}
          </div>

          <div class="recipe-column">
            <div>
              <div class="recipe-kicker">${escapeHTML(m.kicker || "Mēneša recepte")}</div>
              <h2 class="recipe-heading">${escapeHTML(m.title)}</h2>
              <div class="recipe-meta-bar">
                <span>⏱ ${escapeHTML(m.time || "—")}</span>
                <span>🍽 ${escapeHTML(m.servings || "—")}</span>
              </div>
              <div class="recipe-section-label">Sastāvdaļas</div>
              <ul class="recipe-ingredients-list">${ingredientsLines}</ul>
            </div>

            <div class="recipe-steps-block">
              <div class="recipe-section-label">Pagatavošana</div>
              <div class="recipe-steps-text">${escapeHTML(m.instructions)}</div>
            </div>
          </div>
        </div>

        <!-- APAKŠĒJĀ DAĻA: KALENDĀRS -->
        <div class="calendar-band">
          <div class="calendar-header-row">
            <div class="month-title-display">${monthName}</div>
            <div class="year-subtitle-display">2027</div>
          </div>

          <div class="weekdays-row">${weekdaysHTML}</div>
          <div class="days-grid rows-${gridInfo.rowCount}">${gridInfo.cellsHTML}</div>

          <div class="calendar-footer-legend">
            <span><i class="legend-dot"></i>Valsts svētku un atceres dienas</span>
            <span>${monthIdx + 2}. lapa no 13</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

/* ==========================================================================
   6. SASKARNES ATJAUNINĀŠANA UN NOTIKUMI
   ========================================================================== */
function getActiveTargetObject() {
  return activePageIndex === 0 ? state.cover : state.months[activePageIndex - 1];
}

function renderNavigation() {
  const nav = document.getElementById("monthNav");
  let html = `
    <button type="button" class="nav-pill ${activePageIndex === 0 ? "active" : ""}" data-page="0">
      ${state.cover.photo ? '<span class="dot"></span>' : ""}
      1. Vāks
    </button>
  `;

  MONTHS_LV.forEach((name, idx) => {
    const pageNum = idx + 1;
    const hasPhoto = Boolean(state.months[idx].photo);
    html += `
      <button type="button" class="nav-pill ${activePageIndex === pageNum ? "active" : ""}" data-page="${pageNum}">
        ${hasPhoto ? '<span class="dot"></span>' : ""}
        ${name}
      </button>
    `;
  });

  nav.innerHTML = html;
  nav.querySelectorAll(".nav-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activePageIndex = Number(btn.dataset.page);
      syncEditorInputs();
      renderActiveSheet();
      renderNavigation();
    });
  });
}

function syncColorInputs() {
  const accent = state.cover.accentColor || DEFAULT_COVER.accentColor;
  const bodyColor = state.cover.bodyTextColor || DEFAULT_COVER.bodyTextColor;

  document.getElementById("accentColorInput").value = accent;
  document.getElementById("accentColorHex").textContent = accent.toUpperCase();

  document.getElementById("bodyTextColorInput").value = bodyColor;
  document.getElementById("bodyTextColorHex").textContent = bodyColor.toUpperCase();
}

function syncEditorInputs() {
  const target = getActiveTargetObject();
  const zoomVal = Number.isFinite(Number(target.zoom))
    ? Math.max(10, Math.min(260, Number(target.zoom)))
    : 100;

  document.getElementById("photoPanelTitle").textContent =
    activePageIndex === 0 ? "1. Vāka fotogrāfija" : `1. ${MONTHS_LV[activePageIndex - 1]} — fotogrāfija`;

  document.getElementById("zoomRange").value = zoomVal;
  document.getElementById("zoomVal").textContent = `${zoomVal}%`;
  document.getElementById("posXRange").value = target.posX || 0;
  document.getElementById("posXVal").textContent = `${target.posX || 0}%`;
  document.getElementById("posYRange").value = target.posY || 0;
  document.getElementById("posYVal").textContent = `${target.posY || 0}%`;

  const coverPanel = document.getElementById("coverEditorPanel");
  const recipePanel = document.getElementById("recipeEditorPanel");

  if (activePageIndex === 0) {
    coverPanel.style.display = "block";
    recipePanel.style.display = "none";

    state.cover.yearBadge = "2027";
    document.getElementById("coverLayoutSelect").value = state.cover.layout || "classic";
    syncColorInputs();
    document.getElementById("coverTopTag").value = state.cover.topTag || "";
    document.getElementById("coverYearBadge").value = "2027";
    document.getElementById("coverMainTitle").value = state.cover.mainTitle || "";
    document.getElementById("coverSubtitle").value = state.cover.subtitle || "";
    document.getElementById("coverDedication").value = state.cover.dedication || "";
    document.getElementById("coverEditionNote").value = state.cover.editionNote || "";
  } else {
    coverPanel.style.display = "none";
    recipePanel.style.display = "block";

    const m = state.months[activePageIndex - 1];
    document.getElementById("recipeKicker").value = m.kicker || "";
    document.getElementById("recipeTitle").value = m.title || "";
    document.getElementById("recipeTime").value = m.time || "";
    document.getElementById("recipeServings").value = m.servings || "";
    document.getElementById("recipeIngredients").value = m.ingredients || "";
    document.getElementById("recipeInstructions").value = m.instructions || "";
  }
}

let cleanupActiveStageListeners = null;

function renderActiveSheet() {
  if (typeof cleanupActiveStageListeners === "function") {
    cleanupActiveStageListeners();
    cleanupActiveStageListeners = null;
  }

  const mount = document.getElementById("activeSheetMount");
  if (activePageIndex === 0) {
    mount.innerHTML = renderCoverSheetHTML(true);
  } else {
    mount.innerHTML = renderMonthSheetHTML(activePageIndex - 1, true);
  }
  applyDynamicMonthLayouts(mount);
  cleanupActiveStageListeners = attachPhotoStageInteractions(mount);
}

/* ==========================================================================
   7. ATTĒLU IELĀDE UN PIESKĀRIENA / PELES / DIVU PIRKSTU ŽESTI
   ========================================================================== */
function openPhotoGalleryPicker() {
  const input = document.getElementById("photoFileInput");
  if (input) {
    input.click();
  }
}

function isSupportedImageFile(file) {
  if (!file) return false;
  if (file.type && file.type.startsWith("image/")) return true;
  return /\.(jpe?g|png|webp|gif|heic|heif|avif|bmp)$/i.test(file.name || "");
}

function processImageFile(file) {
  if (!file) return;
  if (!isSupportedImageFile(file)) {
    showToast("Lūdzu, izvēlies attēla failu (JPG, PNG, WEBP vai HEIC).");
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const dataUrl = event.target.result;
    if (typeof dataUrl !== "string") {
      showToast("Neizdevās nolasīt attēlu. Pamēģini citu failu.");
      return;
    }

    const target = getActiveTargetObject();
    target.photo = dataUrl;
    target.zoom = 100;
    target.posX = 0;
    target.posY = 0;

    syncEditorInputs();
    renderActiveSheet();
    renderNavigation();
    scheduleSave();
    showToast("Attēls pievienots! 1 pirksts: bīdīt · 2 pirksti: tālummaiņa vai ritināšana.", 3500);
  };
  reader.onerror = () => {
    showToast("Neizdevās nolasīt attēlu. Pamēģini citu failu.");
  };
  reader.readAsDataURL(file);
}

function getTouchDistance(t1, t2) {
  return Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
}

function getTouchMidpointY(t1, t2) {
  return (t1.clientY + t2.clientY) / 2;
}

function attachPhotoStageInteractions(container) {
  const stage = container.querySelector('[data-photo-stage="true"]');
  if (!stage) return () => {};

  let isMouseDragging = false;
  let isSingleTouchPanning = false;
  let isTwoFingerMode = false;
  let movedBeyondThreshold = false;
  let suppressNextClickAfterDrag = false;
  let justTriggeredFromTouch = false;
  let touchTapGuardTimer = null;
  let dragClickGuardTimer = null;

  let startClientX = 0;
  let startClientY = 0;
  let startPosX = 0;
  let startPosY = 0;

  let initialPinchDist = null;
  let initialPinchZoom = 100;
  let lastTwoFingerMidY = null;

  const dragThresholdPx = 6;

  function syncPhotoDomAndSliders(target, updateZoomSlider = false) {
    const imgEl = stage.querySelector(".draggable-photo");
    if (imgEl) {
      imgEl.style.cssText = getPhotoTransformStyle(target);
    }

    if (updateZoomSlider) {
      const zoomEl = document.getElementById("zoomRange");
      const zoomValEl = document.getElementById("zoomVal");
      if (zoomEl) zoomEl.value = target.zoom;
      if (zoomValEl) zoomValEl.textContent = `${target.zoom}%`;
    }

    const posXEl = document.getElementById("posXRange");
    const posXValEl = document.getElementById("posXVal");
    const posYEl = document.getElementById("posYRange");
    const posYValEl = document.getElementById("posYVal");

    if (posXEl) posXEl.value = target.posX || 0;
    if (posXValEl) posXValEl.textContent = `${target.posX || 0}%`;
    if (posYEl) posYEl.value = target.posY || 0;
    if (posYValEl) posYValEl.textContent = `${target.posY || 0}%`;
  }

  function markTouchPickerTriggered() {
    justTriggeredFromTouch = true;
    clearTimeout(touchTapGuardTimer);
    touchTapGuardTimer = setTimeout(() => {
      justTriggeredFromTouch = false;
    }, 450);
  }

  function armDragClickSuppression() {
    suppressNextClickAfterDrag = true;
    clearTimeout(dragClickGuardTimer);
    dragClickGuardTimer = setTimeout(() => {
      suppressNextClickAfterDrag = false;
    }, 400);
  }

  function clearDragClickSuppression() {
    suppressNextClickAfterDrag = false;
    clearTimeout(dragClickGuardTimer);
  }

  function beginSingleFinger(clientX, clientY, fromTouch) {
    const target = getActiveTargetObject();
    startClientX = clientX;
    startClientY = clientY;
    startPosX = target.posX || 0;
    startPosY = target.posY || 0;
    movedBeyondThreshold = false;

    if (fromTouch) {
      isSingleTouchPanning = Boolean(target.photo);
    } else {
      isMouseDragging = Boolean(target.photo);
    }
  }

  function initTwoFingerGesture(touches) {
    const target = getActiveTargetObject();
    isTwoFingerMode = true;
    isSingleTouchPanning = false;
    movedBeyondThreshold = true;

    if (touches.length >= 2) {
      initialPinchDist = getTouchDistance(touches[0], touches[1]);
      const baseZoom = Number(target.zoom);
      initialPinchZoom = Number.isFinite(baseZoom)
        ? Math.max(10, Math.min(260, baseZoom))
        : 100;
      lastTwoFingerMidY = getTouchMidpointY(touches[0], touches[1]);
    }
  }

  function handleMouseDown(e) {
    if (e.button !== 0 || justTriggeredFromTouch) return;
    clearDragClickSuppression();
    beginSingleFinger(e.clientX, e.clientY, false);
  }

  function handleWindowMouseMove(e) {
    if (!isMouseDragging) return;
    const dx = e.clientX - startClientX;
    const dy = e.clientY - startClientY;
    if (!movedBeyondThreshold && Math.hypot(dx, dy) > dragThresholdPx) {
      movedBeyondThreshold = true;
    }
    if (!movedBeyondThreshold) return;

    const target = getActiveTargetObject();
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    target.posX = Math.max(-100, Math.min(100, Math.round(startPosX + (dx / rect.width) * 100)));
    target.posY = Math.max(-100, Math.min(100, Math.round(startPosY + (dy / rect.height) * 100)));
    syncPhotoDomAndSliders(target, false);
  }

  function handleWindowMouseUp() {
    if (!isMouseDragging) return;
    const wasDrag = movedBeyondThreshold;
    isMouseDragging = false;
    movedBeyondThreshold = false;
    if (wasDrag) {
      armDragClickSuppression();
      scheduleSave();
    }
  }

  function handleTouchStart(e) {
    if (!e.touches || e.touches.length === 0) return;

    if (e.touches.length >= 2) {
      e.preventDefault();
      initTwoFingerGesture(e.touches);
      return;
    }

    isTwoFingerMode = false;
    initialPinchDist = null;
    lastTwoFingerMidY = null;
    const t = e.touches[0];
    beginSingleFinger(t.clientX, t.clientY, true);
  }

  function handleTouchMove(e) {
    if (!e.touches || e.touches.length === 0) return;

    if (e.touches.length >= 2) {
      if (!isTwoFingerMode) {
        initTwoFingerGesture(e.touches);
      }
      e.preventDefault();

      const target = getActiveTargetObject();
      const t0 = e.touches[0];
      const t1 = e.touches[1];

      // 1. Divu pirkstu žetons attālināšanai / tuvināšanai (pinch zoom)
      if (target.photo && initialPinchDist && initialPinchDist > 4) {
        const currentDist = getTouchDistance(t0, t1);
        const ratio = currentDist / initialPinchDist;
        const nextZoom = Math.max(10, Math.min(260, Math.round(initialPinchZoom * ratio)));
        if (nextZoom !== target.zoom) {
          target.zoom = nextZoom;
          syncPhotoDomAndSliders(target, true);
        }
      }

      // 2. Divu pirkstu vilkšana augšup/lejup — ritina lapu, nepārvietojot pašu attēlu
      const currentMidY = getTouchMidpointY(t0, t1);
      if (typeof lastTwoFingerMidY === "number") {
        const deltaMidY = currentMidY - lastTwoFingerMidY;
        if (Math.abs(deltaMidY) > 0.5) {
          window.scrollBy(0, -deltaMidY);
        }
      }
      lastTwoFingerMidY = currentMidY;
      return;
    }

    // Viens pirksts: bīda attēlu rāmī
    if (!isSingleTouchPanning) return;
    const t = e.touches[0];
    const dx = t.clientX - startClientX;
    const dy = t.clientY - startClientY;

    if (!movedBeyondThreshold && Math.hypot(dx, dy) > dragThresholdPx) {
      movedBeyondThreshold = true;
    }
    if (!movedBeyondThreshold) return;

    e.preventDefault();
    const target = getActiveTargetObject();
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    target.posX = Math.max(-100, Math.min(100, Math.round(startPosX + (dx / rect.width) * 100)));
    target.posY = Math.max(-100, Math.min(100, Math.round(startPosY + (dy / rect.height) * 100)));
    syncPhotoDomAndSliders(target, false);
  }

  function handleTouchEnd(e) {
    const remainingTouches = e.touches ? e.touches.length : 0;

    if (remainingTouches >= 2) {
      initTwoFingerGesture(e.touches);
      return;
    }

    if (isTwoFingerMode && remainingTouches === 1) {
      // Pāriet no divu pirkstu žesta uz vienu pirkstu, neizsaucot galerijas atvēršanu
      isTwoFingerMode = false;
      initialPinchDist = null;
      lastTwoFingerMidY = null;
      const remaining = e.touches[0];
      const target = getActiveTargetObject();
      startClientX = remaining.clientX;
      startClientY = remaining.clientY;
      startPosX = target.posX || 0;
      startPosY = target.posY || 0;
      movedBeyondThreshold = true;
      isSingleTouchPanning = Boolean(target.photo);
      scheduleSave();
      return;
    }

    const wasTwoFinger = isTwoFingerMode;
    const wasMoved = movedBeyondThreshold;

    isSingleTouchPanning = false;
    isTwoFingerMode = false;
    movedBeyondThreshold = false;
    initialPinchDist = null;
    lastTwoFingerMidY = null;

    if (wasTwoFinger || wasMoved) {
      scheduleSave();
      return;
    }

    // Ātrs pieskāriens ar vienu pirkstu atver galeriju / faila izvēlni (Android & iOS)
    markTouchPickerTriggered();
    openPhotoGalleryPicker();
  }

  function handleTouchCancel() {
    isSingleTouchPanning = false;
    isTwoFingerMode = false;
    movedBeyondThreshold = false;
    initialPinchDist = null;
    lastTwoFingerMidY = null;
    scheduleSave();
  }

  function handleClick(e) {
    if (suppressNextClickAfterDrag) {
      clearDragClickSuppression();
      return;
    }
    if (justTriggeredFromTouch) {
      return;
    }
    if (e.detail === 0) {
      openPhotoGalleryPicker();
      return;
    }
    const target = getActiveTargetObject();
    if (!target.photo || !movedBeyondThreshold) {
      openPhotoGalleryPicker();
    }
    movedBeyondThreshold = false;
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openPhotoGalleryPicker();
    }
  }

  function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    stage.style.outline = `3px dashed ${state.cover.accentColor || "#9E3B2B"}`;
  }

  function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    stage.style.outline = "none";
  }

  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    stage.style.outline = "none";
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processImageFile(e.dataTransfer.files[0]);
    }
  }

  stage.addEventListener("mousedown", handleMouseDown);
  window.addEventListener("mousemove", handleWindowMouseMove);
  window.addEventListener("mouseup", handleWindowMouseUp);

  stage.addEventListener("touchstart", handleTouchStart, { passive: false });
  stage.addEventListener("touchmove", handleTouchMove, { passive: false });
  stage.addEventListener("touchend", handleTouchEnd, { passive: true });
  stage.addEventListener("touchcancel", handleTouchCancel, { passive: true });

  stage.addEventListener("click", handleClick);
  stage.addEventListener("keydown", handleKeyDown);
  stage.addEventListener("dragover", handleDragOver);
  stage.addEventListener("dragleave", handleDragLeave);
  stage.addEventListener("drop", handleDrop);

  return () => {
    clearTimeout(touchTapGuardTimer);
    clearDragClickSuppression();
    stage.removeEventListener("mousedown", handleMouseDown);
    window.removeEventListener("mousemove", handleWindowMouseMove);
    window.removeEventListener("mouseup", handleWindowMouseUp);

    stage.removeEventListener("touchstart", handleTouchStart);
    stage.removeEventListener("touchmove", handleTouchMove);
    stage.removeEventListener("touchend", handleTouchEnd);
    stage.removeEventListener("touchcancel", handleTouchCancel);

    stage.removeEventListener("click", handleClick);
    stage.removeEventListener("keydown", handleKeyDown);
    stage.removeEventListener("dragover", handleDragOver);
    stage.removeEventListener("dragleave", handleDragLeave);
    stage.removeEventListener("drop", handleDrop);
  };
}

/* ==========================================================================
   8. DRUKĀŠANA / PDF EKSPORTS
   ========================================================================== */
function buildAll13PagesForPrint() {
  const printContainer = document.getElementById("print-container");
  let allPagesHTML = renderCoverSheetHTML(false);
  for (let i = 0; i < 12; i++) {
    allPagesHTML += renderMonthSheetHTML(i, false);
  }
  printContainer.innerHTML = allPagesHTML;

  const prevDisplay = printContainer.style.display;
  printContainer.style.display = "block";
  applyDynamicMonthLayouts(printContainer);
  printContainer.style.display = prevDisplay;
}

function triggerPrint() {
  buildAll13PagesForPrint();
  showToast("Sagatavotas visas 13 A4 lapas! Drukas logā izvēlies 'Saglabāt kā PDF', A4 formātu un ieslēdz 'Fona grafika'.", 5500);
  setTimeout(() => {
    try {
      window.print();
    } catch (err) {
      showToast("Ja drukas logs neatvērās automātiski, nospied Ctrl+P (vai Cmd+P).", 7000);
    }
  }, 150);
}

/* ==========================================================================
   9. NOTIKUMU PIESAISTE UN INICIALIZĀCIJA
   ========================================================================== */
function setupGlobalListeners() {
  window.addEventListener("dragover", (e) => e.preventDefault());
  window.addEventListener("drop", (e) => {
    e.preventDefault();
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processImageFile(e.dataTransfer.files[0]);
    }
  });

  const photoInput = document.getElementById("photoFileInput");
  photoInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processImageFile(e.target.files[0]);
      e.target.value = "";
    }
  });

  const dropzone = document.getElementById("uploadDropzone");
  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("drag-over");
  });
  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("drag-over");
  });
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropzone.classList.remove("drag-over");
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processImageFile(e.dataTransfer.files[0]);
    }
  });

  document.getElementById("zoomRange").addEventListener("input", (e) => {
    const target = getActiveTargetObject();
    target.zoom = Math.max(10, Math.min(260, Number(e.target.value)));
    document.getElementById("zoomVal").textContent = `${target.zoom}%`;
    const img = document.querySelector("#activeSheetMount .draggable-photo");
    if (img) img.style.cssText = getPhotoTransformStyle(target);
    scheduleSave();
  });

  document.getElementById("posXRange").addEventListener("input", (e) => {
    const target = getActiveTargetObject();
    target.posX = Number(e.target.value);
    document.getElementById("posXVal").textContent = `${target.posX}%`;
    const img = document.querySelector("#activeSheetMount .draggable-photo");
    if (img) img.style.cssText = getPhotoTransformStyle(target);
    scheduleSave();
  });

  document.getElementById("posYRange").addEventListener("input", (e) => {
    const target = getActiveTargetObject();
    target.posY = Number(e.target.value);
    document.getElementById("posYVal").textContent = `${target.posY}%`;
    const img = document.querySelector("#activeSheetMount .draggable-photo");
    if (img) img.style.cssText = getPhotoTransformStyle(target);
    scheduleSave();
  });

  document.getElementById("btnResetPhotoPos").addEventListener("click", () => {
    const target = getActiveTargetObject();
    target.zoom = 100;
    target.posX = 0;
    target.posY = 0;
    syncEditorInputs();
    renderActiveSheet();
    scheduleSave();
  });

  document.getElementById("btnRemovePhoto").addEventListener("click", () => {
    const target = getActiveTargetObject();
    target.photo = null;
    target.zoom = 100;
    target.posX = 0;
    target.posY = 0;
    syncEditorInputs();
    renderActiveSheet();
    renderNavigation();
    scheduleSave();
  });

  const colorBindings = [
    ["accentColorInput", "accentColorHex", "accentColor"],
    ["bodyTextColorInput", "bodyTextColorHex", "bodyTextColor"]
  ];
  colorBindings.forEach(([inputId, hexId, stateKey]) => {
    document.getElementById(inputId).addEventListener("input", (e) => {
      const val = e.target.value;
      state.cover[stateKey] = val;
      document.getElementById(hexId).textContent = val.toUpperCase();
      applyThemeColorsToSheets();
      scheduleSave();
    });
  });

  document.getElementById("btnResetColors").addEventListener("click", () => {
    state.cover.accentColor = DEFAULT_COVER.accentColor;
    state.cover.bodyTextColor = DEFAULT_COVER.bodyTextColor;
    syncColorInputs();
    applyThemeColorsToSheets();
    scheduleSave();
    showToast("Krāsas atjaunotas uz noklusējuma paleti.", 2500);
  });

  const coverBindings = [
    ["coverLayoutSelect", "layout"],
    ["coverTopTag", "topTag"],
    ["coverMainTitle", "mainTitle"],
    ["coverSubtitle", "subtitle"],
    ["coverDedication", "dedication"],
    ["coverEditionNote", "editionNote"]
  ];
  coverBindings.forEach(([elId, key]) => {
    document.getElementById(elId).addEventListener("input", (e) => {
      state.cover[key] = e.target.value;
      renderActiveSheet();
      scheduleSave();
    });
  });

  const recipeBindings = [
    ["recipeKicker", "kicker"],
    ["recipeTitle", "title"],
    ["recipeTime", "time"],
    ["recipeServings", "servings"],
    ["recipeIngredients", "ingredients"],
    ["recipeInstructions", "instructions"]
  ];
  recipeBindings.forEach(([elId, key]) => {
    document.getElementById(elId).addEventListener("input", (e) => {
      if (activePageIndex > 0) {
        state.months[activePageIndex - 1][key] = e.target.value;
        renderActiveSheet();
        scheduleSave();
      }
    });
  });

  const jsonInput = document.getElementById("jsonFileInput");
  document.getElementById("btnImportJson").addEventListener("click", () => {
    jsonInput.click();
  });
  jsonInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files.length > 0) {
      importStateFromJsonFile(e.target.files[0]);
      e.target.value = "";
    }
  });
  document.getElementById("btnExportJson").addEventListener("click", exportStateToJson);

  document.getElementById("btnPrintPdf").addEventListener("click", triggerPrint);
  window.addEventListener("beforeprint", buildAll13PagesForPrint);
}

(async function init() {
  const saved = await loadStateFromStorage();
  if (saved && saved.cover && Array.isArray(saved.months) && saved.months.length === 12) {
    state = normalizeLoadedState(saved);
  }
  setupGlobalListeners();
  renderNavigation();
  syncEditorInputs();
  renderActiveSheet();
})();
