/* Afrikaans practice lessons. Each item is deliberately short and explicitly taught. */
window.AFRIKAANS_LESSONS = [
  {
    id: 'klank-m', grade: 'Graad R–1', stage: 'Klanke & letters', title: 'Die m-klank', symbol: 'm',
    intro: 'Luister na die woord. Watter woord begin met die m-klank?',
    questions: [
      { prompt: 'Watter woord begin met m?', options: ['vis', 'maan', 'son'], answer: 'maan', explain: 'Maan begin met die m-klank. Sê stadig: mmmm-maan.' },
      { prompt: 'Kies nog ’n woord wat met m begin.', options: ['motor', 'kat', 'boek'], answer: 'motor', explain: 'Motor begin met m. Jy kan die m-klank aan die begin hoor.' },
      { prompt: 'Watter letter hoor jy eerste in “melk”?', options: ['s', 'm', 'b'], answer: 'm', explain: 'Die eerste klank in melk is m.' }
    ]
  },
  {
    id: 'meng-klanke', grade: 'Graad 1', stage: 'Klanke saamsmelt', title: 'Meng die klanke', symbol: 'm + a + t',
    intro: 'Sê elke klank stadig. Trek die klanke nader aan mekaar totdat jy die woord hoor.',
    questions: [
      { prompt: 'm – a – t. Watter woord vorm die klanke?', options: ['mat', 'met', 'mot'], answer: 'mat', explain: 'm-a-t word mat. Hou die klanke aanmekaar wanneer jy meng.' },
      { prompt: 's – o – k. Watter woord hoor jy?', options: ['sak', 'sok', 'suk'], answer: 'sok', explain: 's-o-k word sok.' },
      { prompt: 'b – u – s. Watter woord vorm dit?', options: ['bos', 'bes', 'bus'], answer: 'bus', explain: 'b-u-s word bus.' }
    ]
  },
  {
    id: 'vokaalpatrone', grade: 'Graad 2', stage: 'Afrikaanse klankpatrone', title: 'Kyk na die dubbelklank', symbol: 'aa',
    intro: 'In hierdie woorde werk twee vokale saam om ’n lang vokaalklank te skryf.',
    questions: [
      { prompt: 'Watter woord bevat die dubbelklank aa?', options: ['maan', 'man', 'min'], answer: 'maan', explain: 'Maan word met aa geskryf.' },
      { prompt: 'Watter woord bevat oo?', options: ['bom', 'boom', 'bem'], answer: 'boom', explain: 'Boom bevat die dubbelklank oo.' },
      { prompt: 'Watter woord bevat oe?', options: ['boek', 'bak', 'bek'], answer: 'boek', explain: 'Boek bevat die Afrikaanse vokaalpatroon oe.' }
    ]
  },
  {
    id: 'lettergrepe', grade: 'Graad 2–3', stage: 'Lettergrepe', title: 'Deel die woord', symbol: 'ta-fel',
    intro: 'Sê die woord hardop en luister na die dele waarin jou mond dit natuurlik verdeel.',
    questions: [
      { prompt: 'Hoeveel lettergrepe hoor jy in “tafel”?', options: ['1', '2', '3'], answer: '2', explain: 'Ta-fel het twee lettergrepe.' },
      { prompt: 'Hoeveel lettergrepe hoor jy in “water”?', options: ['2', '3', '1'], answer: '2', explain: 'Wa-ter het twee lettergrepe.' },
      { prompt: 'Hoeveel lettergrepe hoor jy in “olifant”?', options: ['2', '3', '4'], answer: '3', explain: 'O-li-fant het drie lettergrepe.' }
    ]
  },
  {
    id: 'woordbou', grade: 'Graad 2–3', stage: 'Spelling', title: 'Bou die meervoud', symbol: 'woord + e',
    intro: 'Party Afrikaanse selfstandige naamwoorde kry -e om meer as een aan te dui. Kyk na die voorbeeldwoorde.',
    questions: [
      { prompt: 'Wat is die meervoud van “boek”?', options: ['boeks', 'boeke', 'boekes'], answer: 'boeke', explain: 'Een boek, twee boeke.' },
      { prompt: 'Wat is die meervoud van “hond”?', options: ['honde', 'honds', 'hondte'], answer: 'honde', explain: 'Een hond, twee honde.' },
      { prompt: 'Wat is die meervoud van “tafel”?', options: ['tafels', 'tafele', 'tafelte'], answer: 'tafels', explain: 'Een tafel, twee tafels. Let op: nie elke woord vorm sy meervoud op dieselfde manier nie.' }
    ]
  },
  {
    id: 'sinbegrip', grade: 'Graad 1–3', stage: 'Sinne & begrip', title: 'Lees en verstaan', symbol: 'A → ?',
    intro: 'Lees die sin aandagtig. Dink oor wat die sin vir jou vertel.',
    questions: [
      { prompt: '“Die seun eet ’n appel.” Wat eet die seun?', options: ['’n peer', '’n appel', 'brood'], answer: '’n appel', explain: 'Die sin sê duidelik dat die seun ’n appel eet.' },
      { prompt: '“Die kat slaap op die mat.” Waar slaap die kat?', options: ['op die bed', 'in die kas', 'op die mat'], answer: 'op die mat', explain: 'Die kat slaap op die mat.' },
      { prompt: '“Mia dra ’n rooi rok.” Watter kleur is die rok?', options: ['blou', 'rooi', 'groen'], answer: 'rooi', explain: 'Die sin vertel dat Mia ’n rooi rok dra.' }
    ]
  }
];