const STORAGE_KEYS = {
  myList: 'streamflix-my-list',
  recent: 'streamflix-recent-views',
  profile: 'streamflix-profile',
  introSeen: 'streamflix-intro-seen'
};

const PORTRAIT_MEDIA_QUERY = '((max-width: 767px) and (orientation: portrait)), (max-aspect-ratio: 4/5)';

const catalog = [
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    type: 'tv',
    year: 2016,
    runtime: '65m',
    formatLabel: '5 Seasons',
    rating: 8.7,
    maturity: 'TV-14',
    quality: '4K HDR',
    audio: 'Spatial Audio • 5.1',
    award: '#1 in TV Shows',
    match: 99,
    genres: ['Sci-Fi', 'Horror', 'Drama'],
    moods: ['Ominous', 'Nostalgic', 'Suspenseful'],
    director: 'The Duffer Brothers',
    overview:
      'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/595/1489169.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/70/175852.jpg',
    fallbackPoster: 'images/stranger-things.PNG',
    cast: ['Millie Bobby Brown', 'Finn Wolfhard', 'Winona Ryder', 'David Harbour'],
    trailerId: 'b9EkMc79ZSU',
    tags: ['featured', 'trending', 'topten', 'scifi'],
    featured: true,
    kidsSafe: true
  },
  {
    id: 'squid-game',
    title: 'Squid Game',
    type: 'tv',
    year: 2021,
    runtime: '59m',
    formatLabel: '3 Seasons',
    rating: 8.0,
    maturity: 'TV-MA',
    quality: '4K Dolby Vision',
    audio: 'Korean • English 5.1',
    award: 'Emmy Winner',
    match: 98,
    genres: ['Thriller', 'Mystery', 'Drama'],
    moods: ['Intense', 'Gritty', 'Psychological'],
    director: 'Hwang Dong-hyuk',
    overview:
      'Hundreds of cash-strapped players accept a strange invitation to compete in children\'s games. Inside, a tempting prize awaits — with deadly high stakes.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/576/1440521.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/352/881314.jpg',
    fallbackPoster: 'images/as-you-stood-by.PNG',
    cast: ['Lee Jung-jae', 'Wi Ha-joon', 'Lee Byung-hun', 'Park Hae-soo'],
    trailerId: 'oqxAJKy0ii4',
    tags: ['featured', 'trending', 'topten', 'thriller'],
    featured: true,
    kidsSafe: false
  },
  {
    id: 'witcher',
    title: 'The Witcher',
    type: 'tv',
    year: 2019,
    runtime: '57m',
    formatLabel: '4 Seasons',
    rating: 8.0,
    maturity: 'TV-MA',
    quality: '4K Dolby Vision',
    audio: 'Dolby Atmos • 5.1',
    award: 'Top 10 Global',
    match: 97,
    genres: ['Fantasy', 'Action', 'Drama'],
    moods: ['Epic', 'Dark', 'Gritty'],
    director: 'Lauren Schmidt Hissrich',
    overview:
      'Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/594/1486674.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/174/436259.jpg',
    fallbackPoster: 'images/witcher-s4.PNG',
    cast: ['Henry Cavill', 'Anya Chalotra', 'Freya Allan', 'Liam Hemsworth'],
    trailerId: 'ndl1W4ltcmg',
    tags: ['featured', 'trending', 'topten', 'fantasy', 'action'],
    featured: true,
    kidsSafe: false
  },
  {
    id: 'dune-part-two',
    title: 'Dune: Part Two',
    type: 'movie',
    year: 2024,
    runtime: '2h 46m',
    formatLabel: 'Feature Film',
    rating: 8.5,
    maturity: 'PG-13',
    quality: '4K IMAX HDR',
    audio: 'Dolby Atmos • 5.1',
    award: 'Oscar Winner',
    match: 98,
    genres: ['Sci-Fi', 'Adventure', 'Action'],
    moods: ['Visually Stunning', 'Epic', 'Cerebral'],
    director: 'Denis Villeneuve',
    overview:
      'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
    poster: 'https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/Way9Dexny3w/maxresdefault.jpg',
    fallbackPoster: 'images/the-killer.PNG',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson', 'Javier Bardem'],
    trailerId: 'Way9Dexny3w',
    tags: ['featured', 'trending', 'topten', 'new', 'scifi'],
    featured: true,
    kidsSafe: true
  },
  {
    id: 'wednesday',
    title: 'Wednesday',
    type: 'tv',
    year: 2022,
    runtime: '54m',
    formatLabel: '2 Seasons',
    rating: 8.1,
    maturity: 'TV-14',
    quality: '4K Dolby Vision',
    audio: 'Spatial Audio • 5.1',
    award: 'Top 10 Global',
    match: 96,
    genres: ['Mystery', 'Comedy', 'Fantasy'],
    moods: ['Quirky', 'Deadpan', 'Gothic'],
    director: 'Tim Burton & Alfred Gough',
    overview:
      'Smart, sarcastic, and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/586/1466410.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/423/1059627.jpg',
    fallbackPoster: 'images/wednesday-s2.PNG',
    cast: ['Jenna Ortega', 'Emma Myers', 'Hunter Doohan', 'Catherine Zeta-Jones'],
    trailerId: 'Di310WS8zLk',
    tags: ['featured', 'trending', 'topten', 'mystery', 'new'],
    featured: true,
    kidsSafe: true
  },
  {
    id: 'arcane',
    title: 'Arcane',
    type: 'tv',
    year: 2021,
    runtime: '41m',
    formatLabel: '2 Seasons',
    rating: 9.0,
    maturity: 'TV-14',
    quality: '4K HDR',
    audio: 'Dolby Atmos • 5.1',
    award: 'Emmy Winner',
    match: 99,
    genres: ['Action', 'Adventure', 'Fantasy'],
    moods: ['Visually Bold', 'Emotional', 'Steampunk'],
    director: 'Christian Linke & Alex Yee',
    overview:
      'Set in utopian Piltover and the oppressed underground of Zaun, two iconic League champions fight on opposite sides of a war over magic and power.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/536/1340287.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/314/785517.jpg',
    fallbackPoster: 'images/witcher-blood-origin.PNG',
    cast: ['Hailee Steinfeld', 'Ella Purnell', 'Kevin Alejandro', 'Harry Lloyd'],
    trailerId: 'fXmAurh012s',
    tags: ['trending', 'topten', 'fantasy', 'action'],
    featured: false,
    kidsSafe: true
  },
  {
    id: 'dark',
    title: 'Dark',
    type: 'tv',
    year: 2017,
    runtime: '56m',
    formatLabel: '3 Seasons',
    rating: 8.7,
    maturity: 'TV-MA',
    quality: '4K UHD',
    audio: 'German • English 5.1',
    award: 'Critics\' Pick',
    match: 97,
    genres: ['Sci-Fi', 'Mystery', 'Thriller'],
    moods: ['Mind-Bending', 'Cerebral', 'Atmospheric'],
    director: 'Baran bo Odar & Jantje Friese',
    overview:
      'A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/504/1262352.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/219/547866.jpg',
    fallbackPoster: 'images/1899.PNG',
    cast: ['Louis Hofmann', 'Karoline Eichhorn', 'Lisa Vicari', 'Maja Schöne'],
    trailerId: 'rrwycJ08PSA',
    tags: ['topten', 'scifi', 'mystery'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'money-heist',
    title: 'Money Heist',
    type: 'tv',
    year: 2017,
    runtime: '60m',
    formatLabel: '5 Parts',
    rating: 8.2,
    maturity: 'TV-MA',
    quality: '4K UHD',
    audio: 'Spanish • English 5.1',
    award: 'Global Hit',
    match: 96,
    genres: ['Crime', 'Action', 'Thriller'],
    moods: ['High-Stakes', 'Clever', 'Adrenaline'],
    director: 'Álex Pina',
    overview:
      'An enigmatic mastermind known as The Professor recruits eight thieves to carry out an audacious heist on the Royal Mint of Spain.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/376/940830.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/209/523445.jpg',
    fallbackPoster: 'images/takers.PNG',
    cast: ['Úrsula Corberó', 'Álvaro Morte', 'Pedro Alonso', 'Jaime Lorente'],
    trailerId: '_InqQJRqGW4',
    tags: ['trending', 'topten', 'crime'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'breaking-bad',
    title: 'Breaking Bad',
    type: 'tv',
    year: 2008,
    runtime: '49m',
    formatLabel: '5 Seasons',
    rating: 9.5,
    maturity: 'TV-MA',
    quality: '4K UHD',
    audio: 'English • 5.1',
    award: '16× Emmy Winner',
    match: 99,
    genres: ['Crime', 'Drama', 'Thriller'],
    moods: ['Gritty', 'Suspenseful', 'Masterpiece'],
    director: 'Vince Gilligan',
    overview:
      'A chemistry teacher diagnosed with terminal cancer teams up with a former student to manufacture and sell crystal meth to secure his family\'s future.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/219/547904.jpg',
    fallbackPoster: 'images/the-killer.PNG',
    cast: ['Bryan Cranston', 'Aaron Paul', 'Anna Gunn', 'Dean Norris'],
    trailerId: 'HhesaQXLuRY',
    tags: ['topten', 'crime', 'drama'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'black-mirror',
    title: 'Black Mirror',
    type: 'tv',
    year: 2011,
    runtime: '62m',
    formatLabel: '7 Seasons',
    rating: 8.7,
    maturity: 'TV-MA',
    quality: '4K HDR',
    audio: 'Dolby Atmos • 5.1',
    award: 'Emmy Winner',
    match: 94,
    genres: ['Sci-Fi', 'Thriller', 'Drama'],
    moods: ['Dystopian', 'Provocative', 'Unsettling'],
    director: 'Charlie Brooker',
    overview:
      'An anthology series exploring a twisted, high-tech multiverse where humanity\'s greatest innovations and darkest instincts collide.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/564/1411764.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/202/505185.jpg',
    fallbackPoster: 'images/1899.PNG',
    cast: ['Cristin Milioti', 'Jesse Plemons', 'Anjana Vasan', 'Bryce Dallas Howard'],
    trailerId: 'Mx1NzA9z708',
    tags: ['scifi', 'thriller'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'cyberpunk-edgerunners',
    title: 'Cyberpunk: Edgerunners',
    type: 'tv',
    year: 2022,
    runtime: '26m',
    formatLabel: 'Limited Series',
    rating: 8.3,
    maturity: 'TV-MA',
    quality: '4K HDR',
    audio: 'Japanese • English 5.1',
    award: 'Anime of the Year',
    match: 95,
    genres: ['Sci-Fi', 'Action', 'Adventure'],
    moods: ['Neon', 'Kinetic', 'Tragic'],
    director: 'Hiroyuki Imaishi',
    overview:
      'In a dystopia overrun by corruption and cybernetic implants, a talented but reckless street kid strives to become an outlaw mercenary.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/498/1246519.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/421/1054921.jpg',
    fallbackPoster: 'images/witcher-s4.PNG',
    cast: ['Zach Aguilar', 'Emi Lo', 'Kenjiro Tsuda', 'Aoi Yūki'],
    trailerId: 'JtqIas3bYhg',
    tags: ['scifi', 'action'],
    featured: false,
    kidsSafe: false
  },
  {
    id: '1899',
    title: '1899',
    type: 'tv',
    year: 2022,
    runtime: '55m',
    formatLabel: '1 Season',
    rating: 7.3,
    maturity: 'TV-MA',
    quality: '4K Dolby Vision',
    audio: 'Multilingual • 5.1',
    award: 'Mystery Hit',
    match: 91,
    genres: ['Mystery', 'Horror', 'Drama'],
    moods: ['Enigmatic', 'Claustrophobic', 'Eerie'],
    director: 'Baran bo Odar & Jantje Friese',
    overview:
      'Multinational immigrants traveling from the old continent to the new encounter a nightmarish riddle aboard a second ship adrift on the open sea.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/422/1055108.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/430/1076968.jpg',
    fallbackPoster: 'images/1899.PNG',
    cast: ['Emily Beecham', 'Aneurin Barnard', 'Andreas Pietschmann', 'Miguel Bernardeau'],
    trailerId: 'ulOOON_KYHs',
    tags: ['mystery', 'horror'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'the-killer',
    title: 'The Killer',
    type: 'movie',
    year: 2023,
    runtime: '1h 58m',
    formatLabel: 'Feature Film',
    rating: 6.8,
    maturity: 'R',
    quality: '4K Dolby Vision',
    audio: 'Dolby Atmos • 5.1',
    award: 'Fincher Thriller',
    match: 93,
    genres: ['Crime', 'Thriller', 'Action'],
    moods: ['Methodical', 'Slick', 'Neo-Noir'],
    director: 'David Fincher',
    overview:
      'After a fateful near-miss, a cold and methodical assassin battles his employers — and himself — on an international manhunt he insists isn\'t personal.',
    poster: 'https://m.media-amazon.com/images/M/MV5BYzU2MTlkMTctNWI3MC00ODUzLTlmYzQtMzZjYjVmMmYwZGU0XkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/5S7FR_HCg9g/maxresdefault.jpg',
    fallbackPoster: 'images/the-killer.PNG',
    cast: ['Michael Fassbender', 'Tilda Swinton', 'Charles Parnell', 'Arliss Howard'],
    trailerId: '5S7FR_HCg9g',
    tags: ['topten', 'crime', 'thriller'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'rebel-ridge',
    title: 'Rebel Ridge',
    type: 'movie',
    year: 2024,
    runtime: '2h 11m',
    formatLabel: 'Feature Film',
    rating: 6.8,
    maturity: 'R',
    quality: '4K Dolby Vision',
    audio: 'Dolby Atmos • 5.1',
    award: '#1 Movie Hit',
    match: 94,
    genres: ['Action', 'Crime', 'Thriller'],
    moods: ['Taut', 'Explosive', 'Gritty'],
    director: 'Jeremy Saulnier',
    overview:
      'A former Marine confronts corruption in a small town when local law enforcement unjustly seizes the bag of cash he needs to post his cousin\'s bail.',
    poster: 'https://m.media-amazon.com/images/M/MV5BYTE4ZDE5ZTktZWZkMC00MGY4LWFkZDUtZTc5YWU3NzM2YmM3XkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/gF3gZicntIw/maxresdefault.jpg',
    fallbackPoster: 'images/lost-bullet-2.PNG',
    cast: ['Aaron Pierre', 'Don Johnson', 'AnnaSophia Robb', 'James Cromwell'],
    trailerId: 'gF3gZicntIw',
    tags: ['trending', 'new', 'action', 'crime'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'extraction-2',
    title: 'Extraction 2',
    type: 'movie',
    year: 2023,
    runtime: '2h 03m',
    formatLabel: 'Feature Film',
    rating: 7.0,
    maturity: 'R',
    quality: '4K Dolby Vision',
    audio: 'Dolby Atmos • 5.1',
    award: 'Action Blockbuster',
    match: 95,
    genres: ['Action', 'Thriller'],
    moods: ['Relentless', 'Adrenaline', 'Explosive'],
    director: 'Sam Hargrave',
    overview:
      'Back from the brink of death, highly skilled commando Tyler Rake takes on another dangerous mission: saving the imprisoned family of a ruthless gangster.',
    poster: 'https://m.media-amazon.com/images/M/MV5BZGQwNDdhODAtY2Y0Ni00YzFhLTk1OGUtY2RkMDAzNzBmZjAxXkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/Y274jZs5s7s/maxresdefault.jpg',
    fallbackPoster: 'images/lost-bullet-2.PNG',
    cast: ['Chris Hemsworth', 'Golshifteh Farahani', 'Adam Bessa', 'Idris Elba'],
    trailerId: 'Y274jZs5s7s',
    tags: ['trending', 'action', 'thriller'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'glass-onion',
    title: 'Glass Onion',
    type: 'movie',
    year: 2022,
    runtime: '2h 19m',
    formatLabel: 'Feature Film',
    rating: 7.1,
    maturity: 'PG-13',
    quality: '4K Dolby Vision',
    audio: 'Dolby Atmos • 5.1',
    award: 'Oscar Nominee',
    match: 92,
    genres: ['Mystery', 'Comedy', 'Crime'],
    moods: ['Witty', 'Clever', 'Twisty'],
    director: 'Rian Johnson',
    overview:
      'Tech billionaire Miles Bron invites his friends for a getaway on his private Greek island. When someone turns up dead, Detective Benoit Blanc is on the case.',
    poster: 'https://m.media-amazon.com/images/M/MV5BMzI2ZDYxZTEtMzVlOC00OTUyLTgyNTAtYWFhNmRhZjAzZWE1XkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/gj5ibYSz8C0/maxresdefault.jpg',
    fallbackPoster: 'images/takers.PNG',
    cast: ['Daniel Craig', 'Edward Norton', 'Janelle Monáe', 'Kathryn Hahn'],
    trailerId: 'gj5ibYSz8C0',
    tags: ['mystery', 'comedy'],
    featured: false,
    kidsSafe: true
  },
  {
    id: 'until-dawn',
    title: 'Until Dawn',
    type: 'movie',
    year: 2025,
    runtime: '1h 34m',
    formatLabel: 'Feature Film',
    rating: 6.2,
    maturity: 'R',
    quality: '4K HDR',
    audio: 'Dolby Atmos • 5.1',
    award: '2025 Release',
    match: 89,
    genres: ['Horror', 'Mystery', 'Thriller'],
    moods: ['Terrifying', 'Relentless', 'Time-Loop'],
    director: 'David F. Sandberg',
    overview:
      'Trapped in a deadly time loop at a remote mountain valley, a group of friends must survive escalating nightmares until sunrise.',
    poster: 'https://m.media-amazon.com/images/M/MV5BZWU4NDY0ODktOGI3OC00NWE1LWIwYmQtNmJiZWU3NmZlMDhkXkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/2b3vBaINZ7w/maxresdefault.jpg',
    fallbackPoster: 'images/until-dawn.PNG',
    cast: ['Ella Rubin', 'Michael Cimino', 'Odessa A\'zion', 'Peter Stormare'],
    trailerId: '2b3vBaINZ7w',
    tags: ['new', 'horror', 'thriller'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'as-you-stood-by',
    title: 'As You Stood By',
    type: 'tv',
    year: 2025,
    runtime: '62m',
    formatLabel: 'Limited Series',
    rating: 7.8,
    maturity: 'TV-MA',
    quality: '4K HDR',
    audio: 'Korean • English 5.1',
    award: 'New K-Drama',
    match: 93,
    genres: ['Crime', 'Drama', 'Thriller'],
    moods: ['Emotional', 'Tense', 'Noir'],
    director: 'Lee Jeong-lim',
    overview:
      'When two women plot to end an abusive marriage through murder, an unexpected visitor arrives — threatening to shatter everything they carefully planned.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/597/1493683.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/575/1437823.jpg',
    fallbackPoster: 'images/as-you-stood-by.PNG',
    cast: ['Jeon So-nee', 'Lee Yoo-mi', 'Jang Seung-jo', 'Lee Moo-saeng'],
    trailerId: 'ZYflvue1yIE',
    tags: ['new', 'drama', 'thriller'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'almost-cops',
    title: 'Almost Cops',
    type: 'movie',
    year: 2025,
    runtime: '1h 35m',
    formatLabel: 'Feature Film',
    rating: 6.7,
    maturity: 'TV-14',
    quality: '4K HDR',
    audio: 'Dutch • English 5.1',
    award: '2025 Comedy',
    match: 88,
    genres: ['Comedy', 'Action', 'Crime'],
    moods: ['Chaotic', 'Buddy-Cop', 'Funny'],
    director: 'Gonzalo Fernandez Carmona',
    overview:
      'An overeager community officer and a reckless demoted detective are forced to team up on the streets of Rotterdam to solve a personal murder case.',
    poster: 'https://m.media-amazon.com/images/M/MV5BYmY4ZTNjOTItODJkMy00MTFjLTgwNGItZTk1ZjQyMjYxMWRiXkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/QsMBhTskZC8/maxresdefault.jpg',
    fallbackPoster: 'images/almost-cops.PNG',
    cast: ['Jandino Asporaat', 'Werner Kolf', 'Florence Vos Weeda', 'Ferdi Stofmeel'],
    trailerId: 'QsMBhTskZC8',
    tags: ['new', 'comedy', 'action'],
    featured: false,
    kidsSafe: true
  },
  {
    id: 'lost-bullet-2',
    title: 'Lost Bullet 2',
    type: 'movie',
    year: 2022,
    runtime: '1h 40m',
    formatLabel: 'Feature Film',
    rating: 6.4,
    maturity: 'TV-MA',
    quality: '4K UHD',
    audio: 'French • English 5.1',
    award: 'High-Speed Action',
    match: 90,
    genres: ['Action', 'Crime', 'Thriller'],
    moods: ['Fast-Paced', 'Gritty', 'Revenge'],
    director: 'Guillaume Pierret',
    overview:
      'Having cleared his name, genius mechanic Lino has only one goal in mind: getting revenge on the corrupt cops who killed his brother and mentor.',
    poster: 'https://m.media-amazon.com/images/M/MV5BMGIzY2RhMDQtMGZiMi00N2I3LTlmYWItNWIxMzA3M2ExNTZlXkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/_Vw3Nur4YDo/maxresdefault.jpg',
    fallbackPoster: 'images/lost-bullet-2.PNG',
    cast: ['Alban Lenoir', 'Stéfi Celma', 'Pascale Arbillot', 'Nicolas Duvauchelle'],
    trailerId: '_Vw3Nur4YDo',
    tags: ['action', 'crime'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'red-notice',
    title: 'Red Notice',
    type: 'movie',
    year: 2021,
    runtime: '1h 58m',
    formatLabel: 'Feature Film',
    rating: 6.3,
    maturity: 'PG-13',
    quality: '4K Dolby Vision',
    audio: 'Dolby Atmos • 5.1',
    award: 'Fan Favorite',
    match: 91,
    genres: ['Action', 'Comedy', 'Crime'],
    moods: ['Fun', 'Globetrotting', 'Heist'],
    director: 'Rawson Marshall Thurber',
    overview:
      'An Interpol-issued Red Notice brings together an FBI profiler and two rival art thieves in a globe-trotting heist filled with double-crosses.',
    poster: 'https://m.media-amazon.com/images/M/MV5BOGNjNGQ3MmItYTM5NS00NjBiLWI0ZTItZDE5ZjQyNjg3ODBjXkEyXkFqcGc@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/Pj0wz7zu3Ms/maxresdefault.jpg',
    fallbackPoster: 'images/takers.PNG',
    cast: ['Dwayne Johnson', 'Ryan Reynolds', 'Gal Gadot', 'Ritu Arya'],
    trailerId: 'Pj0wz7zu3Ms',
    tags: ['action', 'comedy'],
    featured: false,
    kidsSafe: true
  },
  {
    id: 'takers',
    title: 'Takers',
    type: 'movie',
    year: 2010,
    runtime: '1h 47m',
    formatLabel: 'Feature Film',
    rating: 6.2,
    maturity: 'PG-13',
    quality: 'HD',
    audio: 'English • 5.1',
    award: 'Heist Classic',
    match: 87,
    genres: ['Action', 'Crime', 'Thriller'],
    moods: ['Stylish', 'Suspenseful', 'Heist'],
    director: 'John Luessenhop',
    overview:
      'A sleek crew of bank robbers pulls off clockwork heists until a former partner lures them into one last $25 million armored-car job.',
    poster: 'https://m.media-amazon.com/images/M/MV5BMTg4ODg5NzkzNl5BMl5BanBnXkFtZTcwNzAyODM5Mw@@._V1_FMjpg_UX800_.jpg',
    backdrop: 'https://i.ytimg.com/vi/0DItbZIVKhk/maxresdefault.jpg',
    fallbackPoster: 'images/takers.PNG',
    cast: ['Idris Elba', 'Paul Walker', 'Matt Dillon', 'Hayden Christensen'],
    trailerId: '0DItbZIVKhk',
    tags: ['action', 'crime'],
    featured: false,
    kidsSafe: true
  },
  {
    id: 'blood-origin',
    title: 'The Witcher: Blood Origin',
    type: 'tv',
    year: 2022,
    runtime: '52m',
    formatLabel: 'Limited Series',
    rating: 5.4,
    maturity: 'TV-MA',
    quality: '4K Dolby Vision',
    audio: 'Dolby Atmos • 5.1',
    award: 'Prequel Event',
    match: 85,
    genres: ['Fantasy', 'Action', 'Adventure'],
    moods: ['Mythic', 'Swordplay', 'Epic'],
    director: 'Declan de Barra',
    overview:
      'In an elven world 1,200 years before Geralt of Rivia, the worlds of monsters, men, and elves merge — and the very first Witcher arises.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/436/1092234.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/384/960920.jpg',
    fallbackPoster: 'images/witcher-blood-origin.PNG',
    cast: ['Sophia Brown', 'Michelle Yeoh', 'Laurence O\'Fuarain', 'Mirren Mack'],
    trailerId: '6nhwT1vQS68',
    tags: ['fantasy', 'action'],
    featured: false,
    kidsSafe: false
  },
  {
    id: 'letter-for-the-king',
    title: 'The Letter for the King',
    type: 'tv',
    year: 2020,
    runtime: '47m',
    formatLabel: '1 Season',
    rating: 6.6,
    maturity: 'TV-PG',
    quality: '4K HDR',
    audio: 'English • 5.1',
    award: 'Family Quest',
    match: 86,
    genres: ['Fantasy', 'Adventure', 'Drama'],
    moods: ['Adventurous', 'Chivalric', 'Youthful'],
    director: 'Will Davies',
    overview:
      'A young knight-in-training embarks on an epic quest across three kingdoms to deliver a secret letter that could prevent a war.',
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/242/605078.jpg',
    backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/247/617893.jpg',
    fallbackPoster: 'images/letter-for-the-king.PNG',
    cast: ['Amir Wilson', 'Ruby Ashbourne Serkis', 'Thaddea Graham', 'Gijs Blom'],
    trailerId: 'DcSuK7-ICGw',
    tags: ['fantasy', 'adventure'],
    featured: false,
    kidsSafe: true
  }
];

const state = {
  heroIndex: 0,
  myList: loadStorage(STORAGE_KEYS.myList, ['stranger-things', 'dune-part-two']),
  recentViews: loadStorage(STORAGE_KEYS.recent, []),
  profile: localStorage.getItem(STORAGE_KEYS.profile) || 'Usama',
  searchFilter: 'all',
  genreFilter: 'all',
  activeView: 'home',
  currentModalItemId: null,
  currentTrailerId: null
};

const ui = {
  introSplash: document.getElementById('intro-splash'),
  replayIntroBtn: document.getElementById('replay-intro-btn'),
  topbar: document.getElementById('topbar'),
  logoButton: document.getElementById('logo-button'),
  inlineSearch: document.getElementById('inline-search'),
  searchToggle: document.getElementById('search-toggle'),
  navbarSearchInput: document.getElementById('navbar-search-input'),
  notifTrigger: document.getElementById('notif-trigger'),
  notifMenu: document.getElementById('notif-menu'),
  notifList: document.getElementById('notif-list'),
  profileTrigger: document.getElementById('profile-trigger'),
  profileMenu: document.getElementById('profile-menu'),
  profileAvatarBadge: document.getElementById('profile-avatar-badge'),
  profileAvatarMenu: document.getElementById('profile-avatar-menu'),
  profileActiveName: document.getElementById('profile-active-name'),
  profileActiveRole: document.getElementById('profile-active-role'),
  clearHistoryBtn: document.getElementById('clear-history-btn'),
  mobileCategoryBar: document.getElementById('mobile-category-bar'),
  heroSection: document.getElementById('hero-section'),
  heroBillboard: document.getElementById('hero-billboard'),
  heroAmbientImage: document.getElementById('hero-ambient-image'),
  heroSourcePortrait: document.getElementById('hero-source-portrait'),
  heroImage: document.getElementById('hero-image'),
  heroTypeLabel: document.getElementById('hero-type-label'),
  heroRankPill: document.getElementById('hero-rank-pill'),
  heroGenre: document.getElementById('hero-genre'),
  heroTitle: document.getElementById('hero-title'),
  heroMeta: document.getElementById('hero-meta'),
  heroDescription: document.getElementById('hero-description'),
  heroCredits: document.getElementById('hero-credits'),
  heroPrev: document.getElementById('hero-prev'),
  heroNext: document.getElementById('hero-next'),
  heroIndicators: document.getElementById('hero-indicators'),
  heroPlayButton: document.getElementById('hero-play-button'),
  heroInfoButton: document.getElementById('hero-info-button'),
  heroListButton: document.getElementById('hero-list-button'),
  contentRows: document.getElementById('content-rows'),
  loadingState: document.getElementById('loading-state'),
  homeView: document.getElementById('home-view'),
  searchView: document.getElementById('search-view'),
  myListView: document.getElementById('my-list-view'),
  searchEyebrow: document.getElementById('search-eyebrow'),
  searchTitle: document.getElementById('search-title'),
  genreFilters: document.getElementById('genre-filters'),
  searchResultsGrid: document.getElementById('search-results-grid'),
  myListGrid: document.getElementById('my-list-grid'),
  myListRecommendationsWrap: document.getElementById('my-list-recommendations-wrap'),
  myListRecommendations: document.getElementById('my-list-recommendations'),
  mobileSearchTrigger: document.getElementById('mobile-search-trigger'),
  searchOverlay: document.getElementById('search-overlay'),
  searchPanelInput: document.getElementById('search-panel-input'),
  searchOverlayLabel: document.getElementById('search-overlay-label'),
  closeSearch: document.getElementById('close-search'),
  closeSearchX: document.getElementById('close-search-x'),
  searchOverlayResults: document.getElementById('search-overlay-results'),
  detailModal: document.getElementById('detail-modal'),
  modalBackdropImage: document.getElementById('modal-backdrop'),
  modalTypeLabel: document.getElementById('modal-type-label'),
  modalAwardPill: document.getElementById('modal-award-pill'),
  modalTitle: document.getElementById('modal-title'),
  modalMeta: document.getElementById('modal-meta'),
  modalMoods: document.getElementById('modal-moods'),
  modalDescription: document.getElementById('modal-description'),
  modalGenres: document.getElementById('modal-genres'),
  modalCast: document.getElementById('modal-cast'),
  modalDirector: document.getElementById('modal-director'),
  modalSpecs: document.getElementById('modal-specs'),
  modalMaturity: document.getElementById('modal-maturity'),
  modalRecommendations: document.getElementById('modal-recommendations'),
  closeDetailModal: document.getElementById('close-detail-modal'),
  modalPlayButton: document.getElementById('modal-play-button'),
  modalListButton: document.getElementById('modal-list-button'),
  trailerModal: document.getElementById('trailer-modal'),
  trailerFrame: document.getElementById('trailer-frame'),
  trailerPlaceholder: document.getElementById('trailer-placeholder'),
  trailerTitle: document.getElementById('trailer-title'),
  trailerEyebrow: document.getElementById('trailer-eyebrow'),
  trailerExternalLink: document.getElementById('trailer-external-link'),
  trailerMeta: document.getElementById('trailer-meta'),
  trailerMoods: document.getElementById('trailer-moods'),
  trailerListButton: document.getElementById('trailer-list-button'),
  trailerInfoButton: document.getElementById('trailer-info-button'),
  trailerOverview: document.getElementById('trailer-overview'),
  trailerCredits: document.getElementById('trailer-credits'),
  trailerRecommendations: document.getElementById('trailer-recommendations'),
  closeTrailerModal: document.getElementById('close-trailer-modal'),
  toastContainer: document.getElementById('toast-container')
};

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function playIntroSplash(force = false) {
  if (!ui.introSplash) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = sessionStorage.getItem(STORAGE_KEYS.introSeen) === '1';

  if (reduced || (seen && !force)) {
    ui.introSplash.classList.add('is-done');
    return;
  }

  ui.introSplash.classList.remove('is-done');
  // Restart CSS animations on replay
  if (force) {
    const clone = ui.introSplash.cloneNode(true);
    ui.introSplash.replaceWith(clone);
    ui.introSplash = clone;
  }

  sessionStorage.setItem(STORAGE_KEYS.introSeen, '1');
  setTimeout(() => {
    ui.introSplash?.classList.add('is-done');
  }, 1650);
}

function getActiveCatalog() {
  if (state.profile === 'Kids') {
    return catalog.filter((item) => item.kidsSafe);
  }
  return catalog;
}

function getFeaturedTitles() {
  const pool = getActiveCatalog();
  const featured = pool.filter((item) => item.featured);
  return featured.length ? featured : pool.slice(0, 4);
}

function getIcon(name) {
  const icons = {
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16v-4M12 8h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 3"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M6 6l12 12"/></svg>',
    bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>'
  };
  return icons[name] || '';
}

function scoreSimilarity(seedItem, candidate) {
  if (seedItem.id === candidate.id) return -1;
  let score = 0;

  const sharedGenres = candidate.genres.filter((g) => seedItem.genres.includes(g)).length;
  score += sharedGenres * 28;

  if (candidate.type === seedItem.type) score += 10;

  const sharedTags = candidate.tags.filter((t) => seedItem.tags.includes(t)).length;
  score += sharedTags * 8;

  const sharedMoods = (candidate.moods || []).filter((m) => (seedItem.moods || []).includes(m)).length;
  score += sharedMoods * 10;

  const sharedCast = candidate.cast.filter((c) => seedItem.cast.includes(c)).length;
  score += sharedCast * 15;

  score += Math.max(0, 10 - Math.abs(candidate.rating - seedItem.rating) * 2);
  if (Math.abs(candidate.year - seedItem.year) <= 3) score += 6;

  return score;
}

function getSimilarTitles(seedItem, limit = 6) {
  const pool = getActiveCatalog();
  return pool
    .filter((entry) => entry.id !== seedItem.id)
    .map((entry) => ({
      item: entry,
      score: scoreSimilarity(seedItem, entry)
    }))
    .sort((a, b) => b.score - a.score || b.item.rating - a.item.rating)
    .slice(0, limit)
    .map(({ item, score }) => ({
      ...item,
      computedMatch: Math.min(99, Math.max(78, Math.round(72 + score * 0.32)))
    }));
}

function getPersonalizedRecommendations(limit = 10) {
  const pool = getActiveCatalog();
  const seedIds = [...new Set([...state.recentViews, ...state.myList])];
  const seedItems = seedIds.map((id) => pool.find((item) => item.id === id)).filter(Boolean);

  if (!seedItems.length) {
    return {
      title: 'Recommended For You',
      subtitle: 'Curated top-rated hits',
      items: [...pool].sort((a, b) => b.match - a.match || b.rating - a.rating).slice(0, limit)
    };
  }

  const primarySeed = seedItems[0];
  const excluded = new Set(state.recentViews.slice(0, 2));

  const ranked = pool
    .filter((candidate) => !excluded.has(candidate.id))
    .map((candidate) => {
      const totalScore = seedItems.reduce((sum, seed, idx) => {
        const weight = idx === 0 ? 1.5 : 0.75;
        return sum + Math.max(0, scoreSimilarity(seed, candidate)) * weight;
      }, 0);
      return { item: candidate, totalScore };
    })
    .sort((a, b) => b.totalScore - a.totalScore || b.item.rating - a.item.rating)
    .slice(0, limit)
    .map((x) => x.item);

  return {
    title: state.recentViews.length ? `Because You Watched ${primarySeed.title}` : 'Recommended For You',
    subtitle: 'Tailored to your taste',
    items: ranked
  };
}

function recordRecentView(itemId) {
  state.recentViews = [itemId, ...state.recentViews.filter((id) => id !== itemId)].slice(0, 8);
  saveStorage(STORAGE_KEYS.recent, state.recentViews);
}

function renderLoadingSkeleton() {
  ui.loadingState.innerHTML = Array.from({ length: 6 })
    .map(() => '<div class="skeleton"></div>')
    .join('');
  ui.loadingState.classList.remove('hidden');
}

function renderFeaturedHero(withTransition = false) {
  const featuredTitles = getFeaturedTitles();
  if (!featuredTitles.length) return;

  state.heroIndex = ((state.heroIndex % featuredTitles.length) + featuredTitles.length) % featuredTitles.length;
  const item = featuredTitles[state.heroIndex];

  if (withTransition) {
    ui.heroSection.classList.add('is-transitioning');
    setTimeout(() => ui.heroSection.classList.remove('is-transitioning'), 220);
  }

  ui.heroSourcePortrait.srcset = item.poster;
  ui.heroImage.src = item.backdrop;
  ui.heroImage.alt = `${item.title} featured artwork`;
  ui.heroAmbientImage.src = item.poster;

  ui.heroTypeLabel.textContent = item.type === 'tv' ? 'SERIES' : 'FILM';
  ui.heroRankPill.textContent = item.award || 'TOP 10';
  ui.heroTitle.textContent = item.title;
  ui.heroGenre.textContent = `${item.moods.join(' • ')}`;
  ui.heroDescription.textContent = item.overview;
  ui.heroCredits.innerHTML = `<strong>Starring:</strong> ${item.cast.slice(0, 3).join(', ')} • <strong>Creator:</strong> ${item.director}`;

  ui.heroMeta.innerHTML = `
    <span class="match-score">${item.match}% Match</span>
    <span>${item.year}</span>
    <span class="meta-badge">${item.maturity}</span>
    <span>${item.type === 'tv' ? item.formatLabel : item.runtime}</span>
    <span class="quality-badge">${item.quality}</span>
    <span>${item.rating.toFixed(1)} ★</span>
  `;

  ui.heroIndicators.innerHTML = featuredTitles
    .map(
      (_, index) =>
        `<button class="hero__indicator ${index === state.heroIndex ? 'is-active' : ''}" type="button" data-hero-index="${index}" aria-label="Show featured title ${index + 1}"></button>`
    )
    .join('');

  const isSaved = state.myList.includes(item.id);
  ui.heroListButton.innerHTML = `${isSaved ? getIcon('check') : getIcon('plus')} <span>${isSaved ? 'In My List' : 'My List'}</span>`;
  ui.heroListButton.setAttribute('aria-label', isSaved ? 'Remove from My List' : 'Add to My List');
}

function buildMediaCard(item) {
  const saved = state.myList.includes(item.id);
  const isNew = item.year >= 2024 || item.tags.includes('new');
  const shortQuality = item.quality.startsWith('4K') ? '4K' : 'HD';

  return `
    <article class="media-card" data-media-id="${item.id}" tabindex="0" aria-label="Open ${item.title}">
      <div class="media-card__image-wrap">
        <picture>
          <source media="${PORTRAIT_MEDIA_QUERY}" srcset="${item.poster}" />
          <img
            src="${item.backdrop}"
            alt="${item.title}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${item.fallbackPoster || item.poster}';"
          />
        </picture>
        ${isNew ? '<span class="media-card__badge media-card__badge--new">NEW</span>' : `<span class="media-card__badge">${item.maturity}</span>`}
        <span class="media-card__quality">${shortQuality}</span>
        <div class="media-card__overlay">
          <div class="media-card__actions">
            <button class="action-pill action-pill--play" type="button" data-action="play" data-id="${item.id}" aria-label="Play trailer for ${item.title}">${getIcon('play')}</button>
            <button class="action-pill" type="button" data-action="toggle-list" data-id="${item.id}" aria-label="${saved ? 'Remove from My List' : 'Add to My List'}">${saved ? getIcon('check') : getIcon('plus')}</button>
            <button class="action-pill" type="button" data-action="info" data-id="${item.id}" aria-label="More info for ${item.title}">${getIcon('info')}</button>
          </div>
          <h4 class="media-card__title">${item.title}</h4>
          <div class="media-card__meta">
            <span class="match-score">${item.match}% Match</span>
            <span>${item.type === 'tv' ? item.formatLabel : item.runtime}</span>
            <span>${item.rating.toFixed(1)} ★</span>
          </div>
          <div class="media-card__descriptors">${item.moods.join(' • ')}</div>
        </div>
        <div class="media-card__text">
          <h4 class="media-card__title">${item.title}</h4>
          <div class="media-card__meta">
            <span class="match-score">${item.match}%</span>
            <span>${item.year}</span>
            <span>${item.type === 'tv' ? item.formatLabel : item.runtime}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

function buildTop10Card(item, rank) {
  return `
    <article class="top10-card" data-media-id="${item.id}" tabindex="0" aria-label="#${rank} ${item.title}">
      <span class="top10-card__rank" aria-hidden="true">${rank}</span>
      <div class="top10-card__poster">
        <img
          src="${item.poster}"
          alt="${item.title} poster"
          loading="lazy"
          onerror="this.onerror=null;this.src='${item.fallbackPoster || item.backdrop}';"
        />
      </div>
    </article>
  `;
}

function renderContentRows() {
  const pool = getActiveCatalog();
  const recs = getPersonalizedRecommendations(10);
  const top10 = [...pool].sort((a, b) => b.rating - a.rating).slice(0, 10);

  const rowDefinitions = [
    {
      id: 'recommended-row',
      title: recs.title,
      subtitle: recs.subtitle,
      items: recs.items
    },
    {
      id: 'trending-row',
      title: 'Trending Now',
      items: pool.filter((item) => item.tags.includes('trending') || item.rating >= 8.0)
    },
    {
      id: 'top10-row',
      title: 'Top 10 Titles Today',
      isTop10: true,
      items: top10
    },
    {
      id: 'new-row',
      title: 'New & Popular',
      items: pool.filter((item) => item.year >= 2023 || item.tags.includes('new'))
    },
    {
      id: 'action-row',
      title: 'High-Octane Action & Heists',
      items: pool.filter((item) => item.genres.includes('Action') || item.genres.includes('Crime'))
    },
    {
      id: 'scifi-mystery-row',
      title: 'Mind-Bending Sci-Fi & Mystery',
      items: pool.filter((item) => item.genres.includes('Sci-Fi') || item.genres.includes('Mystery'))
    },
    {
      id: 'thriller-horror-row',
      title: 'Edge-of-Your-Seat Thrillers',
      items: pool.filter((item) => item.genres.includes('Thriller') || item.genres.includes('Horror'))
    }
  ].filter((row) => row.items.length > 0);

  ui.contentRows.innerHTML = rowDefinitions
    .map(
      (row, idx) => `
      <section class="row-section" style="animation-delay: ${idx * 45}ms" aria-label="${row.title}">
        <div class="row-header">
          <div>
            <h3>${row.title}${row.subtitle ? `<span class="row-subtitle">${row.subtitle}</span>` : ''}</h3>
          </div>
          <div class="row-controls">
            <button class="icon-button" type="button" data-scroll="left" data-target="${row.id}" aria-label="Scroll ${row.title} left">
              ${getIcon('chevronLeft')}
            </button>
            <button class="icon-button" type="button" data-scroll="right" data-target="${row.id}" aria-label="Scroll ${row.title} right">
              ${getIcon('chevronRight')}
            </button>
          </div>
        </div>
        <div class="media-row" id="${row.id}">
          ${
            row.isTop10
              ? row.items.map((item, rankIdx) => buildTop10Card(item, rankIdx + 1)).join('')
              : row.items.map((item) => buildMediaCard(item)).join('')
          }
        </div>
      </section>
    `
    )
    .join('');
}

function renderGenreChips() {
  const pool = getActiveCatalog();
  const genres = ['all', ...new Set(pool.flatMap((item) => item.genres))].slice(0, 10);
  ui.genreFilters.innerHTML = genres
    .map(
      (genre) => `
      <button type="button" class="chip ${state.genreFilter === genre ? 'chip--active' : ''}" data-genre-filter="${genre}">
        ${genre === 'all' ? 'All Genres' : genre}
      </button>
    `
    )
    .join('');
}

function renderSearchResults(query = '', type = state.searchFilter, genre = state.genreFilter) {
  const normalizedQuery = query.trim().toLowerCase();
  let matches = getActiveCatalog();

  if (normalizedQuery) {
    matches = matches.filter((item) => {
      const text = `${item.title} ${item.genres.join(' ')} ${item.cast.join(' ')} ${item.director} ${item.moods.join(' ')} ${item.tags.join(' ')}`.toLowerCase();
      return text.includes(normalizedQuery);
    });
  }

  if (type !== 'all') {
    matches = matches.filter((item) => item.type === type);
  }

  if (genre !== 'all') {
    matches = matches.filter((item) => item.genres.includes(genre));
  }

  const labelMap = {
    all: 'New & Popular',
    tv: 'TV Shows',
    movie: 'Movies'
  };

  ui.searchEyebrow.textContent = normalizedQuery ? 'Search results' : 'Browse catalog';
  ui.searchTitle.textContent = normalizedQuery ? `Results for "${query.trim()}"` : labelMap[type] || 'Catalog';

  document.querySelectorAll('[data-search-filter]').forEach((btn) => {
    btn.classList.toggle('chip--active', btn.dataset.searchFilter === type);
  });

  renderGenreChips();

  if (!matches.length) {
    ui.searchResultsGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div>
          <div class="empty-state__icon">${getIcon('search')}</div>
          <h3>No matching titles</h3>
          <p>Try clearing a genre filter or searching for another actor, director, or mood.</p>
          <button type="button" class="btn btn--primary" id="reset-filters-btn">Reset Filters</button>
        </div>
      </div>
    `;
    return;
  }

  ui.searchResultsGrid.innerHTML = matches.map((item) => buildMediaCard(item)).join('');
}

function renderMyList() {
  const pool = getActiveCatalog();
  const items = state.myList.map((id) => pool.find((item) => item.id === id)).filter(Boolean);

  if (!items.length) {
    ui.myListGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div>
          <div class="empty-state__icon">${getIcon('bookmark')}</div>
          <h3>Your list is empty</h3>
          <p>Save movies and series to watch them later and unlock personalized recommendations.</p>
          <button type="button" class="btn btn--primary" data-nav="home">Explore Catalog</button>
        </div>
      </div>
    `;
    ui.myListRecommendationsWrap.classList.add('hidden');
    return;
  }

  ui.myListGrid.innerHTML = items.map((item) => buildMediaCard(item)).join('');
  const recs = getPersonalizedRecommendations(8).items.filter((item) => !state.myList.includes(item.id));
  if (recs.length) {
    ui.myListRecommendations.innerHTML = recs.map((item) => buildMediaCard(item)).join('');
    ui.myListRecommendationsWrap.classList.remove('hidden');
  } else {
    ui.myListRecommendationsWrap.classList.add('hidden');
  }
}

function renderNotifications() {
  const arrivals = getActiveCatalog()
    .filter((item) => item.year >= 2024 || item.tags.includes('new'))
    .slice(0, 4);

  ui.notifList.innerHTML = arrivals
    .map(
      (item) => `
      <button type="button" class="notif-item" data-media-id="${item.id}">
        <img src="${item.backdrop}" alt="${item.title}" />
        <div>
          <strong>${item.title}</strong>
          <small>${item.year} • ${item.award} • ${item.quality}</small>
        </div>
      </button>
    `
    )
    .join('');
}

function buildSearchListRow(item) {
  return `
    <div class="search-list-row" data-media-id="${item.id}" role="button" tabindex="0" aria-label="Open ${item.title}">
      <div class="search-list-row__thumb">
        <img src="${item.backdrop}" alt="${item.title}" loading="lazy" onerror="this.onerror=null;this.src='${item.poster}';" />
      </div>
      <div class="search-list-row__info">
        <strong>${item.title}</strong>
        <small>${item.year} • ${item.genres.slice(0, 2).join(', ')} • ${item.type === 'tv' ? item.formatLabel : item.runtime}</small>
      </div>
      <button type="button" class="search-list-row__play" data-action="play" data-id="${item.id}" aria-label="Play trailer for ${item.title}">
        ${getIcon('play')}
      </button>
    </div>
  `;
}

function renderSearchOverlay(query = '') {
  const normalizedQuery = query.trim().toLowerCase();
  const pool = getActiveCatalog();
  const isPortrait = window.matchMedia(PORTRAIT_MEDIA_QUERY).matches;

  const matches = normalizedQuery
    ? pool.filter((item) =>
        `${item.title} ${item.genres.join(' ')} ${item.cast.join(' ')} ${item.director} ${item.moods.join(' ')}`.toLowerCase().includes(normalizedQuery)
      )
    : pool.slice(0, 8);

  if (!matches.length) {
    ui.searchOverlayResults.classList.remove('is-list-mode');
    ui.searchOverlayLabel.textContent = 'Search Results';
    ui.searchOverlayResults.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div>
          <div class="empty-state__icon">${getIcon('search')}</div>
          <h3>No titles found</h3>
          <p>No results matched "${query.trim()}".</p>
        </div>
      </div>
    `;
    return;
  }

  // On mobile/portrait with no query yet, show Netflix-style Top Searches list rows
  if (!normalizedQuery && isPortrait) {
    ui.searchOverlayLabel.textContent = 'Top Searches';
    ui.searchOverlayResults.classList.add('is-list-mode');
    ui.searchOverlayResults.innerHTML = matches.map((item) => buildSearchListRow(item)).join('');
    return;
  }

  ui.searchOverlayLabel.textContent = normalizedQuery ? `Results (${matches.length})` : 'Popular Titles';
  ui.searchOverlayResults.classList.remove('is-list-mode');
  ui.searchOverlayResults.innerHTML = matches.slice(0, 12).map((item) => buildMediaCard(item)).join('');
}

function openSearchOverlay() {
  ui.searchOverlay.classList.remove('hidden');
  ui.searchOverlay.setAttribute('aria-hidden', 'false');
  renderSearchOverlay(ui.searchPanelInput.value || '');
  setTimeout(() => ui.searchPanelInput.focus(), 60);
}

function closeSearchOverlay() {
  ui.searchOverlay.classList.add('hidden');
  ui.searchOverlay.setAttribute('aria-hidden', 'true');
}

function buildMiniRecommendationCard(entry, actionName = 'open-from-recommendation', showPlayBadge = false) {
  return `
    <button class="mini-card" type="button" data-action="${actionName}" data-id="${entry.id}">
      <div class="mini-card__thumb">
        <picture>
          <source media="${PORTRAIT_MEDIA_QUERY}" srcset="${entry.poster}" />
          <img
            src="${entry.backdrop}"
            alt="${entry.title}"
            loading="lazy"
            onerror="this.onerror=null;this.src='${entry.fallbackPoster || entry.poster}';"
          />
        </picture>
        <span class="mini-card__runtime">${entry.type === 'tv' ? entry.formatLabel : entry.runtime}</span>
        ${showPlayBadge ? `<span class="mini-card__play-badge" aria-hidden="true">${getIcon('play')}</span>` : ''}
      </div>
      <div class="mini-card__text">
        <div class="mini-card__meta">
          <span class="match-score">${entry.computedMatch}% Match</span>
          <span>${entry.year}</span>
        </div>
        <strong>${entry.title}</strong>
        <p class="mini-card__overview">${entry.overview}</p>
      </div>
    </button>
  `;
}

function openDetailModal(itemId) {
  const item = catalog.find((entry) => entry.id === itemId);
  if (!item) return;

  recordRecentView(item.id);
  renderContentRows();

  state.currentModalItemId = item.id;
  ui.modalBackdropImage.src = item.backdrop;
  ui.modalBackdropImage.alt = `${item.title} backdrop`;
  ui.modalTypeLabel.textContent = item.type === 'tv' ? 'SERIES' : 'FILM';
  ui.modalAwardPill.textContent = item.award || 'FEATURED';
  ui.modalTitle.textContent = item.title;
  ui.modalMeta.innerHTML = `
    <span class="match-score">${item.match}% Match</span>
    <span>${item.year}</span>
    <span class="meta-badge">${item.maturity}</span>
    <span>${item.type === 'tv' ? item.formatLabel : item.runtime}</span>
    <span class="quality-badge">${item.quality}</span>
    <span>${item.rating.toFixed(1)} ★</span>
  `;
  ui.modalMoods.innerHTML = (item.moods || []).map((mood) => `<span class="mood-pill">${mood}</span>`).join('');
  ui.modalDescription.textContent = item.overview;
  ui.modalGenres.textContent = item.genres.join(', ');
  ui.modalCast.textContent = item.cast.join(', ');
  ui.modalDirector.textContent = item.director;
  ui.modalSpecs.textContent = `${item.quality} • ${item.audio}`;
  ui.modalMaturity.textContent = `${item.maturity} (${item.rating.toFixed(1)}/10 IMDb)`;

  const recommendations = getSimilarTitles(item, 6);
  ui.modalRecommendations.innerHTML = recommendations
    .map((entry) => buildMiniRecommendationCard(entry, 'open-from-recommendation', false))
    .join('');

  const isSaved = state.myList.includes(item.id);
  ui.modalListButton.innerHTML = `${isSaved ? getIcon('check') : getIcon('plus')} <span>${isSaved ? 'In My List' : 'My List'}</span>`;
  ui.detailModal.classList.remove('hidden');
  ui.detailModal.setAttribute('aria-hidden', 'false');
}

function closeDetailModal() {
  ui.detailModal.classList.add('hidden');
  ui.detailModal.setAttribute('aria-hidden', 'true');
}

function updateTrailerListButton(itemId) {
  const isSaved = state.myList.includes(itemId);
  ui.trailerListButton.innerHTML = `${isSaved ? getIcon('check') : getIcon('plus')} <span>${isSaved ? 'In My List' : 'My List'}</span>`;
  ui.trailerListButton.setAttribute('aria-label', isSaved ? 'Remove from My List' : 'Add to My List');
}

function openTrailer(itemId) {
  const item = catalog.find((entry) => entry.id === itemId);
  if (!item) return;

  recordRecentView(item.id);
  renderContentRows();
  state.currentTrailerId = item.id;

  ui.trailerTitle.textContent = item.title;
  ui.trailerEyebrow.textContent = `${item.year} • ${item.genres.slice(0, 2).join(' • ')} • ${item.quality}`;

  if (!item.trailerId) {
    ui.trailerFrame.src = '';
    ui.trailerExternalLink.classList.add('hidden');
    ui.trailerPlaceholder.classList.remove('hidden');
  } else {
    ui.trailerPlaceholder.classList.add('hidden');
    ui.trailerExternalLink.classList.remove('hidden');
    ui.trailerExternalLink.href = `https://www.youtube.com/watch?v=${item.trailerId}`;
    ui.trailerFrame.src = `https://www.youtube-nocookie.com/embed/${item.trailerId}?autoplay=1&rel=0&modestbranding=1`;
  }

  ui.trailerMeta.innerHTML = `
    <span class="match-score">${item.match}% Match</span>
    <span>${item.year}</span>
    <span class="meta-badge">${item.maturity}</span>
    <span>${item.type === 'tv' ? item.formatLabel : item.runtime}</span>
    <span class="quality-badge">${item.quality}</span>
    <span>${item.rating.toFixed(1)} ★</span>
  `;
  ui.trailerMoods.innerHTML = (item.moods || []).map((mood) => `<span class="mood-pill">${mood}</span>`).join('');
  ui.trailerOverview.textContent = item.overview;
  ui.trailerCredits.innerHTML = `
    <div><strong>Starring:</strong> ${item.cast.join(', ')}</div>
    <div><strong>Creator / Director:</strong> ${item.director} • <strong>Audio:</strong> ${item.audio}</div>
  `;
  updateTrailerListButton(item.id);

  const recommendations = getSimilarTitles(item, 6);
  ui.trailerRecommendations.innerHTML = recommendations
    .map((entry) => buildMiniRecommendationCard(entry, 'play', true))
    .join('');

  ui.trailerModal.classList.remove('hidden');
  ui.trailerModal.setAttribute('aria-hidden', 'false');
}

function closeTrailerModal() {
  ui.trailerFrame.src = '';
  ui.trailerModal.classList.add('hidden');
  ui.trailerModal.setAttribute('aria-hidden', 'true');
  ui.trailerPlaceholder.classList.add('hidden');
}

function toggleMyList(itemId) {
  const exists = state.myList.includes(itemId);
  state.myList = exists ? state.myList.filter((id) => id !== itemId) : [itemId, ...state.myList];
  saveStorage(STORAGE_KEYS.myList, state.myList);

  showToast(exists ? 'Removed from My List' : 'Added to My List', 'success');

  renderFeaturedHero();
  renderContentRows();
  renderMyList();
  if (state.activeView === 'search') {
    renderSearchResults(ui.navbarSearchInput.value || '', state.searchFilter, state.genreFilter);
  }
  if (!ui.searchOverlay.classList.contains('hidden')) {
    renderSearchOverlay(ui.searchPanelInput.value || '');
  }
  if (!ui.detailModal.classList.contains('hidden') && state.currentModalItemId === itemId) {
    openDetailModal(itemId);
  }
  if (!ui.trailerModal.classList.contains('hidden') && state.currentTrailerId === itemId) {
    updateTrailerListButton(itemId);
  }
}

function showToast(message, variant = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast--${variant}`;
  toast.innerHTML = `<span>${getIcon('check')}</span><span>${message}</span>`;
  ui.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2400);
}

function showView(viewName, activeNavKey = viewName) {
  state.activeView = viewName;
  ui.homeView.classList.toggle('hidden', viewName !== 'home');
  ui.searchView.classList.toggle('hidden', viewName !== 'search');
  ui.myListView.classList.toggle('hidden', viewName !== 'my-list');
  ui.heroSection.classList.toggle('hidden', viewName !== 'home');
  ui.mobileCategoryBar?.classList.toggle('hidden', viewName === 'my-list');

  document.querySelectorAll('.nav-link, .mobile-bottom-nav__item, .mobile-cat-pill').forEach((link) => {
    link.classList.toggle('is-active', link.dataset.nav === activeNavKey);
  });

  if (viewName === 'my-list') renderMyList();
  if (viewName === 'search') renderSearchResults(ui.navbarSearchInput.value || '', state.searchFilter, state.genreFilter);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyProfile(profileName) {
  state.profile = profileName;
  localStorage.setItem(STORAGE_KEYS.profile, profileName);
  const isKids = profileName === 'Kids';

  ui.profileAvatarBadge.textContent = isKids ? 'K' : 'U';
  ui.profileAvatarMenu.textContent = isKids ? 'K' : 'U';
  ui.profileAvatarBadge.classList.toggle('is-kids', isKids);
  ui.profileAvatarMenu.classList.toggle('is-kids', isKids);
  ui.profileActiveName.textContent = profileName;
  ui.profileActiveRole.textContent = isKids ? 'Family & Kids Filter' : 'Ultra HD Profile';

  state.heroIndex = 0;
  state.genreFilter = 'all';
  renderFeaturedHero();
  renderContentRows();
  renderNotifications();
  if (state.activeView === 'search') renderSearchResults(ui.navbarSearchInput.value || '', state.searchFilter, state.genreFilter);
  if (state.activeView === 'my-list') renderMyList();
}

function handleMediaAction(action, itemId) {
  if (!itemId) return;
  if (action === 'toggle-list') return toggleMyList(itemId);
  if (action === 'play') return openTrailer(itemId);
  if (action === 'info' || action === 'open-from-recommendation') return openDetailModal(itemId);
}

function scrollRow(targetId, direction) {
  const row = document.getElementById(targetId);
  if (!row) return;
  row.scrollBy({
    left: direction === 'right' ? row.clientWidth * 0.85 : -row.clientWidth * 0.85,
    behavior: 'smooth'
  });
}

function handleNavigationClick(nav) {
  if (nav === 'home') {
    showView('home', 'home');
    return;
  }
  if (nav === 'my-list') {
    showView('my-list', 'my-list');
    return;
  }
  if (nav === 'movies') {
    state.searchFilter = 'movie';
    state.genreFilter = 'all';
    showView('search', 'movies');
    return;
  }
  if (nav === 'tv') {
    state.searchFilter = 'tv';
    state.genreFilter = 'all';
    showView('search', 'tv');
    return;
  }
  if (nav === 'popular') {
    state.searchFilter = 'all';
    state.genreFilter = 'all';
    showView('search', 'popular');
  }
}

function bindEvents() {
  window.addEventListener('scroll', () => {
    ui.topbar.classList.toggle('is-scrolled', window.scrollY > 24);
  });

  ui.logoButton.addEventListener('click', () => {
    ui.navbarSearchInput.value = '';
    showView('home', 'home');
    closeSearchOverlay();
  });

  ui.heroPrev.addEventListener('click', () => {
    const count = getFeaturedTitles().length;
    state.heroIndex = (state.heroIndex - 1 + count) % count;
    renderFeaturedHero(true);
  });

  ui.heroNext.addEventListener('click', () => {
    const count = getFeaturedTitles().length;
    state.heroIndex = (state.heroIndex + 1) % count;
    renderFeaturedHero(true);
  });

  // Touch swipe for mobile hero billboard
  let touchStartX = 0;
  ui.heroBillboard.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  ui.heroBillboard.addEventListener(
    'touchend',
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 45) {
        const count = getFeaturedTitles().length;
        state.heroIndex = diff < 0 ? (state.heroIndex + 1) % count : (state.heroIndex - 1 + count) % count;
        renderFeaturedHero(true);
      }
    },
    { passive: true }
  );

  ui.heroIndicators.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-hero-index]');
    if (!trigger) return;
    state.heroIndex = Number(trigger.dataset.heroIndex);
    renderFeaturedHero(true);
  });

  ui.heroPlayButton.addEventListener('click', () => {
    const item = getFeaturedTitles()[state.heroIndex];
    if (item) openTrailer(item.id);
  });

  ui.heroInfoButton.addEventListener('click', () => {
    const item = getFeaturedTitles()[state.heroIndex];
    if (item) openDetailModal(item.id);
  });

  ui.heroListButton.addEventListener('click', () => {
    const item = getFeaturedTitles()[state.heroIndex];
    if (item) toggleMyList(item.id);
  });

  ui.searchToggle.addEventListener('click', () => {
    if (window.matchMedia(PORTRAIT_MEDIA_QUERY).matches) {
      openSearchOverlay();
      return;
    }
    const isOpen = ui.inlineSearch.classList.toggle('is-open');
    if (isOpen) {
      ui.navbarSearchInput.focus();
    } else if (!ui.navbarSearchInput.value.trim()) {
      showView('home', 'home');
    }
  });

  ui.navbarSearchInput.addEventListener('input', (event) => {
    const query = event.target.value;
    if (query.trim()) {
      showView('search', 'popular');
      renderSearchResults(query, state.searchFilter, state.genreFilter);
    } else if (state.activeView === 'search') {
      renderSearchResults('', state.searchFilter, state.genreFilter);
    }
  });

  ui.mobileSearchTrigger.addEventListener('click', openSearchOverlay);
  ui.closeSearch.addEventListener('click', closeSearchOverlay);
  ui.closeSearchX?.addEventListener('click', closeSearchOverlay);
  ui.searchPanelInput.addEventListener('input', (event) => renderSearchOverlay(event.target.value));

  ui.replayIntroBtn?.addEventListener('click', () => {
    ui.profileMenu.classList.remove('is-open');
    playIntroSplash(true);
  });

  ui.clearHistoryBtn.addEventListener('click', () => {
    state.recentViews = [];
    saveStorage(STORAGE_KEYS.recent, []);
    renderContentRows();
    ui.profileMenu.classList.remove('is-open');
    showToast('Recommendation history cleared', 'success');
  });

  document.addEventListener('click', (event) => {
    const actionTarget = event.target.closest('[data-action]');
    if (actionTarget) {
      handleMediaAction(actionTarget.dataset.action, actionTarget.dataset.id);
      return;
    }

    const scrollTarget = event.target.closest('[data-scroll]');
    if (scrollTarget) {
      scrollRow(scrollTarget.dataset.target, scrollTarget.dataset.scroll);
      return;
    }

    const navTarget = event.target.closest('[data-nav]');
    if (navTarget) {
      event.preventDefault();
      ui.profileMenu.classList.remove('is-open');
      handleNavigationClick(navTarget.dataset.nav);
      return;
    }

    const searchFilterTarget = event.target.closest('[data-search-filter]');
    if (searchFilterTarget) {
      state.searchFilter = searchFilterTarget.dataset.searchFilter;
      renderSearchResults(ui.navbarSearchInput.value || '', state.searchFilter, state.genreFilter);
      return;
    }

    const genreTarget = event.target.closest('[data-genre-filter]');
    if (genreTarget) {
      state.genreFilter = genreTarget.dataset.genreFilter;
      renderSearchResults(ui.navbarSearchInput.value || '', state.searchFilter, state.genreFilter);
      return;
    }

    if (event.target.closest('#reset-filters-btn')) {
      state.searchFilter = 'all';
      state.genreFilter = 'all';
      ui.navbarSearchInput.value = '';
      renderSearchResults('', 'all', 'all');
      return;
    }

    const profileOption = event.target.closest('[data-profile]');
    if (profileOption) {
      applyProfile(profileOption.dataset.profile);
      ui.profileMenu.classList.remove('is-open');
      showToast(`Switched to ${profileOption.dataset.profile} profile`, 'success');
      return;
    }

    const mediaCard = event.target.closest('[data-media-id]');
    if (mediaCard && (mediaCard.classList.contains('notif-item') || !event.target.closest('button'))) {
      ui.notifMenu.classList.remove('is-open');
      closeSearchOverlay();
      openDetailModal(mediaCard.dataset.mediaId);
      return;
    }

    if (event.target.closest('#notif-trigger')) {
      const open = ui.notifMenu.classList.toggle('is-open');
      ui.notifTrigger.setAttribute('aria-expanded', String(open));
      ui.profileMenu.classList.remove('is-open');
      return;
    }

    if (event.target.closest('#profile-trigger')) {
      const open = ui.profileMenu.classList.toggle('is-open');
      ui.profileTrigger.setAttribute('aria-expanded', String(open));
      ui.notifMenu.classList.remove('is-open');
      return;
    }

    if (!event.target.closest('.profile-menu-wrap')) {
      ui.profileMenu.classList.remove('is-open');
      ui.profileTrigger.setAttribute('aria-expanded', 'false');
    }

    if (!event.target.closest('.notif-wrap')) {
      ui.notifMenu.classList.remove('is-open');
      ui.notifTrigger.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeSearchOverlay();
      closeDetailModal();
      closeTrailerModal();
      ui.profileMenu.classList.remove('is-open');
      ui.notifMenu.classList.remove('is-open');
      return;
    }

    if (event.key === 'Enter' && document.activeElement?.hasAttribute('data-media-id')) {
      openDetailModal(document.activeElement.dataset.mediaId);
    }
  });

  ui.closeDetailModal.addEventListener('click', closeDetailModal);
  ui.modalListButton.addEventListener('click', () => {
    if (state.currentModalItemId) toggleMyList(state.currentModalItemId);
  });
  ui.modalPlayButton.addEventListener('click', () => {
    if (state.currentModalItemId) openTrailer(state.currentModalItemId);
  });

  ui.closeTrailerModal.addEventListener('click', closeTrailerModal);
  ui.trailerListButton.addEventListener('click', () => {
    if (state.currentTrailerId) toggleMyList(state.currentTrailerId);
  });
  ui.trailerInfoButton.addEventListener('click', () => {
    if (state.currentTrailerId) {
      const id = state.currentTrailerId;
      closeTrailerModal();
      openDetailModal(id);
    }
  });
  ui.searchOverlay.addEventListener('click', (e) => {
    if (e.target === ui.searchOverlay) closeSearchOverlay();
  });
  ui.detailModal.addEventListener('click', (e) => {
    if (e.target === ui.detailModal) closeDetailModal();
  });
  ui.trailerModal.addEventListener('click', (e) => {
    if (e.target === ui.trailerModal) closeTrailerModal();
  });
}

function init() {
  playIntroSplash(false);
  renderLoadingSkeleton();
  applyProfile(state.profile);
  bindEvents();
  showView('home', 'home');

  setTimeout(() => {
    ui.loadingState.classList.add('hidden');
  }, 260);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let autoRotate = setInterval(() => {
    if (
      state.activeView !== 'home' ||
      !ui.detailModal.classList.contains('hidden') ||
      !ui.trailerModal.classList.contains('hidden') ||
      document.querySelector('.hero:hover')
    ) {
      return;
    }
    const featured = getFeaturedTitles();
    state.heroIndex = (state.heroIndex + 1) % featured.length;
    renderFeaturedHero(true);
  }, 7500);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(autoRotate);
    } else {
      autoRotate = setInterval(() => {
        if (state.activeView !== 'home') return;
        const featured = getFeaturedTitles();
        state.heroIndex = (state.heroIndex + 1) % featured.length;
        renderFeaturedHero(true);
      }, 7500);
    }
  });
}

init();
