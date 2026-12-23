/* Progressive Afrikaans reading pathway: word decoding, syllables, morphology and comprehension.
   These lessons extend the existing programme without changing its audio or playback code. */
const PROGRESSIVE_READING_LESSONS = [
  {
    id:"bou-cvc-a", grade:"Graad 1", group:"Klanke saamsmelt · kort vokale", stage:"CVC-woordbou",
    title:"Bou woorde met die kort a-klank", symbol:"a",
    intro:"Luister na elke afsonderlike klank. Begin links, hou die klanke bymekaar en lees dan die hele woord.",
    questions:[
      {prompt:"Watter woord bou ons met m-a-t?",options:["mat","met","mot"],answer:"mat",explain:"Die kort a-klank is in mat."},
      {prompt:"Kies die woord wat by s-a-k pas.",options:["sak","sok","suk"],answer:"sak",explain:"S-a-k smelt saam om sak te vorm."},
      {prompt:"Watter woord het dieselfde middelklank as mat?",options:["kat","kit","kot"],answer:"kat",explain:"Mat en kat het albei die kort a-klank in die middel."}
    ]
  },
  {
    id:"bou-cvc-e", grade:"Graad 1", group:"Klanke saamsmelt · kort vokale", stage:"CVC-woordbou",
    title:"Bou woorde met die kort e-klank", symbol:"e",
    intro:"Sê die middelklank duidelik. Die vokaal in die middel help jou om die woord korrek te lees.",
    questions:[
      {prompt:"Watter woord bou ons met m-e-s?",options:["mes","mas","mus"],answer:"mes",explain:"M-e-s vorm mes."},
      {prompt:"Kies die woord wat by p-e-n pas.",options:["pen","pan","pin"],answer:"pen",explain:"P-e-n vorm pen."},
      {prompt:"Watter woord het dieselfde kort e-klank as hek?",options:["bek","bak","bok"],answer:"bek",explain:"Hek en bek het dieselfde kort e-klank."}
    ]
  },
  {
    id:"bou-cvc-i", grade:"Graad 1", group:"Klanke saamsmelt · kort vokale", stage:"CVC-woordbou",
    title:"Bou woorde met die kort i-klank", symbol:"i",
    intro:"Luister vir die kort i in die middel van die woord. Moenie dit met ie verwar nie.",
    questions:[
      {prompt:"Watter woord bou ons met v-i-s?",options:["vis","vas","vos"],answer:"vis",explain:"V-i-s vorm vis."},
      {prompt:"Kies die woord wat by s-i-t pas.",options:["sit","sat","sot"],answer:"sit",explain:"S-i-t vorm sit."},
      {prompt:"Watter woord het dieselfde kort i-klank as pit?",options:["rit","raat","rot"],answer:"rit",explain:"Pit en rit deel die kort i-klank."}
    ]
  },
  {
    id:"bou-cvc-o", grade:"Graad 1", group:"Klanke saamsmelt · kort vokale", stage:"CVC-woordbou",
    title:"Bou woorde met die kort o-klank", symbol:"o",
    intro:"Lees die begin-klank, middelklank en eindklank. Trek hulle daarna saam.",
    questions:[
      {prompt:"Watter woord bou ons met p-o-t?",options:["pot","pat","pit"],answer:"pot",explain:"P-o-t vorm pot."},
      {prompt:"Kies die woord wat by k-o-p pas.",options:["kop","kap","kep"],answer:"kop",explain:"K-o-p vorm kop."},
      {prompt:"Watter woord het dieselfde kort o-klank as rok?",options:["hok","hek","hak"],answer:"hok",explain:"Rok en hok het die kort o-klank."}
    ]
  },
  {
    id:"bou-cvc-u", grade:"Graad 1", group:"Klanke saamsmelt · kort vokale", stage:"CVC-woordbou",
    title:"Bou woorde met die kort u-klank", symbol:"u",
    intro:"Oefen die kort u in eenvoudige woorde. Luister mooi na die verskil tussen u en ander vokale.",
    questions:[
      {prompt:"Watter woord bou ons met b-u-s?",options:["bus","bos","bas"],answer:"bus",explain:"B-u-s vorm bus."},
      {prompt:"Kies die woord wat by m-u-s pas.",options:["mus","mes","mos"],answer:"mus",explain:"M-u-s vorm mus."},
      {prompt:"Watter woord het dieselfde kort u-klank as put?",options:["hut","hat","hot"],answer:"hut",explain:"Put en hut het die kort u-klank."}
    ]
  },
  {
    id:"hoor-begin-eindklank", grade:"Graad 1", group:"Klankbewustheid en segmentering", stage:"Begin- en eindklanke",
    title:"Hoor die eerste en laaste klank", symbol:"👂",
    intro:"Sê die woord stadig. Luister eers na die klank waarmee dit begin en dan na die laaste klank.",
    questions:[
      {prompt:"Met watter klank begin maan?",options:["m","s","t"],answer:"m",explain:"Die eerste klank in maan is m."},
      {prompt:"Met watter klank eindig vis?",options:["s","v","i"],answer:"s",explain:"Die laaste klank in vis is s."},
      {prompt:"Watter woord begin met dieselfde klank as bal?",options:["boek","tak","maan"],answer:"boek",explain:"Bal en boek begin albei met b."}
    ]
  },
  {
    id:"hoor-middelklank", grade:"Graad 1", group:"Klankbewustheid en segmentering", stage:"Middelklanke",
    title:"Hoor die middelklank", symbol:"🎧",
    intro:"In kort woorde hoor ons dikwels drie klanke. Luister spesiaal na die vokaal in die middel.",
    questions:[
      {prompt:"Watter vokaal hoor jy in kat?",options:["a","e","i"],answer:"a",explain:"Die middelklank in kat is die kort a."},
      {prompt:"Watter vokaal hoor jy in pen?",options:["e","o","u"],answer:"e",explain:"Die middelklank in pen is die kort e."},
      {prompt:"Watter woord het 'n kort i in die middel?",options:["vis","vas","vos"],answer:"vis",explain:"Vis het die kort i-klank in die middel."}
    ]
  },
  {
    id:"lees-cvcc", grade:"Graad 1–2", group:"Klanke saamsmelt · langer woordvorme", stage:"Eindkonsonantgroepe",
    title:"Lees woorde met twee eindklanke", symbol:"🔡",
    intro:"Sommige kort woorde eindig met twee konsonante. Lees albei eindklanke voordat jy die woord saamtrek.",
    questions:[
      {prompt:"Watter woord eindig met -nd?",options:["hand","hak","ham"],answer:"hand",explain:"Hand eindig met die twee konsonante n en d."},
      {prompt:"Kies die woord wat met -mp eindig.",options:["lamp","lam","lat"],answer:"lamp",explain:"Lamp eindig met m-p."},
      {prompt:"Watter woord eindig met -st?",options:["nes","nest","net"],answer:"nest",explain:"Nest eindig met s-t."}
    ]
  },
  {
    id:"lettergrepe-twee", grade:"Graad 1–2", group:"Lettergrepe en woordbou", stage:"Lettergreepverdeling",
    title:"Lees twe lettergrepige woorde", symbol:"👏",
    intro:"Sê die woord natuurlik en klap die woorddele. Elke deel help jou om die hele woord te lees.",
    questions:[
      {prompt:"Hoeveel lettergrepe hoor jy in tafel?",options:["2","1","3"],answer:"2",explain:"Ta-fel het twee lettergrepe."},
      {prompt:"Watter woord het twee lettergrepe?",options:["venster","kat","boek"],answer:"venster",explain:"Ven-ster het twee lettergrepe."},
      {prompt:"Waar verdeel ons die woord appel?",options:["ap-pel","a-ppel","app-el"],answer:"ap-pel",explain:"Ap-pel is die korrekte lettergreepverdeling."}
    ]
  },
  {
    id:"saamgestelde-woorde", grade:"Graad 2", group:"Lettergrepe en woordbou", stage:"Saamgestelde woorde",
    title:"Bou saamgestelde woorde", symbol:"🧩",
    intro:"Twee betekenisvolle woorde kan saam een nuwe woord vorm. Lees albei dele en dan die nuwe woord.",
    questions:[
      {prompt:"Watter twee woorde vorm sonbril?",options:["son + bril","son + bal","som + bril"],answer:"son + bril",explain:"Sonbril bestaan uit son en bril."},
      {prompt:"Watter woord bestaan uit boek en rak?",options:["boekrak","boekrol","rakboek"],answer:"boekrak",explain:"Boekrak is 'n saamgestelde woord."},
      {prompt:"Watter twee dele vorm reënboog?",options:["reën + boog","reen + boot","reën + boom"],answer:"reën + boog",explain:"Reënboog bestaan uit reën en boog."}
    ]
  },
  {
    id:"sinbegrip-eenvoudig", grade:"Graad 1–2", group:"Sinne lees en verstaan", stage:"Letterlike begrip",
    title:"Verstaan 'n eenvoudige sin", symbol:"💬",
    intro:"Lees die hele sin. Dink wie of wat die sin beskryf en soek die antwoord in die sin.",
    questions:[
      {prompt:"Lees: Die kat slaap op die mat. Waar slaap die kat?",options:["op die mat","in die boom","by die hek"],answer:"op die mat",explain:"Die sin sê die kat slaap op die mat."},
      {prompt:"Lees: Ben eet 'n rooi appel. Wat eet Ben?",options:["'n rooi appel","'n brood","'n peer"],answer:"'n rooi appel",explain:"Die sin vertel dat Ben 'n rooi appel eet."},
      {prompt:"Lees: Die voël vlieg hoog. Wie vlieg?",options:["die voël","die hond","die kind"],answer:"die voël",explain:"Die voël is die een wat vlieg."}
    ]
  },
  {
    id:"sinvolgorde", grade:"Graad 2", group:"Sinne lees en verstaan", stage:"Sinbou en volgorde",
    title:"Bou 'n sin in die regte volgorde", symbol:"✏️",
    intro:"'n Gewone Afrikaanse sin het 'n duidelike woordorde. Lees die woorde en kies die sin wat reg klink.",
    questions:[
      {prompt:"Kies die sin met die regte woordorde.",options:["Die hond jaag die bal.","Jaag die bal die hond.","Die bal die hond jaag."],answer:"Die hond jaag die bal.",explain:"Die sin begin met die onderwerp: Die hond."},
      {prompt:"Kies die sin wat reg geskryf is.",options:["Mia lees 'n boek.","Lees Mia boek 'n.","'n boek Mia lees."],answer:"Mia lees 'n boek.",explain:"Die onderwerp kom voor die werkwoord en die res van die sin."},
      {prompt:"Watter sin het 'n vraagteken nodig?",options:["Waar is my skoen","Ek sien 'n skoen","Die skoen is swart"],answer:"Waar is my skoen",explain:"'n Direkte vraag eindig met 'n vraagteken."}
    ]
  },
  {
    id:"begrip-afleiding", grade:"Graad 2–3", group:"Sinne lees en verstaan", stage:"Eenvoudige afleiding",
    title:"Dink verder as die woorde", symbol:"💡",
    intro:"Soms gee 'n sin leidrade. Gebruik wat jy lees om 'n eenvoudige gevolgtrekking te maak.",
    questions:[
      {prompt:"Lena trek haar reënjas aan en neem 'n sambreel. Wat is waarskynlik buite?",options:["Dit reën.","Dit sneeu.","Dit is baie warm."],answer:"Dit reën.",explain:"Die reënjas en sambreel is leidrade dat dit reën."},
      {prompt:"Pieter blaas die kerse op sy koek dood. Wat vier hy waarskynlik?",options:["sy verjaarsdag","'n sokkerwedstryd","'n skooltoets"],answer:"sy verjaarsdag",explain:"Kerse op 'n koek is 'n leidraad vir 'n verjaarsdag."},
      {prompt:"Die hond swaai sy stert wanneer Sara by die huis kom. Hoe voel die hond waarskynlik?",options:["bly","bang","moeg"],answer:"bly",explain:"Die hond se stert swaai omdat hy waarskynlik opgewonde en bly is."}
    ]
  }
];
window.AFRIKAANS_LESSONS = [...window.AFRIKAANS_LESSONS, ...PROGRESSIVE_READING_LESSONS];
