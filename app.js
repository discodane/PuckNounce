'use strict';

(function () {

// ── Player database ────────────────────────────────────────────────────────────
// targets: what a correct pronunciation sounds like to a speech recognizer
// tts:     phonetic string fed to SpeechSynthesis for the "Hear it" button
const PLAYERS = [
  // Easy
  { firstName: 'Sebastian',  lastName: 'Aho',           team: 'Carolina Hurricanes',   phonetic: 'AH-ho',            tts: 'ah ho',             targets: ['aho', 'ah ho', 'a ho'],                                                   difficulty: 'easy',   wiki: 'Sebastian_Aho',                          fact: 'He is the all-time leading scorer in Carolina Hurricanes history.' },
  { firstName: 'Aleksander', lastName: 'Barkov',         team: 'Florida Panthers',       phonetic: 'BAR-kov',          tts: 'bar kov',           targets: ['barkov', 'bar kov', 'barkof'],                                             difficulty: 'easy',   wiki: 'Aleksander_Barkov',                      fact: 'Won back-to-back Selke Trophies as the NHL\'s best defensive forward.' },
  { firstName: 'Victor',     lastName: 'Hedman',         team: 'Tampa Bay Lightning',    phonetic: 'HED-man',          tts: 'hed man',           targets: ['hedman', 'hed man', 'head man'],                                           difficulty: 'easy',   wiki: 'Victor_Hedman',                          fact: 'Won the Norris Trophy in 2018 as the NHL\'s best defenceman.' },
  { firstName: 'Ondrej',     lastName: 'Palat',          team: 'Various',                phonetic: 'PAH-lat',          tts: 'pah lat',           targets: ['palat', 'pah lat', 'pa lat'],                                              difficulty: 'easy',   wiki: 'Ondrej_Palat',                           fact: 'Won back-to-back Stanley Cups with the Tampa Bay Lightning in 2020 and 2021.' },
  { firstName: 'P.K.',       lastName: 'Subban',         team: 'Retired',                phonetic: 'SUB-an',           tts: 'sub an',            targets: ['subban', 'sub an', 'sub ban', 'suban'],                                    difficulty: 'easy',   wiki: 'P._K._Subban',                           fact: 'Donated $10 million to the Montreal Children\'s Hospital in 2014.' },
  { firstName: 'Elias',      lastName: 'Pettersson',     team: 'Vancouver Canucks',      phonetic: 'PEH-ter-son',      tts: 'pet er son',        targets: ['pettersson', 'peterson', 'peter son', 'petterson'],                        difficulty: 'easy',   wiki: 'Elias_Pettersson',                       fact: 'Set Vancouver Canucks rookie records for goals, assists, and points in his first season.' },
  { firstName: 'Nazem',      lastName: 'Kadri',          team: 'Colorado Avalanche',     phonetic: 'KAD-ree',          tts: 'kad ree',           targets: ['kadri', 'kah dree', 'kad ree', 'kahdri'],                                  difficulty: 'easy',   wiki: 'Nazem_Kadri',                            fact: 'In 2022, became the first Muslim player to have his name engraved on the Stanley Cup.' },
  { firstName: 'Mikael',     lastName: 'Granlund',       team: 'Nashville Predators',    phonetic: 'GRAN-lund',        tts: 'gran lund',         targets: ['granlund', 'gran lund'],                                                   difficulty: 'easy',   wiki: 'Mikael_Granlund',                        fact: 'His famous lacrosse-style goal at the 2011 World Championship went viral before the "Michigan" move was common in the NHL.' },
  { firstName: 'Jakub',      lastName: 'Vrana',          team: 'Various',                phonetic: 'VRAH-nah',         tts: 'vrah nah',          targets: ['vrana', 'vrah nah', 'vra na'],                                             difficulty: 'easy',   wiki: 'Jakub_Vr%C3%A1na',                       fact: 'Part of the Washington Capitals\' 2018 Stanley Cup championship team.' },
  { firstName: 'Evgeni',     lastName: 'Malkin',         team: 'Pittsburgh Penguins',    phonetic: 'MAL-kin',          tts: 'mal kin',           targets: ['malkin', 'mal kin'],                                                       difficulty: 'easy',   wiki: 'Evgeni_Malkin',                          fact: 'The only active player besides Ovechkin to win the Hart Trophy as league MVP in the Crosby era.' },
  { firstName: 'Rasmus',     lastName: 'Dahlin',         team: 'Buffalo Sabres',         phonetic: 'DAH-lin',          tts: 'dah lin',           targets: ['dahlin', 'dah lin', 'da lin'],                                             difficulty: 'easy',   wiki: 'Rasmus_Dahlin',                          fact: 'Selected 1st overall in the 2018 NHL Draft as the consensus best defensive prospect in years.' },
  { firstName: 'Ilya',       lastName: 'Sorokin',        team: 'New York Islanders',     phonetic: 'so-ROH-kin',       tts: 'so roh kin',        targets: ['sorokin', 'so roh kin', 'so ro kin'],                                      difficulty: 'easy',   wiki: 'Ilya_Sorokin_(ice_hockey_player)',        fact: 'Named the KHL\'s best goaltender in 2019-20 before making his NHL debut.' },

  // Medium
  { firstName: 'Claude',     lastName: 'Giroux',         team: 'Ottawa Senators',        phonetic: 'jih-ROO',          tts: 'jee roo',           targets: ['ji roo', 'ji rue', 'giroo', 'giro', 'jiroo', 'ji ru', 'jiru'],            difficulty: 'medium', wiki: 'Claude_Giroux',                          fact: 'Served as Philadelphia Flyers captain for 10 seasons.' },
  { firstName: 'Logan',      lastName: 'Couture',        team: 'San Jose Sharks',        phonetic: 'koo-TOOR',         tts: 'koo tour',          targets: ['couture', 'koo tour', 'koo toor', 'kuh tour', 'kootur', 'kutour'],         difficulty: 'medium', wiki: 'Logan_Couture',                          fact: 'One of the San Jose Sharks\' longest-serving captains and franchise cornerstones.' },
  { firstName: 'Johnny',     lastName: 'Gaudreau',       team: 'Columbus Blue Jackets',  phonetic: 'GOH-droh',         tts: 'go dro',            targets: ['godroh', 'go dro', 'goh droh', 'gaudro', 'gohdro', 'godro'],              difficulty: 'medium', wiki: 'Johnny_Gaudreau',                        fact: 'Nicknamed "Johnny Hockey," he posted 115 points in 2021-22, one of the best seasons by a winger that decade.' },
  { firstName: 'Patrice',    lastName: 'Bergeron',       team: 'Retired',                phonetic: 'BAIR-zheh-ron',    tts: 'bear zhuh ron',     targets: ['bergeron', 'bair zhuh ron', 'bur zhuh ron', 'berjeron', 'berzheron'],      difficulty: 'medium', wiki: 'Patrice_Bergeron',                       fact: 'Won the Selke Trophy six times — more than any other player in NHL history.' },
  { firstName: 'Colton',     lastName: 'Parayko',        team: 'St. Louis Blues',        phonetic: 'puh-RY-ko',        tts: 'puh rye ko',        targets: ['parayko', 'puh ri ko', 'par ay ko', 'para ko', 'puh rye ko', 'pariako'],  difficulty: 'medium', wiki: 'Colton_Parayko',                         fact: 'Possesses one of the hardest shots among all NHL defencemen.' },
  { firstName: 'Nikolaj',    lastName: 'Ehlers',         team: 'Winnipeg Jets',          phonetic: 'AY-lerz',          tts: 'ay lerz',           targets: ['aylers', 'ay lerz', 'ehlers', 'ellers', 'aylerz'],                         difficulty: 'medium', wiki: 'Nikolaj_Ehlers',                         fact: 'One of the fastest skaters in the NHL, consistently among the top finishers at the All-Star Fastest Skater event.' },
  { firstName: 'Timo',       lastName: 'Meier',          team: 'New Jersey Devils',      phonetic: 'TEE-mo MY-er',     tts: 'tee mo my er',      targets: ['tee mo my er', 'timo meyer', 'timo my er', 'timomyer'],                    difficulty: 'medium', wiki: 'Timo_Meier',                             fact: 'One of the few Swiss-born players to score 40+ goals in a single NHL season.' },
  { firstName: 'Kirill',     lastName: 'Kaprizov',       team: 'Minnesota Wild',         phonetic: 'kuh-PREE-zov',     tts: 'kuh pree zov',      targets: ['kaprizov', 'kuh pree zov', 'kap ri zov', 'kaprizoff', 'ka pree zoff'],    difficulty: 'medium', wiki: 'Kirill_Kaprizov',                        fact: 'Won the Calder Trophy as NHL Rookie of the Year in 2021.' },
  { firstName: 'Rickard',    lastName: 'Rakell',         team: 'Pittsburgh Penguins',    phonetic: 'ruh-KEL',          tts: 'ruh kel',           targets: ['rakel', 'ruh kel', 'ra kel', 'rakell', 'rukel'],                           difficulty: 'medium', wiki: 'Rickard_Rakell',                         fact: 'A versatile two-way forward who has played on multiple playoff contenders.' },
  { firstName: 'Alex',       lastName: 'DeBrincat',      team: 'Detroit Red Wings',      phonetic: 'deh-BRIN-kat',     tts: 'deh brin cat',      targets: ['debrincat', 'deh brin cat', 'de brin kat', 'debrinkat'],                   difficulty: 'medium', wiki: 'Alex_DeBrincat',                         fact: 'Despite going undrafted by major junior leagues, he became a consistent 40-goal scorer in the NHL.' },
  { firstName: 'Ivan',       lastName: 'Provorov',       team: 'Nashville Predators',    phonetic: 'PRO-vo-rov',       tts: 'pro vo rov',        targets: ['provorov', 'pro vo rov', 'proh vo rof'],                                   difficulty: 'medium', wiki: 'Ivan_Provorov',                          fact: 'Drafted 7th overall in 2015, he quickly became one of his team\'s most reliable stay-at-home defencemen.' },
  { firstName: 'Anze',       lastName: 'Kopitar',        team: 'Los Angeles Kings',      phonetic: 'ko-PEE-tar',       tts: 'ko pee tar',        targets: ['kopitar', 'ko pee tar', 'kuh pee tar', 'kopeetar'],                        difficulty: 'medium', wiki: 'Anze_Kopitar',                           fact: 'A two-time Stanley Cup champion and two-time Selke Trophy winner with the LA Kings.' },
  { firstName: 'Marc-Andre', lastName: 'Fleury',         team: 'Retired',                phonetic: 'fluh-REE',         tts: 'fluh ree',          targets: ['fluh ree', 'fluh ri', 'fleury', 'fler ee', 'fluhree'],                     difficulty: 'medium', wiki: 'Marc-Andr%C3%A9_Fleury',                 fact: 'Ranks among the top three on the all-time wins list for NHL goaltenders.' },
  { firstName: 'Mikko',      lastName: 'Rantanen',       team: 'Colorado Avalanche',     phonetic: 'RAN-tah-nen',      tts: 'ran tah nen',       targets: ['rantanen', 'ran tah nen', 'ran ta nen', 'rantahnen'],                      difficulty: 'medium', wiki: 'Mikko_Rantanen',                         fact: 'Part of arguably the most dominant line in the NHL alongside Nathan MacKinnon.' },
  { firstName: 'William',    lastName: 'Nylander',       team: 'Toronto Maple Leafs',    phonetic: 'NEE-lan-der',      tts: 'nee lan der',       targets: ['nylander', 'nee lan der', 'nee lander', 'neelander'],                      difficulty: 'medium', wiki: 'William_Nylander',                       fact: 'Son of former NHL forward Michael Nylander, making them a father-son NHL duo.' },
  { firstName: 'Patrik',     lastName: 'Laine',          team: 'Various',                phonetic: 'LY-neh',           tts: 'ly neh',            targets: ['ly neh', 'lie neh', 'lye neh', 'lyne', 'ly ne'],                           difficulty: 'medium', wiki: 'Patrik_Laine',                           fact: 'Selected 2nd overall in the same loaded 2016 draft class as Auston Matthews.' },
  { firstName: 'Alex',       lastName: 'Ovechkin',       team: 'Washington Capitals',    phonetic: 'oh-VECH-kin',      tts: 'oh vech kin',       targets: ['ovechkin', 'oh vech kin', 'o vech kin', 'ovetchkin'],                      difficulty: 'medium', wiki: 'Alex_Ovechkin',                          fact: 'In 2023, he surpassed Wayne Gretzky to become the NHL\'s all-time goals leader.' },
  { firstName: 'Martin',     lastName: 'Necas',          team: 'Carolina Hurricanes',    phonetic: 'NEH-chas',         tts: 'neh chas',          targets: ['necas', 'neh chas', 'neh chash', 'netchas'],                               difficulty: 'medium', wiki: 'Martin_Ne%C4%8Das',                       fact: 'Known for his elite skating speed, he emerged as one of the most exciting young forwards in the NHL.' },
  { firstName: 'Semyon',     lastName: 'Varlamov',       team: 'New York Islanders',     phonetic: 'var-LAH-mov',      tts: 'var lah mov',       targets: ['varlamov', 'var lah mov', 'var la mov', 'varlahmov'],                       difficulty: 'medium', wiki: 'Semyon_Varlamov',                        fact: 'Represented Russia in multiple Olympics and World Championship gold medal runs.' },
  { firstName: 'Jonathan',   lastName: 'Huberdeau',      team: 'Calgary Flames',         phonetic: 'hoo-ber-DOH',      tts: 'hoo ber doh',       targets: ['hoo ber doh', 'huberdoh', 'oo ber do', 'hoo ber do', 'huberdo'],           difficulty: 'medium', wiki: 'Jonathan_Huberdeau',                     fact: 'Set an NHL single-season record for assists by a winger with 85 in 2021-22.' },
  { firstName: 'Pierre-Luc', lastName: 'Dubois',         team: 'Various',                phonetic: 'doo-BWAH',         tts: 'doo bwah',          targets: ['doo bwah', 'du bwah', 'doo bwa', 'dubwa', 'du bwa'],                       difficulty: 'medium', wiki: 'Pierre-Luc_Dubois',                      fact: 'Selected 3rd overall in the star-studded 2016 NHL Draft.' },
  { firstName: 'Joe',        lastName: 'Pavelski',       team: 'Retired',                phonetic: 'pah-VEL-skee',     tts: 'pah vel skee',      targets: ['pavelski', 'pah vel skee', 'pav el ski', 'pavelsky'],                      difficulty: 'medium', wiki: 'Joe_Pavelski',                           fact: 'Widely considered one of the best deflection and net-front specialists in NHL history.' },

  // Hard
  { firstName: 'Matthew',    lastName: 'Tkachuk',        team: 'Florida Panthers',       phonetic: 'kuh-CHUK',         tts: 'kuh chuk',          targets: ['ka chuk', 'ka chuck', 'kuh chuk', 'kachuk', 'kuh chuck', 'kachuck', 'ta chuk'], difficulty: 'hard', wiki: 'Matthew_Tkachuk',                        fact: 'Son of former power forward Keith Tkachuk; his brother Brady also plays in the NHL.' },
  { firstName: 'Brock',      lastName: 'Boeser',         team: 'Vancouver Canucks',      phonetic: 'BAY-zer',          tts: 'bay zer',           targets: ['bayzer', 'bay zer', 'bozer', 'boezer', 'bazer'],                           difficulty: 'hard',  wiki: 'Brock_Boeser',                           fact: 'Led all NHL rookies in scoring and was a Calder Trophy finalist in 2017-18.' },
  { firstName: 'Andrei',     lastName: 'Svechnikov',     team: 'Carolina Hurricanes',    phonetic: 'svech-NEE-kov',    tts: 'svech nee kov',     targets: ['svechnikov', 'svech nee kov', 'svech ni kov', 'svechneekov'],              difficulty: 'hard',  wiki: 'Andrei_Svechnikov',                      fact: 'Became the first player in NHL history to score two lacrosse-style "Michigan" goals.' },
  { firstName: 'Jonathan',   lastName: 'Marchessault',   team: 'Nashville Predators',    phonetic: 'mar-sheh-SOH',     tts: 'mar sheh so',       targets: ['marsheso', 'mar shuh so', 'mar sheh so', 'marsha so', 'marshehso'],        difficulty: 'hard',  wiki: 'Jonathan_Marchessault',                  fact: 'Was the Vegas Golden Knights\' leading playoff scorer in their historic inaugural season run to the Cup Finals.' },
  { firstName: 'Mika',       lastName: 'Zibanejad',      team: 'New York Rangers',       phonetic: 'ZEE-bah-neh-ZHAD', tts: 'zee bah neh zhad',  targets: ['zee bah neh zhad', 'zibanyjad', 'zeeba neh jad', 'zibanejad'],             difficulty: 'hard',  wiki: 'Mika_Zibanejad',                         fact: 'Of Iranian and Swedish heritage, he famously scored five goals in a single game in March 2020.' },
  { firstName: 'Matt',       lastName: 'Grzelcyk',       team: 'Boston Bruins',          phonetic: 'GRZELL-sik',       tts: 'grells ick',        targets: ['grzel sik', 'grzelchik', 'grzel chick', 'grzell sik', 'grellsick', 'grzelsik'], difficulty: 'hard', wiki: 'Matt_Grzelcyk',                          fact: 'A Boston-area native from Charlestown, MA, who grew up cheering for the Bruins before playing for them.' },
  { firstName: 'Artturi',    lastName: 'Lehkonen',       team: 'Colorado Avalanche',     phonetic: 'LEH-ko-nen',       tts: 'leh ko nen',        targets: ['lehkonen', 'leh ko nen', 'lek oh nen', 'lehkohnen', 'lekonen'],            difficulty: 'hard',  wiki: 'Artturi_Lehkonen',                       fact: 'Scored the overtime goal that sent the Colorado Avalanche to the 2022 Stanley Cup Finals.' },
  { firstName: 'Nino',       lastName: 'Niederreiter',   team: 'Winnipeg Jets',          phonetic: 'NEE-der-ry-ter',   tts: 'nee der ry ter',    targets: ['needer rider', 'nee der ry ter', 'nee der ri ter', 'niederriter'],         difficulty: 'hard',  wiki: 'Nino_Niederreiter',                      fact: 'One of the very few NHL players from Liechtenstein, the tiny European principality.' },
  { firstName: 'Pavel',      lastName: 'Buchnevich',     team: 'St. Louis Blues',        phonetic: 'BOOK-neh-vich',    tts: 'book neh vich',     targets: ['buchnevich', 'book neh vich', 'buk ne vich', 'booknehvich'],               difficulty: 'hard',  wiki: 'Pavel_Buchnevich',                       fact: 'A skilled Russian winger known for his ability to produce in all situations.' },
  { firstName: 'David',      lastName: 'Pastrnak',       team: 'Boston Bruins',          phonetic: 'PAST-ur-nyak',     tts: 'past ur nyak',      targets: ['past ur nyak', 'pastor nyak', 'past nyak', 'pasturnyak', 'past er nyak'],  difficulty: 'hard',  wiki: 'David_Pastr%C5%88%C3%A1k',               fact: 'Has scored 60+ goals in a season and ranks among the top goal-scorers of his generation.' },
  { firstName: 'Andrei',     lastName: 'Vasilevskiy',    team: 'Tampa Bay Lightning',    phonetic: 'vah-sih-LEV-skee', tts: 'vah sih lev skee',  targets: ['vah sih lev skee', 'vasilevsky', 'vah see lev ski', 'vasilevski'],         difficulty: 'hard',  wiki: 'Andrei_Vasilevskiy',                     fact: 'Won the Conn Smythe Trophy as playoff MVP in 2021 en route to back-to-back Cups with Tampa Bay.' },
  { firstName: 'Evgeny',     lastName: 'Kuznetsov',      team: 'Washington Capitals',    phonetic: 'kooz-NYEH-tsov',   tts: 'kooz nyeh tsov',    targets: ['kooz nyeh tsov', 'kuznetsov', 'kooz net sov', 'kuz nyeh tsov'],            difficulty: 'hard',  wiki: 'Evgeny_Kuznetsov_(ice_hockey_player)',    fact: 'Posted 92 points in 2018-19, one of the best offensive seasons by a Russian player in modern NHL history.' },
  { firstName: 'Juraj',      lastName: 'Slafkovsky',     team: 'Montreal Canadiens',     phonetic: 'SLAF-kof-skee',    tts: 'slaf kof skee',     targets: ['slafkovsky', 'slaf kof skee', 'slaf kov ski', 'slafkofski'],               difficulty: 'hard',  wiki: 'Juraj_Slafkovsk%C3%BD',                  fact: 'Selected 1st overall by Montreal in the 2022 NHL Draft, ahead of highly-touted Shane Wright.' },
  { firstName: 'Teuvo',      lastName: 'Teravainen',     team: 'Carolina Hurricanes',    phonetic: 'teh-RAH-vy-nen',   tts: 'teh rah vy nen',    targets: ['teravainen', 'teh rah vy nen', 'teh ra vi nen', 'terahvinen'],             difficulty: 'hard',  wiki: 'Teuvo_Ter%C3%A4v%C3%A4inen',            fact: 'Quietly put up five consecutive 50+ point seasons, making him one of the most consistent Finnish forwards in the NHL.' },
  { firstName: 'Jesperi',    lastName: 'Kotkaniemi',     team: 'Carolina Hurricanes',    phonetic: 'KOT-kah-nee-em-ee',tts: 'kot kah nee em ee', targets: ['kotkaniemi', 'kot kah nee em ee', 'kot kah nee mi', 'kotkaneemi'],         difficulty: 'hard',  wiki: 'Jesperi_Kotkaniemi',                     fact: 'The Hurricanes controversially signed him via offer sheet, triggering a first-round pick compensation to Montreal.' },
  { firstName: 'Vladislav',  lastName: 'Namestnikov',    team: 'Various',                phonetic: 'nuh-MEST-nih-kov', tts: 'nuh mest nih kov',  targets: ['namestnikov', 'nuh mest nih kov', 'nuh mest ni kov', 'namestnikof'],        difficulty: 'hard',  wiki: 'Vladislav_Namestnikov',                  fact: 'Has suited up for more than seven different NHL franchises throughout his career.' },
  { firstName: 'Nikita',     lastName: 'Kucherov',       team: 'Tampa Bay Lightning',    phonetic: 'koo-CHAIR-ov',     tts: 'koo chair ov',      targets: ['koo chair ov', 'ku chair ov', 'koo cher ov', 'kucherov', 'koo cheh rof'], difficulty: 'hard',  wiki: 'Nikita_Kucherov',                        fact: 'Won the Hart Trophy as NHL MVP in 2018-19 after recording 128 points — the most since Mario Lemieux in 1995-96.' },
  { firstName: 'Igor',       lastName: 'Shesterkin',     team: 'New York Rangers',       phonetic: 'shes-TER-kin',     tts: 'shes ter kin',      targets: ['shes ter kin', 'shesterkin', 'shes tur kin', 'shesterkeen'],              difficulty: 'hard',  wiki: 'Igor_Shesterkin',                        fact: 'Won the Vezina Trophy as the NHL\'s best goaltender in the 2021-22 season.' },
];

// ── Config ─────────────────────────────────────────────────────────────────────
const params      = new URLSearchParams(window.location.search);
const isEmbed     = params.has('embed');
const roundCount  = Math.min(PLAYERS.length, Math.max(1, parseInt(params.get('count') || '10', 10)));
const theme       = params.get('theme') || 'dark';

if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light');
if (isEmbed)          document.documentElement.setAttribute('data-embed', '');

// ── State ──────────────────────────────────────────────────────────────────────
const state = {
  phase: 'start',   // start | question | recording | processing | result | complete
  players: [],
  currentIndex: 0,
  scores: [],
  transcript: '',
  hintShown: false,
};

// ── Jaro-Winkler similarity ────────────────────────────────────────────────────
function jaro(a, b) {
  if (a === b) return 1;
  const na = a.length, nb = b.length;
  if (!na || !nb) return 0;
  const dist = Math.floor(Math.max(na, nb) / 2) - 1;
  const ma = new Array(na).fill(false);
  const mb = new Array(nb).fill(false);
  let matches = 0, trans = 0;
  for (let i = 0; i < na; i++) {
    for (let j = Math.max(0, i - dist); j < Math.min(nb, i + dist + 1); j++) {
      if (!mb[j] && a[i] === b[j]) { ma[i] = mb[j] = true; matches++; break; }
    }
  }
  if (!matches) return 0;
  let k = 0;
  for (let i = 0; i < na; i++) {
    if (!ma[i]) continue;
    while (!mb[k]) k++;
    if (a[i] !== b[k++]) trans++;
  }
  return (matches / na + matches / nb + (matches - trans / 2) / matches) / 3;
}

function jaroWinkler(a, b) {
  const j = jaro(a, b);
  let p = 0;
  for (let i = 0; i < Math.min(4, a.length, b.length) && a[i] === b[i]; i++) p++;
  return j + p * 0.1 * (1 - j);
}

function alphOnly(str) {
  return str.toLowerCase().replace(/[^a-z]/g, '');
}

function scoreAttempt(transcript, targets) {
  const norm = alphOnly(transcript);
  let best = 0;

  for (const t of targets) {
    const s = jaroWinkler(norm, alphOnly(t));
    if (s > best) best = s;
  }

  // Word-level pass: helps when recognition wraps the name in filler words
  const words = transcript.toLowerCase().split(/\s+/).map(alphOnly).filter(Boolean);
  for (const t of targets) {
    for (const tw of t.toLowerCase().split(/\s+/).map(alphOnly).filter(Boolean)) {
      for (const w of words) {
        const s = jaroWinkler(w, tw) * 0.9;
        if (s > best) best = s;
      }
    }
  }

  // Apply a power curve so near-misses score noticeably lower
  return Math.min(100, Math.round(Math.pow(best, 1.5) * 100));
}

function getGrade(score) {
  if (score >= 93) return { emoji: '🎯', label: 'Hat Trick!', cls: 'a' };
  if (score >= 82) return { emoji: '🏒', label: 'Goal!',      cls: 'b' };
  if (score >= 68) return { emoji: '👊', label: 'Assist!',    cls: 'c' };
  if (score >= 50) return { emoji: '🥅', label: 'On Net',     cls: 'd' };
  return            { emoji: '😬', label: 'Wide Shot',         cls: 'f' };
}

// ── Wikipedia photo fetch ──────────────────────────────────────────────────────
const photoCache = {};

async function fetchWikiPhoto(title) {
  if (photoCache[title] !== undefined) return photoCache[title];
  try {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`);
    if (!res.ok) { photoCache[title] = null; return null; }
    const data = await res.json();
    let url = data.thumbnail?.source || null;
    if (url) url = url.replace(/\/\d+px-/, '/320px-');
    photoCache[title] = url;
    return url;
  } catch { photoCache[title] = null; return null; }
}

// ── Speech ─────────────────────────────────────────────────────────────────────
function hasSpeechRecognition() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function makeSR() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const r = new SR();
  r.lang = 'en-US';
  r.interimResults = false;
  r.maxAlternatives = 5;
  r.continuous = false;
  return r;
}

function speakTTS(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = 0.82;
  window.speechSynthesis.speak(u);
}

// ── Toast ──────────────────────────────────────────────────────────────────────
let toastTimer = null;
function showToast(msg, ms = 2800) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), ms);
}

// ── Embed events ───────────────────────────────────────────────────────────────
function emit(type, detail) {
  window.dispatchEvent(new CustomEvent('pucknounce:' + type, { detail }));
  if (window.parent !== window) {
    window.parent.postMessage({ type: 'pucknounce:' + type, ...detail }, '*');
  }
}

// ── Game logic ─────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startGame() {
  state.players     = shuffle(PLAYERS).slice(0, roundCount);
  state.currentIndex = 0;
  state.scores      = [];
  state.hintShown   = false;
  state.phase       = 'question';
  render();
}

function currentPlayer() {
  return state.players[state.currentIndex];
}

function startRecording() {
  if (!hasSpeechRecognition()) {
    showToast('Voice recognition requires Chrome or Edge.');
    return;
  }

  state.phase = 'recording';
  render();

  const sr = makeSR();

  sr.onresult = (event) => {
    const alts = [];
    for (let i = 0; i < event.results[0].length; i++) {
      alts.push(event.results[0][i].transcript.trim());
    }
    processResult(alts);
  };

  sr.onerror = (event) => {
    if (event.error === 'no-speech') {
      showToast('No speech detected — try again.');
      state.phase = 'question';
      render();
    } else if (event.error === 'not-allowed') {
      showToast('Microphone access denied. Check browser settings.');
      state.phase = 'question';
      render();
    } else if (event.error !== 'aborted') {
      state.phase = 'question';
      render();
    }
  };

  // If recognition ends before onresult fires, return to question
  sr.onend = () => {
    if (state.phase === 'recording') {
      state.phase = 'question';
      render();
    }
  };

  try {
    sr.start();
  } catch (_) {
    state.phase = 'question';
    render();
  }
}

function processResult(alternatives) {
  state.phase = 'processing';
  render();

  const player = currentPlayer();
  let best = 0;
  let bestTranscript = alternatives[0] || '';

  for (const alt of alternatives) {
    const s = scoreAttempt(alt, player.targets);
    if (s > best) { best = s; bestTranscript = alt; }
  }

  state.transcript = bestTranscript;
  setTimeout(() => showResult(best), 400);
}

function showResult(score) {
  const player = currentPlayer();
  state.scores.push({ player, score });
  state.phase = 'result';
  render();
  emit('score', { player: player.lastName, score, phonetic: player.phonetic });
}

function nextPlayer() {
  state.currentIndex++;
  if (state.currentIndex >= state.players.length) {
    state.phase = 'complete';
  } else {
    state.phase = 'question';
    state.hintShown = false;
  }
  render();
}

// ── Rendering ──────────────────────────────────────────────────────────────────
const app = document.getElementById('app');

function render() {
  switch (state.phase) {
    case 'start':      return renderStart();
    case 'question':   return renderQuestion();
    case 'recording':  return renderRecording();
    case 'processing': return renderProcessing();
    case 'result':     return renderResult();
    case 'complete':   return renderComplete();
  }
}

function renderStart() {
  const unsupported = !hasSpeechRecognition()
    ? `<div class="unsupported-banner">⚠️ Voice recognition requires Chrome or Edge. Safari has limited support.</div>`
    : '';

  app.innerHTML = `
    <div class="screen screen-start">
      ${!isEmbed ? `<div class="logo">🏒 PuckNounce</div>` : ''}
      <div class="start-card">
        <h1>Can you pronounce it?</h1>
        <p class="subtitle">${roundCount} real NHL player last names. Record your best attempt and get graded.</p>
        <button class="btn btn-primary btn-lg" id="btn-start">Start Game</button>
        <p class="mic-note">🎤 Microphone required</p>
      </div>
      ${unsupported}
    </div>
  `;

  document.getElementById('btn-start').addEventListener('click', startGame);
}

function renderQuestion() {
  const p = currentPlayer();
  const done = state.currentIndex;
  const total = state.players.length;
  const diffCls = p.difficulty; // easy | medium | hard

  app.innerHTML = `
    <div class="screen screen-question">
      <div class="progress-wrap">
        <div class="progress-track"><div class="progress-fill" style="width:${(done / total) * 100}%"></div></div>
        <div class="progress-label">${done + 1} of ${total}</div>
      </div>

      <div class="player-card">
        <div class="diff-badge diff-${diffCls}">${p.difficulty}</div>
        <div class="player-name">${p.lastName.toUpperCase()}</div>
        <div class="hint-zone">
          ${state.hintShown
            ? `<div class="phonetic-reveal">${p.phonetic}</div>`
            : `<button class="btn btn-ghost btn-sm" id="btn-hint">? Hint</button>`
          }
        </div>
      </div>

      <button class="btn btn-record" id="btn-record" aria-label="Record pronunciation">
        <span>🎤</span><span>Tap to Record</span>
      </button>
    </div>
  `;

  document.getElementById('btn-record').addEventListener('click', startRecording);
  if (!state.hintShown) {
    document.getElementById('btn-hint').addEventListener('click', () => {
      state.hintShown = true;
      render();
    });
  }
}

function renderRecording() {
  const p = currentPlayer();
  app.innerHTML = `
    <div class="screen screen-recording">
      <div class="player-name-dim">${p.lastName.toUpperCase()}</div>
      <div class="recording-ring-wrap">
        <div class="ring"></div>
        <div class="ring"></div>
        <div class="ring"></div>
        <div class="mic-core">🎤</div>
      </div>
      <p class="screen-label">Listening…</p>
    </div>
  `;
}

function renderProcessing() {
  const p = currentPlayer();
  app.innerHTML = `
    <div class="screen screen-processing">
      <div class="player-name-dim">${p.lastName.toUpperCase()}</div>
      <div class="spinner"></div>
      <p class="screen-label">Judging…</p>
    </div>
  `;
}

function renderResult() {
  const { player: p, score } = state.scores[state.scores.length - 1];
  const grade   = getGrade(score);
  const isLast  = state.currentIndex >= state.players.length - 1;

  app.innerHTML = `
    <div class="screen screen-result">
      <div class="player-hero">
        <div class="player-photo-wrap">
          <div class="player-photo-placeholder" id="photo-placeholder">🏒</div>
          <img id="player-photo" class="player-photo" alt="${p.firstName} ${p.lastName}" />
        </div>
        <div class="result-last">${p.lastName}</div>
        <div class="result-full">${p.firstName} ${p.lastName} · ${p.team}</div>
      </div>

      <div class="score-card grade-${grade.cls}">
        <div class="score-num" id="score-num">0</div>
        <div class="score-pct-label">%</div>
        <div class="grade-label">${grade.emoji} ${grade.label}</div>
      </div>

      <div class="result-meta">
        <div class="meta-row">
          <span class="meta-key">Pronunciation</span>
          <span class="meta-val phonetic">${p.phonetic}</span>
        </div>
        ${state.transcript ? `
        <div class="meta-row">
          <span class="meta-key">You said</span>
          <span class="meta-val said">"${state.transcript}"</span>
        </div>` : ''}
      </div>

      ${p.fact ? `<div class="fact-card">💡 ${p.fact}</div>` : ''}

      <div class="result-actions">
        <button class="btn btn-ghost btn-sm" id="btn-hear">🔊 Hear it</button>
        <button class="btn btn-primary" id="btn-next">${isLast ? 'See Results' : 'Next →'}</button>
      </div>
    </div>
  `;

  animateCounter('score-num', score);
  document.getElementById('btn-hear').addEventListener('click', () => speakTTS(p.tts));
  document.getElementById('btn-next').addEventListener('click', nextPlayer);

  if (p.wiki) {
    fetchWikiPhoto(p.wiki).then(url => {
      const img = document.getElementById('player-photo');
      const placeholder = document.getElementById('photo-placeholder');
      if (img && url) {
        img.src = url;
        img.onload = () => {
          img.style.display = 'block';
          if (placeholder) placeholder.style.display = 'none';
        };
      }
    });
  }
}

function animateCounter(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  let cur = 0;
  const step = Math.max(1, Math.ceil(target / 28));
  const iv = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = cur;
    if (cur >= target) clearInterval(iv);
  }, 28);
}

function renderComplete() {
  const total = state.scores.length;
  const avg   = Math.round(state.scores.reduce((s, r) => s + r.score, 0) / total);
  const grade = getGrade(avg);

  const rows = state.scores.map(({ player, score }) => {
    const g = getGrade(score);
    return `
      <div class="breakdown-row">
        <span class="bd-name">${player.lastName}</span>
        <span class="bd-score grade-${g.cls}">${score}%</span>
      </div>`;
  }).join('');

  app.innerHTML = `
    <div class="screen screen-complete">
      ${!isEmbed ? `<div class="logo logo-small">🏒 PuckNounce</div>` : ''}
      <div class="final-card grade-${grade.cls}">
        <div class="final-num">${avg}%</div>
        <div class="final-grade">${grade.emoji} ${grade.label}</div>
      </div>

      <div class="breakdown">${rows}</div>

      <div class="complete-actions">
        <button class="btn btn-ghost" id="btn-share">📋 Copy Score</button>
        <button class="btn btn-primary" id="btn-again">Play Again</button>
      </div>
    </div>
  `;

  document.getElementById('btn-again').addEventListener('click', () => {
    state.phase = 'start';
    render();
  });

  document.getElementById('btn-share').addEventListener('click', () => {
    const url = window.location.href.split('?')[0];
    const text = `PuckNounce: ${avg}% (${grade.label}) — ${total} NHL names\n${url}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        document.getElementById('btn-share').textContent = '✅ Copied!';
      });
    } else {
      showToast('Copy not available in this context.');
    }
  });

  emit('complete', { avg, scores: state.scores.map(s => ({ name: s.player.lastName, score: s.score })) });
}

// ── Init ───────────────────────────────────────────────────────────────────────
render();

// ── Embed API ──────────────────────────────────────────────────────────────────
// Usage:  PuckNounce.start()
//         PuckNounce.on('score', ({ player, score }) => …)
//         PuckNounce.on('complete', ({ avg, scores }) => …)
window.PuckNounce = {
  start: startGame,
  on: (type, cb) => window.addEventListener('pucknounce:' + type, e => cb(e.detail)),
};

})();
