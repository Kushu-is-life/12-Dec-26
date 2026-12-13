(() => {
  "use strict";

  const chapters = [
    { title: "A little light", kicker: "Our story, in twenty-four little pages", intro: "A small corner made just for you. Take your time, skip around, smile if you feel like it. No pressure, no big speech—just a little warmth from me to you.", icon: "✦" },
    { title: "A note from Aashu", kicker: "A little letter", intro: "The part I wanted to say gently, without rushing you or asking you to say anything back.", icon: "✉" },
    { title: "Two months, softly", kicker: "12 October → 12 December", intro: "Two months since our little beginning. Not every day has been easy, but the date still means something tender to me.", icon: "☾" },
    { title: "I'm still here, Kushu", kicker: "You don't have to guess", intro: "My heart is yours. A hard patch doesn't make me want to walk away—I want to stay, listen, and keep choosing you.", icon: "☁" },
    { title: "I'm sorry, Kushu", kicker: "No excuses, just honesty", intro: "Things have felt hard between us. I don't want a pretty website to pretend otherwise; I want this to hold a small, sincere apology.", icon: "♡" },
    { title: "Little things I adore", kicker: "A pocketful of appreciation", intro: "A handful of reminders that you are lovely as you are—not because you have to do anything for me.", icon: "✿" },
    { title: "A playlist for a pause", kicker: "Pick your little soundtrack", intro: "Choose a tiny made-up playlist for this exact kind of day. Each one comes with a few original tracks and a little Aashu-shaped affection.", icon: "♫" },
    { title: "Your comfort menu", kicker: "Choose your own softness", intro: "No fixing, no pressure. Just choose a small comfort and let the next minute be a little kinder.", icon: "☕" },
    { title: "Match the little things", kicker: "Game one · pairs", intro: "Flip two cards at a time and find the matching pairs. Four tiny matches; absolutely no timer.", icon: "♡" },
    { title: "Put our little heart together", kicker: "Game two · mini jigsaw", intro: "Swap two tiles at a time until the pieces are back in their cozy places. It's a tiny heart, not an exam.", icon: "▦" },
    { title: "Catch a little love", kicker: "Game three · heart hunt", intro: "Tap five hearts to collect a pocketful of lob. Nothing disappears if you take your time.", icon: "♥" },
    { title: "A tiny love quiz", kicker: "Game four · one easy question", intro: "One little question about our day. Guess if you like—or just enjoy the reveal.", icon: "?" },
    { title: "Small promises", kicker: "The kind that matter", intro: "I might need a second to find the right words, but I'll bring my whole heart and every bit of my brain to understanding you.", icon: "✧" },
    { title: "Open when you need a smile", kicker: "Three tiny envelopes", intro: "Pick an envelope. Inside is a small reminder, for whenever you need one.", icon: "✉" },
    { title: "Unjumble a nickname", kicker: "Game five · word play", intro: "Put these letters in the right order to uncover the name I say with the most affection.", icon: "Aa" },
    { title: "A compliment, on demand", kicker: "One more, because why not", intro: "Tap for a little reminder. These aren't conditions or requests—just nice things I hope you know.", icon: "✿" },
    { title: "How's your heart today?", kicker: "A tiny mood check-in", intro: "You can pick a mood just for yourself. Nothing gets sent or saved; it's only a soft landing spot.", icon: "☁" },
    { title: "Your very serious fortune", kicker: "Certified by absolutely nobody", intro: "A highly scientific prediction from the Department of Tiny Joys.", icon: "✦" },
    { title: "A date for someday", kicker: "No calendar invite attached", intro: "A few cozy ideas for whenever—and only if—you'd like. No plans have to be made today.", icon: "☕" },
    { title: "Build our little date night", kicker: "Game six · the cozy-night builder", intro: "Pick a few ingredients for a very serious date plan. Results may include snacks, bad dancing, and me stealing the comfiest blanket.", icon: "🎬" },
    { title: "Aashu's brain, loading", kicker: "Game seven · the very easy quiz", intro: "A few questions about my very scientific approach to loving you. Hints: it involves listening, snacks, and an unreasonable number of muahs.", icon: "🧠" },
    { title: "A pocketful of muahs", kicker: "Game eight · kiss collector", intro: "Tap for as many little kisses and 'I lob yous' as your heart can carry. Extremely unlimited. Very official.", icon: "💋" },
    { title: "Two windows, one sky", kicker: "Game nine · a tiny sky postcard", intro: "We may be in different places, but we can still share a little moment beneath the same sky. Tap five stars to open a postcard.", icon: "✦" },
    { title: "Lob, loff & muah", kicker: "The last little page", intro: "Two months in, on a day that's been complicated: this is simply me wishing you a little peace and a reason to smile.", icon: "♥" }
  ];

  const whatsappUrl = `https://wa.me/918360372074?text=${encodeURIComponent("I lob you, Aashu! Muah muah muahhhhhh")}`;
  const nav = document.getElementById("chapterList");
  const content = document.getElementById("pageContent");
  const shell = document.getElementById("siteShell");
  const welcome = document.getElementById("welcomeScreen");
  const wash = document.getElementById("lightWash");
  const rail = document.getElementById("chapterNav");
  const menuToggle = document.getElementById("menuToggle");
  const progressBar = document.getElementById("progressBar");
  const progressLabel = document.getElementById("progressLabel");
  const previous = document.getElementById("prevPage");
  const next = document.getElementById("nextPage");
  const toast = document.getElementById("toast");
  let currentPage = 0;
  let isLighting = false;
  let toastTimer;
  const loveMessages = [
    "I lob you, Kushu. More than all the stars in this tiny corner. ♥",
    "One little muah, delivered with extra heart. 💋",
    "A reminder from Aashu: you're perfect just as you are. 💗",
    "If hugs could travel through screens, yours would be arriving now. 🫶"
  ];
  let loveMessageIndex = 0;

  nav.innerHTML = chapters.map((chapter, index) =>
    `<button class="chapter-link" type="button" data-page="${index}" aria-current="${index === 0 ? "page" : "false"}"><span class="chapter-number">${String(index + 1).padStart(2, "0")}</span><span>${chapter.icon} &nbsp;${chapter.title}</span></button>`
  ).join("");

  function headingMarkup(chapter, index) {
    const words = chapter.title.split(" ");
    const emphasized = words.pop();
    return `<header class="page-heading"><span class="chapter-stamp" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><p class="page-kicker">${chapter.kicker}</p><h1>${words.join(" ")} <em>${emphasized}</em></h1><p class="page-intro">${chapter.intro}</p></header>`;
  }

  function pageMarkup(index) {
    const heading = headingMarkup(chapters[index], index);
    const pages = [
      `<section class="panel feature-card"><div class="feature-art" aria-hidden="true"><span class="floating-heart">♥</span></div><div class="feature-copy"><p class="panel-label">Aashu & Kushu · 12.10.26</p><h2>Hey, Kushu.</h2><p>I made you a little place to wander through—some words, a few silly games, and plenty of lob. It's okay to take it one page at a time.</p><p class="soft-italic">No perfect words. Just a little light, from me to you.</p><div class="button-row"><button class="action-button primary" type="button" data-go="1">Read my little note <span aria-hidden="true">→</span></button><button class="action-button" type="button" data-go="8">Skip to a game</button></div></div></section><div class="card-grid" style="margin-top:15px"><article class="soft-card"><span class="icon">🗓️</span><strong>Our date</strong><p>12 October 2026 · two months of us</p></article><article class="soft-card"><span class="icon">💌</span><strong>Our words</strong><p>Lob. Loff. And one little muah.</p></article></div>`,
      `<section class="panel"><p class="panel-label">Dear Kushu</p><div class="letter-text"><p>Happy two months, my Kushu.</p><p>I know things between us have felt bad lately. I won't pretend one little website can make that disappear, and I don't want you to feel like you have to be okay just because I made it.</p><p>I wanted to remember our day and tell you something plainly: I love you. My heart is yours; you're the person I want, and I'm not leaving just because things are hard. I want to work through this with you.</p><p>You don't have to have the perfect words or feel better tonight. I'll listen, respect your pace, and keep showing you I mean it. My care for you doesn't disappear while we figure things out.</p></div><p class="letter-sign">With love (and lots of lob),<br>Aashu</p></section>`,
      `<section class="panel"><p class="panel-label">A small timeline</p><div class="timeline"><article class="timeline-item"><span class="timeline-marker">✦</span><div><h3>12 October · our beginning</h3><p>The date we started this little chapter. I still feel grateful that it became part of my story.</p></div></article><article class="timeline-item"><span class="timeline-marker">♡</span><div><h3>One month · learning each other</h3><p>A month of small moments, new things to learn, and our very own way of saying lob.</p></div></article><article class="timeline-item"><span class="timeline-marker">☾</span><div><h3>12 December · still wishing you well</h3><p>Two months in. Things are complicated, and caring about you can still be true at the same time.</p></div></article></div></section>`,
      `<section class="panel feature-card"><div class="feature-art" aria-hidden="true"><span class="floating-heart">☾</span></div><div class="feature-copy"><p class="panel-label">You don't have to guess</p><h2>I'm here, Kushu.</h2><p>I am not leaving because things have become hard between us. My heart is yours; you're the person I want, and I don't want anyone else. If another girl approaches me, her attention doesn't change what I feel or who I choose. I can be kind and still be sure: it's you I want.</p><p>And your snaps? I open them, always. Seeing a little piece of your day is one of my favorite notifications, because it's you.</p><p>To me, you're perfect—not because you're flawless or always okay, but because I love the real you. And us? We don't have to get everything right to be perfectly us. I love us, and I want to keep choosing us.</p><p>If you need space, I'll respect it. Space isn't me disappearing; I'll still be here, ready to listen when you're ready.</p><p class="soft-italic">In every ordinary moment, every quiet breath, my heart keeps finding its way back to you. I'm not asking you to believe one page—let me show you patiently, consistently, in the way I treat you.</p></div></section>`,
      `<section class="panel"><p class="panel-label">I mean this</p><div class="letter-text"><p>I'm sorry for the ways things have felt bad between us, and for the hurt or heaviness I've added. I don't want to brush past it with a cute surprise.</p><p>I want to listen better and own my part. I'm not asking you to forgive me on a schedule, or to make me feel better about it. I want to repair this with patience and real effort.</p><p>And I want you to hear this without having to guess: I'm not leaving because we're going through a hard time. I love you, I want us, and I'm here to work through this with you.</p></div><p class="gentle-note">If you need space, I'll respect it. Space isn't me disappearing; I'll still be here when you're ready.</p></section>`,
      `<div class="card-grid"><article class="soft-card"><span class="icon">🌷</span><strong>Your softness</strong><p>The care you bring into a room, even when you don't notice you're doing it.</p></article><article class="soft-card"><span class="icon">✨</span><strong>Your spark</strong><p>That unmistakable you-ness. Nobody else could ever be your exact kind of wonderful.</p></article><article class="soft-card"><span class="icon">🌙</span><strong>Your whole self</strong><p>You don't have to be cheerful, polished, or easy to love. You already matter.</p></article><article class="soft-card"><span class="icon">💗</span><strong>Your honest heart</strong><p>There is courage in being real about how you feel. I respect that.</p></article><article class="soft-card"><span class="icon">💞</span><strong>Perfect as you are</strong><p>You're perfect to me exactly as you are—not a single part of you needs editing to be loved.</p></article><article class="soft-card"><span class="icon">🧠</span><strong>My best thinking</strong><p>I may be a little slow sometimes, but I'll use every bit of my brain and all my heart to understand you.</p></article></div>`,
      `<section class="panel"><p class="panel-label">Pick the vibe</p><div class="mood-options" id="playlistOptions"><button class="mood-button" data-song="quiet"><span>🌙</span>soft landing</button><button class="mood-button" data-song="silly"><span>🪩</span>giggle loop</button><button class="mood-button" data-song="hopeful"><span>🌤️</span>love notes</button><button class="mood-button" data-song="cozy"><span>☕</span>blanket burrito</button><button class="mood-button" data-song="date"><span>🕯️</span>our tiny date</button><button class="mood-button" data-song="miss-you"><span>💌</span>thinking of you</button><button class="mood-button" data-song="kiss"><span>💋</span>muah on repeat</button><button class="mood-button" data-song="brave"><span>🫶</span>I've got you</button></div><p class="mood-response" id="playlistResponse" aria-live="polite"></p><p class="gentle-note">These are our own imaginary tracks—no music starts, just a few original little scenes from me to you.</p></section><section class="panel"><p class="panel-label">A few real songs for our soundtrack</p><div class="song-list"><article class="song-pick"><span>🎧</span><div><strong>Photograph — Ed Sheeran</strong><p>A tender keepsake kind of song for when you miss seeing her.</p></div></article><article class="song-pick"><span>🌟</span><div><strong>Yellow — Coldplay</strong><p>Warm, wholehearted, and lovely for a little dedication.</p></div></article><article class="song-pick"><span>🫶</span><div><strong>I Won't Give Up — Jason Mraz</strong><p>Gentle reassurance about staying present through hard days.</p></div></article><article class="song-pick"><span>🌿</span><div><strong>Iktara — Kavita Seth & Amit Trivedi</strong><p>Soft and reflective for a quiet evening.</p></div></article><article class="song-pick"><span>🌬️</span><div><strong>Hawayein — Arijit Singh</strong><p>A dreamy, faraway sort of romance.</p></div></article><article class="song-pick"><span>💗</span><div><strong>Raabta — Arijit Singh</strong><p>A sweet pick for celebrating your connection.</p></div></article></div><p class="gentle-note">These are starting suggestions, not a formula—if she has favorite songs, those will mean the most. Get music through a legal download or purchase service.</p></section>`,
      `<section class="panel"><p class="panel-label">Choose what sounds kind</p><div class="mood-options" id="comfortOptions"><button class="mood-button" data-comfort="breathe"><span>🌬️</span>a slow breath</button><button class="mood-button" data-comfort="tea"><span>🍵</span>something warm</button><button class="mood-button" data-comfort="blanket"><span>🧸</span>blanket burrito</button><button class="mood-button" data-comfort="laugh"><span>🐸</span>a tiny giggle</button></div><p class="mood-response" id="comfortResponse" aria-live="polite"></p></section>`,
      `<section class="panel"><p class="game-title">Find four pairs</p><p class="game-instructions">Flip two cards. If the little symbols match, they stay face-up.</p><div class="memory-grid" id="memoryGrid" aria-label="Memory matching game"></div><p class="game-status" id="memoryStatus" aria-live="polite">Ready when you are.</p><button class="action-button" id="resetMemory" type="button">Shuffle cards</button></section>`,
      `<section class="panel"><p class="game-title">A heart in the right places</p><p class="game-instructions">Tap one tile, then another to swap them. Arrange the numbers from 1 to 9.</p><div class="puzzle-grid" id="puzzleGrid" aria-label="Number tile jigsaw puzzle"></div><p class="game-status" id="puzzleStatus" aria-live="polite">A tiny puzzle, no timer.</p><button class="action-button" id="resetPuzzle" type="button">Shuffle again</button></section>`,
      `<section class="panel"><p class="game-title">Collect five little hearts</p><p class="game-instructions">Tap each heart once to tuck it into your pocket. You can take your time.</p><div class="heart-game" id="heartGame" aria-label="Tap the hearts game"></div><p class="game-status" id="heartStatus" aria-live="polite">0 of 5 collected</p><button class="action-button" id="resetHearts" type="button">Start again</button></section>`,
      `<section class="panel"><p class="game-title">When is our two-month mark?</p><p class="game-instructions">A little date question. Pick an answer to see the note.</p><div class="quiz-options"><button class="quiz-option" data-answer="wrong">12 August 2026</button><button class="quiz-option" data-answer="right">12 October 2026</button><button class="quiz-option" data-answer="wrong">12 December 2026</button></div><div class="answer-reveal" id="quizReveal" aria-live="polite"></div></section>`,
      `<section class="panel"><p class="panel-label">If you'll let me</p><div class="card-grid"><article class="soft-card"><span class="icon">👂</span><strong>Listen first</strong><p>Hear how you feel without rushing to fix it or explain it away.</p></article><article class="soft-card"><span class="icon">🫶</span><strong>Be patient</strong><p>Give hard feelings the time and space they deserve.</p></article><article class="soft-card"><span class="icon">🌱</span><strong>Keep learning</strong><p>Let my actions—not a grand promise—show what I mean.</p></article><article class="soft-card"><span class="icon">🕊️</span><strong>Respect your space</strong><p>Your boundaries matter, even when I miss you.</p></article><article class="soft-card"><span class="icon">🧩</span><strong>Stay beside you</strong><p>Bring me the tangled thoughts; I'll listen, help hold the heavy parts, and work out the next step with you—at your pace.</p></article><article class="soft-card"><span class="icon">💗</span><strong>No perfect words required</strong><p>You can bring me the messy, unfinished version. I'll be here for the feeling underneath it.</p></article></div></section>`,
      `<section class="panel"><p class="panel-label">Pick one, any one</p><div class="envelope-row"><button class="envelope" data-envelope="smile"><span>💌</span>open for a smile</button><button class="envelope" data-envelope="brave"><span>💌</span>open for a boost</button><button class="envelope" data-envelope="lob"><span>💌</span>open for some lob</button></div><p class="envelope-message" id="envelopeMessage" aria-live="polite"></p></section>`,
      `<section class="panel"><p class="game-title">Who am I thinking of?</p><p class="game-instructions">Tap the letters in order to spell your sweet nickname.</p><div class="word-slots" id="wordSlots" aria-label="Your answer"></div><div class="letter-bank" id="letterBank"></div><p class="game-status" id="wordStatus" aria-live="polite">The letters are a little mixed up.</p><button class="action-button" id="resetWord" type="button">Mix the letters</button></section>`,
      `<section class="panel"><p class="panel-label">A completely true fact</p><div class="quote-card" id="complimentText">You make the world feel a little more interesting just by being in it.<small>compliment no. 1 · from Aashu</small></div><div class="button-row"><button class="action-button primary" id="newCompliment" type="button">Another little reminder ✨</button></div></section>`,
      `<section class="panel"><p class="panel-label">No wrong answers here</p><div class="mood-options" id="moodOptions"><button class="mood-button" data-mood="sunny"><span>☀️</span>pretty good</button><button class="mood-button" data-mood="cloudy"><span>☁️</span>a bit cloudy</button><button class="mood-button" data-mood="stormy"><span>🌧️</span>quite a lot</button><button class="mood-button" data-mood="unsure"><span>🌫️</span>not sure yet</button></div><p class="mood-response" id="moodResponse" aria-live="polite"></p><p class="gentle-note">Your choice stays right here in this page. You can choose nothing, too.</p></section>`,
      `<section class="panel"><p class="panel-label">Your stars have spoken</p><div class="feature-card"><div class="feature-art" aria-hidden="true"><span class="floating-heart">✦</span></div><div class="feature-copy"><h2 id="fortuneText">The universe predicts a very respectable snack in your near future.</h2><p>For entertainment purposes and maximum silliness only.</p><button class="action-button primary" id="newFortune" type="button">Consult the stars again</button></div></div></section>`,
      `<section class="panel"><p class="panel-label">Only if and whenever</p><div class="date-card"><strong>Someday soon-ish</strong><span>no date required</span></div><div class="card-grid" style="margin-top:18px"><article class="soft-card"><span class="icon">☕</span><strong>Café walk, wrong turns</strong><p>Get a warm drink, take the scenic route, and confidently pretend we meant to get lost.</p></article><article class="soft-card"><span class="icon">🎬</span><strong>Movie night commentary</strong><p>Blankets, snacks, and us whispering wildly incorrect plot predictions.</p></article><article class="soft-card"><span class="icon">🍰</span><strong>Tiny cake rematch</strong><p>Two candles, extra frosting, and a strict rule that the baker gets the first bite.</p></article><article class="soft-card"><span class="icon">🌌</span><strong>Cloud-shape championship</strong><p>Look at the sky and argue lovingly about whether that cloud is a rabbit or a samosa.</p></article><article class="soft-card"><span class="icon">🧺</span><strong>Floor picnic</strong><p>A blanket, easy snacks, and absolutely no one asking why we're eating on the floor.</p></article><article class="soft-card"><span class="icon">🎤</span><strong>Living-room concert</strong><p>Sing dramatically, dance terribly, and give each other suspiciously generous scores.</p></article></div><p class="gentle-note">These are daydreams, not an invitation you need to answer. We can make our own kind of lovely night.</p></section>`,
      `<section class="panel"><p class="panel-label">Build a tiny night together</p><p class="game-instructions">Pick one from each row, then let the highly unscientific date planner do its thing.</p><div class="date-builder"><div class="date-step"><h3>Our main event</h3><div class="choice-row"><button class="date-choice" data-date-part="event" data-date-choice="a comfort movie with wildly wrong plot theories">🎬 Movie night</button><button class="date-choice" data-date-part="event" data-date-choice="a living-room dance break">🪩 Silly dancing</button><button class="date-choice" data-date-part="event" data-date-choice="a slow walk under the evening sky">🌙 Little walk</button></div></div><div class="date-step"><h3>The essential snack</h3><div class="choice-row"><button class="date-choice" data-date-part="snack" data-date-choice="cake with extra frosting">🍰 Cake</button><button class="date-choice" data-date-part="snack" data-date-choice="a suspiciously large bowl of popcorn">🍿 Popcorn</button><button class="date-choice" data-date-part="snack" data-date-choice="whatever snack we said we'd only have a little of">🍫 Snack mix</button></div></div><div class="date-step"><h3>One important detail</h3><div class="choice-row"><button class="date-choice" data-date-part="detail" data-date-choice="sharing the comfiest blanket (I will negotiate politely)">🧸 Blanket treaty</button><button class="date-choice" data-date-part="detail" data-date-choice="one respectful, very dramatic forehead kiss">💋 A muah</button><button class="date-choice" data-date-part="detail" data-date-choice="laughing until we forget what the movie was about">😂 Giggles</button></div></div></div><button class="action-button primary" id="buildDate" type="button">Build our tiny date ✨</button><p class="date-reveal" id="dateReveal" aria-live="polite"></p><p class="gentle-note">A daydream only—no plans or reply required. We can just enjoy imagining it.</p></section>`,
      `<section class="panel"><p class="panel-label">One more tiny love game</p><h2 class="game-title">Aashu's brain: slightly loading…</h2><p class="game-instructions">Three questions. One very affectionate, not-at-all unbiased quizmaster.</p><div id="loveQuiz" class="love-quiz"></div><p class="game-status" id="loveQuizStatus" aria-live="polite"></p><button class="action-button" id="resetLoveQuiz" type="button">Play again</button></section>`,
      `<section class="panel kiss-panel"><p class="panel-label">Unlimited muahs, just for you</p><div class="kiss-art" aria-hidden="true">💋</div><h2>A little kiss delivery</h2><p>Tap the button and I'll keep sending little kisses, hearts, and lob yous your way. No maximum. I checked the rules.</p><button class="action-button primary kiss-button" id="kissButton" type="button">Send me a muah 💋</button><p class="kiss-count" id="kissCount" aria-live="polite">0 muahs delivered</p><p class="kiss-message" id="kissMessage" aria-live="polite">Aashu is standing by with an extremely full heart.</p></section>`,
      `<section class="panel"><p class="panel-label">A little truth about the distance</p><div class="letter-text"><p>We haven't had a video call yet, so I won't pretend we have those memories. I still feel close to you in the little windows we do share—your snaps, your messages, and the pieces of your day you let me see.</p><p>Maybe one day we'll have a call where we laugh, get a little shy, and forget what we meant to say. No rush, no pressure. For now, I'm grateful we're finding our own way to be here for each other.</p></div><p class="gentle-note">A tiny postcard from my side of the sky, whenever you feel like opening it.</p><div class="sky-game"><p class="game-title">Collect five little stars</p><p class="game-instructions">Tap any five stars. Each one has a small thought travelling from my window to yours.</p><div class="star-grid" id="starGame" aria-label="Collect five postcard stars"></div><p class="game-status" id="starStatus" aria-live="polite">0 of 5 stars collected</p><p class="star-message" id="starMessage" aria-live="polite"></p><button class="action-button" id="resetStars" type="button">Send another postcard</button></div></section>`,
      `<section class="panel" style="text-align:center"><p class="panel-label">A tiny wish for you</p><div class="final-heart" aria-hidden="true">♥</div><div class="letter-text" style="margin:0 auto"><p>Happy two months, my Kushu. My heart is yours. I love you, and I'm not going anywhere just because we're having a hard time.</p><p>You're perfect to me exactly as you are—not because you have to be flawless, but because all of you is the person I love. No editing, no pretending, no earning it. I want you, and I want us.</p><p>When someone else notices me, it doesn't make me see anyone else in that way. I still want to open your snaps, hear about your day, and keep choosing you—in the big moments and in all the little ones. I'll keep showing you with the way I listen, speak, and care, not just in a pretty page.</p><p>If your thoughts ever feel tangled, you can bring them to me as they are. I might take a second to find my words, but I'll use every bit of my brain and heart to listen, understand, and work through the next step beside you.</p><p>One hard chapter doesn't erase how much you mean to me. In every ordinary breath and every day ahead, my heart is with you.</p></div><p class="letter-sign">Lob you. Loff you. Muah. — Aashu</p><div class="button-row" style="justify-content:center"><button class="action-button primary" id="finalNote" type="button">Send a little heart back into the sky</button><button class="action-button" type="button" data-go="0">Visit the beginning</button><a class="action-button whatsapp-button" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Send me a lob on WhatsApp 💚</a></div><p class="gentle-note">WhatsApp will open with a message ready for you to send. Nothing is sent until you tap Send.</p></section>`
    ];
    return `${heading}${pages[index]}`;
  }

  function updateNavigation() {
    nav.querySelectorAll(".chapter-link").forEach((button, index) => {
      button.setAttribute("aria-current", index === currentPage ? "page" : "false");
    });
    progressBar.style.width = `${((currentPage + 1) / chapters.length) * 100}%`;
    progressLabel.textContent = `Chapter ${currentPage + 1} of ${chapters.length}`;
    previous.disabled = currentPage === 0;
    next.disabled = currentPage === chapters.length - 1;
    const active = nav.querySelector(`[data-page="${currentPage}"]`);
    if (active && window.matchMedia("(min-width: 651px)").matches) active.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function openPage(index) {
    if (!Number.isInteger(index) || index < 0 || index >= chapters.length) return;
    currentPage = index;
    content.innerHTML = pageMarkup(index);
    content.style.animation = "none";
    void content.offsetWidth;
    content.style.animation = "";
    updateNavigation();
    rail.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.getElementById("pageStage").scrollTop = 0;
    window.scrollTo({ top: 0, behavior: "smooth" });
    initializeInteractions(index);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
  }

  function createLoveBurst(symbol) {
    const burst = document.createElement("span");
    burst.className = "love-burst";
    burst.textContent = symbol;
    burst.setAttribute("aria-hidden", "true");
    burst.style.left = `${15 + Math.random() * 70}%`;
    document.body.appendChild(burst);
    window.setTimeout(() => burst.remove(), 2400);
  }

  document.getElementById("loveTap").addEventListener("click", () => {
    showToast(loveMessages[loveMessageIndex]);
    loveMessageIndex = (loveMessageIndex + 1) % loveMessages.length;
    createLoveBurst(["♥", "💗", "💋", "💕"][Math.floor(Math.random() * 4)]);
  });

  function initializeInteractions(index) {
    if (index === 6) {
      const responses = {
        quiet: "Soft Landing · 01: One Slow Breath · 02: No Need to Explain · 03: I'm Right Here.",
        silly: "Giggle Loop · 01: Frog in Sunglasses · 02: The Croak-issant Incident · 03: Our Terrible Dance Moves.",
        hopeful: "Love Notes · 01: Your Name in the Stars · 02: A Little More Us · 03: Tomorrow Can Be Gentle.",
        cozy: "Blanket Burrito · 01: Warm Socks · 02: Tea Going Cold (Again) · 03: The Comfiest Corner.",
        date: "Our Tiny Date · 01: Meet Me by the Moon · 02: Popcorn Intermission · 03: One More Goodnight Kiss.",
        "miss-you": "Thinking of You · 01: A Snap from You · 02: The Distance Is Just a Number · 03: Saving You the Best Bite.",
        kiss: "Muah on Repeat · 01: Little Kiss · 02: Another Little Kiss · 03: Fine, One More.",
        brave: "I've Got You · 01: Take Your Time · 02: We Can Untangle This · 03: You Don't Have to Carry It Alone."
      };
      document.querySelectorAll("[data-song]").forEach(button => button.addEventListener("click", () => {
        document.querySelectorAll("[data-song]").forEach(item => item.classList.toggle("is-picked", item === button));
        document.getElementById("playlistResponse").textContent = responses[button.dataset.song];
      }));
    }
    if (index === 7) {
      const responses = {
        breathe: "In for a little count, out a little slower. That's enough.",
        tea: "Imagine holding the warmest mug. One quiet sip at a time.",
        blanket: "Officially approved: become a cozy, unreachable burrito.",
        laugh: "A frog walks into a bakery. It asks for a croak-issant. 🐸"
      };
      document.querySelectorAll("[data-comfort]").forEach(button => button.addEventListener("click", () => {
        document.querySelectorAll("[data-comfort]").forEach(item => item.classList.toggle("is-picked", item === button));
        document.getElementById("comfortResponse").textContent = responses[button.dataset.comfort];
      }));
    }
    if (index === 8) setupMemory();
    if (index === 9) setupPuzzle();
    if (index === 10) setupHearts();
    if (index === 11) {
      document.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => {
        const reveal = document.getElementById("quizReveal");
        reveal.textContent = button.dataset.answer === "right"
          ? "You got it! We started on 12 October, so two months later is 12 December. A tiny date worth celebrating. ♡"
          : "Close enough for a no-pressure quiz! Our date is 12 October 2026—and today makes two months. ♡";
        reveal.classList.add("is-visible");
      }));
    }
    if (index === 13) {
      const notes = {
        smile: "You deserve a smile simply because you're here. Here's a tiny one from me: 🙂",
        brave: "You have made it through every hard day so far. Take the next one gently.",
        lob: "Aashu is sending you one very respectful, no-pressure, long-distance muah. 💋"
      };
      document.querySelectorAll("[data-envelope]").forEach(button => button.addEventListener("click", () => {
        document.getElementById("envelopeMessage").textContent = notes[button.dataset.envelope];
      }));
    }
    if (index === 14) setupWord();
    if (index === 15) setupCompliments();
    if (index === 16) {
      const responses = {
        sunny: "I'm glad there's a little sunshine. Hope it sticks around.",
        cloudy: "Cloudy is still a real sky. You don't have to force the sun.",
        stormy: "That sounds heavy. Please be extra gentle with yourself today.",
        unsure: "You can figure it out later. For now, just being here is enough."
      };
      document.querySelectorAll("[data-mood]").forEach(button => button.addEventListener("click", () => {
        document.querySelectorAll("[data-mood]").forEach(item => item.classList.toggle("is-picked", item === button));
        document.getElementById("moodResponse").textContent = responses[button.dataset.mood];
      }));
    }
    if (index === 17) {
      const fortunes = [
        "The universe predicts a very respectable snack in your near future.",
        "A tiny win is approaching. It may be finding the comfy side of the pillow.",
        "Your lucky number is 2. Your lucky activity is absolutely doing less.",
        "The stars say somebody should tell you that you're a delight. (It is me. Hi.)",
        "A mysterious frog has placed you on its list of people who deserve a nice day."
      ];
      document.getElementById("newFortune").addEventListener("click", () => {
        const text = document.getElementById("fortuneText");
        const choices = fortunes.filter(fortune => fortune !== text.textContent);
        text.textContent = choices[Math.floor(Math.random() * choices.length)];
      });
    }
    if (index === 19) setupDateBuilder();
    if (index === 20) setupLoveQuiz();
    if (index === 21) setupKissCollector();
    if (index === 22) setupStarPostcard();
    if (index === 23) {
      document.getElementById("finalNote").addEventListener("click", () => {
        showToast("A tiny heart is on its way to the sky. Lob you, Kushu. ♥");
        createLoveBurst("♥");
        createLoveBurst("💋");
      });
    }

    content.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => openPage(Number(button.dataset.go))));
  }

  function setupMemory() {
    const symbols = ["🌙", "🌷", "🍰", "💌", "🌙", "🌷", "🍰", "💌"];
    const grid = document.getElementById("memoryGrid");
    const status = document.getElementById("memoryStatus");
    let first = null;
    let locked = false;
    let matches = 0;
    let turns = 0;
    function render() {
      const shuffled = symbols.slice().sort(() => Math.random() - .5);
      grid.innerHTML = shuffled.map((symbol, i) => `<button class="memory-card" type="button" data-symbol="${symbol}" aria-label="Hidden matching card ${i + 1}">♡</button>`).join("");
      first = null; locked = false; matches = 0; turns = 0;
      status.textContent = "Ready when you are.";
      grid.querySelectorAll(".memory-card").forEach(card => card.addEventListener("click", () => {
        if (locked || card.classList.contains("is-matched") || card === first || card.classList.contains("is-flipped")) return;
        card.textContent = card.dataset.symbol;
        card.classList.add("is-flipped");
        card.setAttribute("aria-label", `Card: ${card.dataset.symbol}`);
        if (!first) { first = card; return; }
        turns++;
        if (first.dataset.symbol === card.dataset.symbol) {
          first.classList.add("is-matched"); card.classList.add("is-matched");
          first = null; matches++;
          status.textContent = matches === 4 ? `All four pairs! Lovely matching, Kushu. (${turns} turns)` : `${matches} of 4 pairs found.`;
        } else {
          locked = true;
          const previousCard = first;
          first = null;
          status.textContent = "Not a pair this time—try another two.";
          window.setTimeout(() => {
            previousCard.classList.remove("is-flipped"); card.classList.remove("is-flipped");
            previousCard.textContent = "♡"; card.textContent = "♡";
            previousCard.setAttribute("aria-label", "Hidden matching card");
            card.setAttribute("aria-label", "Hidden matching card");
            locked = false;
          }, 750);
        }
      }));
    }
    document.getElementById("resetMemory").addEventListener("click", render);
    render();
  }

  function setupPuzzle() {
    const grid = document.getElementById("puzzleGrid");
    const status = document.getElementById("puzzleStatus");
    let tiles = [];
    let selected = null;
    function render() {
      tiles = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      for (let i = tiles.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
      }
      if (tiles.every((tile, i) => tile === i + 1)) [tiles[0], tiles[1]] = [tiles[1], tiles[0]];
      selected = null;
      status.textContent = "A tiny puzzle, no timer.";
      draw();
    }
    function draw() {
      grid.innerHTML = tiles.map((tile, index) => `<button class="puzzle-tile${tile === index + 1 ? " is-correct" : ""}${selected === index ? " is-selected" : ""}" type="button" data-tile="${index}" aria-label="Tile ${tile}, position ${index + 1}">${tile}</button>`).join("");
      grid.querySelectorAll(".puzzle-tile").forEach(button => button.addEventListener("click", () => {
        const position = Number(button.dataset.tile);
        if (selected === null) selected = position;
        else {
          [tiles[selected], tiles[position]] = [tiles[position], tiles[selected]];
          selected = null;
          if (tiles.every((tile, i) => tile === i + 1)) status.textContent = "All the pieces found home. You did it! ♡";
        }
        draw();
      }));
    }
    document.getElementById("resetPuzzle").addEventListener("click", render);
    render();
  }

  function setupHearts() {
    const game = document.getElementById("heartGame");
    const status = document.getElementById("heartStatus");
    function render() {
      game.innerHTML = Array.from({ length: 10 }, (_, i) => `<button class="heart-target" type="button" aria-label="Collect a heart" data-heart="${i}">${["♥", "♡", "💗", "💖", "💕", "♥", "💗", "♡", "💖", "💕"][i]}</button>`).join("");
      let found = 0;
      game.querySelectorAll(".heart-target").forEach(button => button.addEventListener("click", () => {
        if (button.classList.contains("is-caught")) return;
        button.classList.add("is-caught");
        button.disabled = true;
        found++;
        status.textContent = `${Math.min(found, 5)} of 5 collected${found >= 5 ? " · a whole pocketful of lob for you! ♡" : ""}`;
        if (found >= 5) game.querySelectorAll(".heart-target:not(.is-caught)").forEach(item => { item.disabled = true; });
      }));
      status.textContent = "0 of 5 collected";
    }
    document.getElementById("resetHearts").addEventListener("click", render);
    render();
  }

  function setupWord() {
    const slots = document.getElementById("wordSlots");
    const bank = document.getElementById("letterBank");
    const status = document.getElementById("wordStatus");
    function render() {
      const letters = ["K", "U", "S", "H", "U"];
      letters.sort(() => Math.random() - .5);
      slots.innerHTML = letters.map(() => `<span class="word-slot"></span>`).join("");
      bank.innerHTML = letters.map((letter, index) => `<button class="letter-chip" type="button" data-letter="${letter}" aria-label="Choose letter ${letter}" data-index="${index}">${letter}</button>`).join("");
      status.textContent = "The letters are a little mixed up.";
      bank.querySelectorAll(".letter-chip").forEach(button => button.addEventListener("click", () => {
        const empty = slots.querySelector(".word-slot:empty");
        if (!empty) return;
        empty.textContent = button.dataset.letter;
        button.disabled = true;
        if (Array.from(slots.children).every(slot => slot.textContent)) {
          status.textContent = Array.from(slots.children).map(slot => slot.textContent).join("") === "KUSHU"
            ? "Kushu! You found your very own nickname. ♡"
            : "Almost! Tap “Mix the letters” and give it another go.";
        }
      }));
    }
    document.getElementById("resetWord").addEventListener("click", render);
    render();
  }

  function setupCompliments() {
    const compliments = [
      "You make the world feel a little more interesting just by being in it.",
      "You deserve softness, especially on the days you find it hardest to ask for.",
      "There is no one else who is quite your particular, wonderful self.",
      "You don't need to earn rest. You are allowed to simply have it.",
      "I hope you know how much care and loveliness you carry, even quietly.",
      "Being honest about a hard day is its own kind of strength.",
      "You are more than any bad moment, misunderstanding, or rough patch.",
      "The world is lucky to have you in it, Kushu. This is simply true."
    ];
    let previousIndex = 0;
    document.getElementById("newCompliment").addEventListener("click", () => {
      let index = Math.floor(Math.random() * compliments.length);
      if (index === previousIndex) index = (index + 1) % compliments.length;
      previousIndex = index;
      document.getElementById("complimentText").innerHTML = `${compliments[index]}<small>a little reminder · from Aashu</small>`;
    });
  }

  function setupDateBuilder() {
    const choices = document.querySelectorAll("[data-date-part]");
    const selected = {};
    choices.forEach(button => {
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
      const part = button.dataset.datePart;
      choices.forEach(item => {
        if (item.dataset.datePart === part) {
          item.classList.toggle("is-picked", item === button);
          item.setAttribute("aria-pressed", String(item === button));
        }
      });
      selected[part] = button.dataset.dateChoice;
      });
    });
    document.getElementById("buildDate").addEventListener("click", () => {
      const reveal = document.getElementById("dateReveal");
      if (!selected.event || !selected.snack || !selected.detail) {
        reveal.textContent = "Choose one little thing from each row first—our date planner is very particular. 😉";
      } else {
        reveal.textContent = `Our tiny plan: ${selected.event}, ${selected.snack}, and ${selected.detail}. I bring the lob; you bring your perfect-you self. 💗`;
      }
      reveal.classList.add("is-visible");
    });
  }

  function setupLoveQuiz() {
    const questions = [
      {
        prompt: "When Kushu brings me a tangled thought, my first move is…",
        options: ["Listen, then figure out the next step together", "Request a spreadsheet in triplicate", "Dramatically faint onto a pillow"],
        answer: 0,
        note: "Correct. Listening first, thinking together, and probably bringing a snack."
      },
      {
        prompt: "When a snap from Kushu arrives, I…",
        options: ["Open it and smile at my favorite notification", "Ask the moon for permission", "Put it in a tiny museum"],
        answer: 0,
        note: "Obviously. Your snaps are my favorite little hello."
      },
      {
        prompt: "My highly advanced love language is…",
        options: ["Lob, loff, muah—and showing up", "Asking frogs for relationship advice", "Sending a formal memo"],
        answer: 0,
        note: "All of the above affection, minus the frog's legal advice."
      }
    ];
    const quiz = document.getElementById("loveQuiz");
    const status = document.getElementById("loveQuizStatus");
    const replay = document.getElementById("resetLoveQuiz");
    let questionIndex = 0;
    let score = 0;

    function render() {
      replay.hidden = questionIndex < questions.length;
      if (questionIndex >= questions.length) {
        quiz.innerHTML = `<p class="quiz-finish">You got ${score} out of ${questions.length}—and a whole lot of my heart. 💗</p>`;
        status.textContent = "Official result: Kushu is extremely lovable. No further testing required.";
        return;
      }
      const question = questions[questionIndex];
      quiz.innerHTML = `<p class="quiz-question">${questionIndex + 1} of ${questions.length} · ${question.prompt}</p><div class="quiz-options">${question.options.map((option, index) => `<button class="quiz-option" type="button" data-quiz-choice="${index}">${option}</button>`).join("")}</div>`;
      status.textContent = "Pick the answer that sounds most like your slightly-dumb, very devoted Aashu.";
      quiz.querySelectorAll("[data-quiz-choice]").forEach(button => button.addEventListener("click", () => {
        const answer = Number(button.dataset.quizChoice);
        quiz.querySelectorAll("[data-quiz-choice]").forEach(item => { item.disabled = true; });
        if (answer === question.answer) score++;
        status.textContent = answer === question.answer ? question.note : "Cute guess. The correct answer is still: I'll listen and stay beside you. 💗";
        questionIndex++;
        window.setTimeout(render, 700);
      }));
    }

    replay.addEventListener("click", () => {
      questionIndex = 0;
      score = 0;
      render();
    });
    render();
  }

  function setupKissCollector() {
    const button = document.getElementById("kissButton");
    const countLabel = document.getElementById("kissCount");
    const message = document.getElementById("kissMessage");
    const messages = [
      "One muah, carefully delivered with all my lob. 💋",
      "Another for your pocket. You're perfect just as you are. 💗",
      "A tiny kiss and a reminder: you don't have to carry hard days alone. 🫶",
      "Aashu's heart has officially gone all soft again. Muah! 💋",
      "Lob you, Kushu. This delivery comes with unlimited cuddly vibes. ♥"
    ];
    let delivered = 0;
    button.addEventListener("click", () => {
      delivered++;
      countLabel.textContent = `${delivered} ${delivered === 1 ? "muah" : "muahs"} delivered`;
      message.textContent = messages[(delivered - 1) % messages.length];
      createLoveBurst(["💋", "♥", "💕", "💗"][Math.floor(Math.random() * 4)]);
    });
  }

  function setupStarPostcard() {
    const game = document.getElementById("starGame");
    const status = document.getElementById("starStatus");
    const message = document.getElementById("starMessage");
    const notes = [
      "I wonder what the sky above you looks like tonight. I hope it's gentle.",
      "Different windows, same moon. I'm sending a little lob across the distance. ♥",
      "Even far away, I love getting these little glimpses into your day.",
      "If today felt heavy, you don't have to turn it into a bright day for me.",
      "Somewhere in my day, a little thought of you always turns up.",
      "I hope you find one small thing tonight that makes you smile.",
      "You are perfect to me exactly as you are, from wherever you are.",
      "No big speech—just me, thinking of you and wishing you a soft evening.",
      "When you're ready, tell me one thing you can see from your side of the sky."
    ];

    function render() {
      let found = 0;
      game.innerHTML = notes.map((_, index) =>
        `<button class="star-target" type="button" data-star="${index}" aria-label="Reveal postcard star ${index + 1}">✦</button>`
      ).join("");
      status.textContent = "0 of 5 stars collected";
      message.textContent = "";
      game.querySelectorAll(".star-target").forEach(button => button.addEventListener("click", () => {
        if (button.disabled || found >= 5) return;
        button.disabled = true;
        button.classList.add("is-found");
        found++;
        message.textContent = notes[Number(button.dataset.star)];
        status.textContent = found === 5
          ? "5 of 5 stars collected · a little postcard, all the way from me to you. ♥"
          : `${found} of 5 stars collected`;
        if (found === 5) {
          game.querySelectorAll(".star-target:not(:disabled)").forEach(star => { star.disabled = true; });
        }
      }));
    }

    document.getElementById("resetStars").addEventListener("click", render);
    render();
  }

  document.getElementById("lightCandle").addEventListener("click", () => {
    if (isLighting) return;
    isLighting = true;
    welcome.classList.add("is-lighting");
    wash.classList.add("is-glowing");
    window.setTimeout(() => {
      welcome.classList.add("is-leaving");
      shell.classList.add("is-open");
      shell.setAttribute("aria-hidden", "false");
      document.body.classList.remove("is-locked");
      openPage(0);
      window.setTimeout(() => {
        welcome.hidden = true;
        wash.classList.add("is-fading");
        window.setTimeout(() => wash.remove(), 2600);
      }, 1100);
    }, 1400);
  });

  nav.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (button) openPage(Number(button.dataset.page));
  });
  previous.addEventListener("click", () => openPage(currentPage - 1));
  next.addEventListener("click", () => openPage(currentPage + 1));
  document.getElementById("brandHome").addEventListener("click", event => { event.preventDefault(); openPage(0); });
  menuToggle.addEventListener("click", () => {
    const isOpen = rail.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("keydown", event => {
    if (!shell.classList.contains("is-open")) return;
    if (event.key === "Escape" && rail.classList.contains("is-open")) {
      rail.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
    if (event.altKey && event.key === "ArrowRight") openPage(Math.min(currentPage + 1, chapters.length - 1));
    if (event.altKey && event.key === "ArrowLeft") openPage(Math.max(currentPage - 1, 0));
  });

  openPage(0);
})();