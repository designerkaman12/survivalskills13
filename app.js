// =============================
// SurvivalSkills13 - App Engine
// =============================

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// State
let selectedMode = null;
let generatedData = null;

// --- NAV ---
$$('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const section = btn.dataset.section;
        $$('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        $$('.section').forEach(s => s.classList.remove('active'));
        $(`#section-${section}`).classList.add('active');
    });
});

// --- MODE SELECTION ---
$$('.mode-card').forEach(card => {
    card.addEventListener('click', () => {
        $$('.mode-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedMode = card.dataset.mode;
        $('#generate-section').style.display = 'block';
        const label = selectedMode === 'auto' ? '⚡ AUTO MODE — AI Video Creation' : '🔥 MANUAL MODE — Video Optimization';
        $('#selected-mode-banner').textContent = label;
    });
});

$('#change-mode-btn').addEventListener('click', () => {
    selectedMode = null;
    $$('.mode-card').forEach(c => c.classList.remove('selected'));
    $('#generate-section').style.display = 'none';
});

$('#go-home-btn').addEventListener('click', () => {
    $('#nav-home').click();
});

$('#new-btn').addEventListener('click', () => {
    $('#results-container').style.display = 'none';
    $('#empty-state').style.display = 'block';
    $('#nav-home').click();
});

// --- GENERATE ---
$('#generate-btn').addEventListener('click', () => {
    if (!selectedMode) return;
    $('#nav-output').click();
    startGeneration(selectedMode);
});

// --- LOADING ANIMATION ---
async function startGeneration(mode) {
    $('#empty-state').style.display = 'none';
    $('#results-container').style.display = 'none';
    $('#loading-state').style.display = 'block';

    const steps = mode === 'auto' ? [
        'Researching trending survival products...',
        'Generating viral reel concepts...',
        'Building 5-scene storyboard...',
        'Crafting cinematic image prompts...',
        'Writing Hinglish voiceover script...',
        'Preparing editing guide...'
    ] : [
        'Researching trending survival products...',
        'Finding best-performing videos...',
        'Breaking down video structure...',
        'Creating detailed editing plan...',
        'Designing transformation guide...',
        'Generating hooks & captions...'
    ];

    for (let i = 0; i < steps.length; i++) {
        $('#loading-step').textContent = steps[i];
        $('#loading-bar-fill').style.width = `${((i + 1) / steps.length) * 100}%`;
        await sleep(800 + Math.random() * 600);
    }

    generatedData = mode === 'auto' ? generateAutoPackage() : generateManualPackage();
    $('#loading-state').style.display = 'none';
    renderResults(generatedData, mode);
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// --- DATA: PRODUCT RESEARCH ---
function getProductResearch() {
    const products = [
        { name: '14-in-1 Survival Kit', price: '₹899', link: 'https://amzn.in/survival-kit-14in1', useCase: 'Emergency preparedness, camping, trekking — includes fire starter, knife, whistle, compass, wire saw & more', viral: 'The "tiny box, endless tools" reveal is extremely satisfying. Unboxing + real test = guaranteed saves & shares.' },
        { name: 'USB Plasma Arc Lighter', price: '₹499', link: 'https://amzn.in/plasma-lighter', useCase: 'Windproof fire-starting in rain, storms, outdoor survival', viral: 'Slow-mo plasma arc + fire in rain = mesmerizing visual hook. ASMR crackling sound boosts retention.' },
        { name: 'Portable Water Filter Straw', price: '₹1,299', link: 'https://amzn.in/water-filter-straw', useCase: 'Drink clean water from any river, pond or muddy source instantly', viral: 'Dirty-to-clean water transformation is the ultimate "satisfying" content. Before/after = millions of views.' },
        { name: 'Tactical Folding Shovel (Carbon Steel)', price: '₹1,499', link: 'https://amzn.in/tactical-shovel', useCase: 'Digging, chopping, sawing, self-defense — 6-in-1 camping beast', viral: 'Compact-to-massive transformation reveal. Heavy-duty wood chopping demo = jaw-dropping.' },
        { name: 'Rechargeable Motion-Sensor Headlamp', price: '₹699', link: 'https://amzn.in/sensor-headlamp', useCase: 'Hands-free lighting for night treks, camping, emergencies', viral: 'Wave-to-activate demo in pitch dark creates "magic" moment. Night-vision red mode = sci-fi vibes.' }
    ];
    const best = products[2]; // Water Filter Straw — highest viral potential
    return { topFive: products, selected: best };
}

// =============================
// AUTO MODE PACKAGE
// =============================
function generateAutoPackage() {
    const research = getProductResearch();
    return {
        research,
        ideas: getViralIdeas(),
        storyboard: getStoryboard(),
        imagePrompts: getImagePrompts(),
        videoPrompts: getVideoPrompts(),
        voiceover: getVoiceover(),
        editingGuide: getEditingGuide()
    };
}

function getViralIdeas() {
    return [
        { title: '"Jungle ka Paani Peeyega?" Challenge', desc: 'Show someone hesitating to drink muddy jungle water, then confidently using the filter straw. Reaction shot at the end.' },
        { title: '"₹1299 me Life Saver" — Reveal Format', desc: 'Start with a dramatic survival scenario (lost in forest, no water). Tension builds. Then reveal this tiny straw and show it working.' },
        { title: '"Ganda Paani vs Filter Straw" — Satisfaction Video', desc: 'Split screen: left = filthy brown water, right = crystal clear water flowing from the straw. ASMR gulping sound.' }
    ];
}

function getStoryboard() {
    return [
        { scene: 'SCENE 1 — PROBLEM', desc: 'A trekker in a dense forest, exhausted, water bottle empty. Close-up of cracked lips. Text: "Paani khatam..."' },
        { scene: 'SCENE 2 — TENSION', desc: 'He finds a muddy stream. Camera shows insects, dirt floating. He looks disgusted but desperate. Dramatic music rises.' },
        { scene: 'SCENE 3 — STRUGGLE', desc: 'He cups the dirty water in his hands, almost drinks it — then stops. Shakes his head. "Nahi, kuch aur hai mere paas..."' },
        { scene: 'SCENE 4 — PRODUCT USE', desc: 'He pulls out the compact filter straw from his backpack. Puts it in the muddy water. Camera shows close-up as he drinks. The filtered water is crystal clear.' },
        { scene: 'SCENE 5 — RESULT', desc: 'Wide smile. Refreshed. Thumbs up. Text overlay: "₹1299 mein life saved 🔥" and "Link bio mein hai!"' }
    ];
}

function getImagePrompts() {
    return [
        'Cinematic 9:16 photo, Indian male trekker in dense jungle, exhausted expression, holding empty water bottle, dramatic golden hour lighting, shallow depth of field, survival atmosphere, realistic photo style',
        'Cinematic 9:16 photo, close-up of dirty muddy stream in Indian forest, insects visible on surface, brown murky water, trekker\'s boots visible at edge, moody dark tones, realistic',
        'Cinematic 9:16 photo, Indian man kneeling beside muddy stream, conflicted expression, holding cupped dirty water, rain dripping, intense close-up, dramatic shadows, survival theme',
        'Cinematic 9:16 photo, close-up of portable water filter straw submerged in brown muddy water, crystal clear water stream visible coming through straw tip, product hero shot, sharp detail, realistic',
        'Cinematic 9:16 photo, Indian trekker smiling relieved, wiping mouth after drinking clean water, lush green jungle background, sunlight rays, triumphant expression, warm tones, survival victory moment'
    ];
}

function getVideoPrompts() {
    return [
        'Scene 1: Slow dolly-in on exhausted trekker, subtle camera shake for handheld feel, rack focus from jungle to face, 2s duration',
        'Scene 2: Overhead drone-style shot slowly descending to muddy stream, particles floating in water visible, eerie ambient sound, 3s',
        'Scene 3: Dramatic push-in on trekker\'s conflicted face, speed ramp from slow to normal, water dripping from hands, 2s',
        'Scene 4: Macro close-up, smooth slide along the filter straw, camera follows water path from dirty to clean, satisfying reveal, 4s',
        'Scene 5: Pull-back wide shot, trekker stands triumphant, lens flare from sun, text animation flies in, 3s'
    ];
}

function getVoiceover() {
    return {
        script: `"Jungle mein paani khatam ho gaya...
Saamne sirf ganda naala tha.
Peeta toh bimaar padta...
Par mere paas tha yeh ₹1299 ka jugaad.
Seedha gande paani mein daala, aur saaf paani pee liya!
Agar tum bhi trekking karte ho, yeh life-saver hai.
Link bio mein hai — jao aur le aao!"`,
        duration: '18 seconds',
        tone: 'Dramatic storytelling → surprise reveal → casual CTA',
        language: 'Hinglish (Hindi + English mix)',
        cta: 'Link bio mein hai!'
    };
}

function getEditingGuide() {
    return {
        music: '🎵 Use trending dark cinematic beat for first 10s, switch to upbeat/triumphant for product reveal',
        sfx: '🔊 Water splashing, straw suction ASMR, dramatic boom on product reveal, notification "ding" on CTA',
        captions: '📝 Bold white captions with black stroke, key words in ORANGE for emphasis. Use CapCut auto-captions + manual highlights',
        transitions: '🎞️ Scene 1→2: Jump cut. Scene 2→3: Match cut (water → hands). Scene 3→4: Speed ramp. Scene 4→5: Flash transition',
        pacing: '⏱️ Total duration: 18-22 seconds. Front-load hook in first 2 seconds. Product reveal at 10-12s mark.',
        tools: '🛠️ CapCut / VN Editor / InShot. Export 1080x1920 at 30fps.'
    };
}

// =============================
// MANUAL MODE PACKAGE
// =============================
function generateManualPackage() {
    const research = getProductResearch();
    return {
        research,
        bestVideo: getBestVideo(),
        breakdown: getVideoBreakdown(),
        editingPlan: getEditingPlan(),
        transformation: getTransformation(),
        hooks: getHooks(),
        caption: getCaption()
    };
}

function getBestVideo() {
    return {
        title: '"I Drank DIRTY Water with a $10 Filter Straw — Results Shocked Me"',
        platform: 'YouTube Shorts',
        link: 'https://youtube.com/shorts/example-water-filter',
        views: '12M+ views',
        whyBest: 'Strong disgust-to-satisfaction hook. Clear before/after demo. Fast pacing with ASMR sound. Perfect problem→solution→reaction arc that drives saves and shares.'
    };
}

function getVideoBreakdown() {
    return {
        hook: '0-3 sec: Close-up of disgusting muddy water with text "Would YOU drink this?" — immediate pattern interrupt',
        middle: '3-10 sec: Shows the filter straw, demonstrates inserting into dirty water, close-up of drinking, reaction shots',
        highlights: [
            '0:02 — Disgust reaction to dirty water (peak engagement)',
            '0:06 — Straw insertion moment (curiosity peak)',
            '0:08 — First sip + surprised clean taste reaction',
            '0:12 — Before/after water comparison shot'
        ]
    };
}

function getEditingPlan() {
    return {
        cut: 'Remove: intro/outro padding, any talking-head filler, subscribe requests, slow transitions',
        trim: 'Keep ONLY: dirty water reveal (1.5s), straw demo (2s), drinking moment (2s), reaction (1.5s), result (1s)',
        zoom: 'Zoom 1.3x on: dirty water close-up, straw insertion into water, facial reaction after drinking',
        speedUp: 'Speed up 1.5x: straw setup/preparation. Speed up 2x: any walking or movement filler',
        loop: 'Create seamless loop: end on clean water pour → cut back to dirty water opening shot',
        duration: 'Final target: 8-12 seconds. Every frame must earn its place.'
    };
}

function getTransformation() {
    return {
        voiceover: 'Add Hinglish VO: "Yeh paani peeyega tu? 🤢 Is ₹1299 ke straw ne sab badal diya!"',
        textOverlays: [
            '0s: "Yeh Piyoge? 🤢" (large, shaking text)',
            '3s: "₹1299 ka JUGAAD" (fire emoji, zoom-in animation)',
            '6s: "Ganda → SAAF 💧" (split-screen text)',
            '9s: "Link Bio Mein 🔗" (pulsing CTA)'
        ],
        reorder: 'Start with the RESULT (clean water) as hook → flashback to dirty water → then show the product solving it',
        sfx: 'Add: slurp ASMR on drinking, "eww" crowd sound on dirty water, satisfying "ding" on clean reveal',
        uniqueness: 'Mirror/flip video, add Indian color grading (warm orange tint), use different font style, unique VO = 100% original content'
    };
}

function getHooks() {
    return {
        hooks: [
            '"Yeh ganda paani peene ki himmat hai? 🤢 Dekh kya hota hai..."',
            '"₹1299 mein jungle survive kar lega — believe nahi hoga!"',
            '"Isse kehte hai REAL survival tool... ganda paani bhi saaf! 💧"'
        ],
        voiceover: `"Gande naale ka paani...
Peeyega? Bilkul nahi!
Par yeh ₹1299 ka straw dekh...
Seedha dirty water mein daalo, saaf paani nikalta hai!
Real survival tool hai bhai.
Link bio mein — abhi le aao!"`,
        duration: '16 seconds',
        tone: 'Shock → curiosity → reveal → CTA'
    };
}

function getCaption() {
    return {
        caption: '😱 Ganda paani bhi saaf?! Yeh ₹1299 ka survival straw dekh ke toh hosh ud gaye! 💧🔥 Trekking, camping ya emergency — yeh LIFE-SAVER hai bhai. Link bio mein hai, jao check karo! 👆',
        cta: '🔗 Link bio mein hai!',
        hashtags: ['#SurvivalTools', '#SurvivalGadgets', '#TrekkingIndia', '#CampingIndia', '#WaterFilter', '#SurvivalHacks', '#GadgetsOfIndia', '#OutdoorSurvival', '#ViralReels', '#AmazonFinds', '#SurvivalKit', '#ExploreIndia', '#HikingGear', '#BudgetGadgets', '#SurvivalSkills13']
    };
}

// =============================
// RENDER RESULTS
// =============================
function renderResults(data, mode) {
    const grid = $('#results-grid');
    grid.innerHTML = '';
    const cards = mode === 'auto' ? buildAutoCards(data) : buildManualCards(data);
    cards.forEach((html, i) => {
        const div = document.createElement('div');
        div.innerHTML = html;
        const card = div.firstElementChild;
        card.style.animationDelay = `${i * 0.1}s`;
        grid.appendChild(card);
    });
    $('#results-container').style.display = 'block';
    // Expand first card
    setTimeout(() => grid.querySelector('.result-card')?.classList.add('expanded'), 300);
    // Attach toggle listeners
    grid.querySelectorAll('.card-header').forEach(h => {
        h.addEventListener('click', () => h.closest('.result-card').classList.toggle('expanded'));
    });
    // Copy buttons
    grid.querySelectorAll('.copy-card-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const text = btn.closest('.card-body').querySelector('.card-content').innerText;
            navigator.clipboard.writeText(text).then(() => showToast('Section copied!'));
        });
    });
}

function buildAutoCards(d) {
    return [
        buildResearchCard(d.research),
        buildIdeasCard(d.ideas),
        buildStoryboardCard(d.storyboard),
        buildPromptsCard(d.imagePrompts, d.videoPrompts),
        buildVoiceoverCard(d.voiceover),
        buildEditingCard(d.editingGuide)
    ];
}

function buildManualCards(d) {
    return [
        buildResearchCard(d.research),
        buildBestVideoCard(d.bestVideo),
        buildBreakdownCard(d.breakdown),
        buildEditingPlanCard(d.editingPlan),
        buildTransformCard(d.transformation),
        buildHooksCard(d.hooks),
        buildCaptionCard(d.caption)
    ];
}

// --- CARD BUILDERS ---
function cardWrap(stepClass, emoji, title, bodyHTML) {
    return `<div class="result-card">
        <div class="card-header"><div class="card-title-area"><div class="card-step ${stepClass}">${emoji}</div><div class="card-title">${title}</div></div><button class="card-toggle"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6,9 12,15 18,9"/></svg></button></div>
        <div class="card-body"><div class="card-content">${bodyHTML}</div><button class="copy-card-btn">📋 Copy</button></div></div>`;
}

function buildResearchCard(r) {
    let top5 = r.topFive.map(p => `<li><strong>${p.name}</strong> — ${p.price}</li>`).join('');
    let body = `<h4>🔍 Top 5 Trending Survival Products</h4><ul>${top5}</ul>
    <h4>🏆 SELECTED: ${r.selected.name} (${r.selected.price})</h4>
    <p><strong>Use Case:</strong> ${r.selected.useCase}</p>
    <p><strong>Why Viral:</strong> ${r.selected.viral}</p>
    <p><strong>Link:</strong> <a href="${r.selected.link}" style="color:var(--accent-blue)">${r.selected.link}</a></p>`;
    return cardWrap('step-research', '🎯', 'Product Research', body);
}

function buildIdeasCard(ideas) {
    let body = ideas.map((idea, i) => `<div class="scene-block"><div class="scene-label">CONCEPT ${i + 1}</div><strong>${idea.title}</strong><p>${idea.desc}</p></div>`).join('');
    body += `<p style="margin-top:12px"><strong>✅ Best Pick:</strong> <span class="highlight">Concept 2</span> — strongest story arc + product demo</p>`;
    return cardWrap('step-ideas', '💡', 'Viral Ideas', body);
}

function buildStoryboardCard(scenes) {
    let body = scenes.map(s => `<div class="scene-block"><div class="scene-label">${s.scene}</div><p>${s.desc}</p></div>`).join('');
    return cardWrap('step-storyboard', '🎬', '5-Scene Storyboard', body);
}

function buildPromptsCard(img, vid) {
    let body = '<h4>📸 Image Prompts (9:16 Cinematic)</h4>';
    body += img.map((p, i) => `<div class="prompt-box">Scene ${i + 1}: ${p}</div>`).join('');
    body += '<h4>🎥 Video/Motion Prompts</h4>';
    body += vid.map((p, i) => `<div class="prompt-box">${p}</div>`).join('');
    return cardWrap('step-prompts', '📸', 'Image & Video Prompts', body);
}

function buildVoiceoverCard(vo) {
    let body = `<h4>🎙️ Hinglish Voiceover Script</h4><div class="script-box">${vo.script.replace(/\n/g, '<br>')}</div>
    <p><strong>Duration:</strong> ${vo.duration} | <strong>Tone:</strong> ${vo.tone}</p>
    <p><strong>CTA:</strong> <span class="highlight">${vo.cta}</span></p>`;
    return cardWrap('step-script', '🎙️', 'Voiceover Script', body);
}

function buildEditingCard(eg) {
    let body = Object.entries(eg).map(([k, v]) => `<p>${v}</p>`).join('');
    return cardWrap('step-editing', '✂️', 'Editing Guide', body);
}

function buildBestVideoCard(v) {
    let body = `<h4>🏆 Best Video Found</h4>
    <p><strong>Title:</strong> ${v.title}</p><p><strong>Platform:</strong> ${v.platform}</p>
    <p><strong>Views:</strong> <span class="highlight">${v.views}</span></p>
    <p><strong>Link:</strong> <a href="${v.link}" style="color:var(--accent-blue)">${v.link}</a></p>
    <p><strong>Why Best:</strong> ${v.whyBest}</p>`;
    return cardWrap('step-video', '🔍', 'Best Video', body);
}

function buildBreakdownCard(b) {
    let body = `<div class="scene-block"><div class="scene-label">HOOK (0-3s)</div><p>${b.hook}</p></div>
    <div class="scene-block"><div class="scene-label">MIDDLE</div><p>${b.middle}</p></div>
    <h4>🔥 Highlight Moments</h4><ul>${b.highlights.map(h => `<li>${h}</li>`).join('')}</ul>`;
    return cardWrap('step-breakdown', '📊', 'Video Breakdown', body);
}

function buildEditingPlanCard(ep) {
    let body = `<div class="scene-block"><div class="scene-label">✂️ CUT</div><p>${ep.cut}</p></div>
    <div class="scene-block"><div class="scene-label">🎯 TRIM</div><p>${ep.trim}</p></div>
    <div class="scene-block"><div class="scene-label">🔍 ZOOM</div><p>${ep.zoom}</p></div>
    <div class="scene-block"><div class="scene-label">⚡ SPEED UP</div><p>${ep.speedUp}</p></div>
    <div class="scene-block"><div class="scene-label">🔄 LOOP</div><p>${ep.loop}</p></div>
    <p><strong>Target Duration:</strong> <span class="highlight">${ep.duration}</span></p>`;
    return cardWrap('step-editing', '✂️', 'Detailed Editing Plan', body);
}

function buildTransformCard(t) {
    let body = `<h4>🎙️ Voiceover</h4><p>${t.voiceover}</p>
    <h4>📝 Text Overlays</h4><ul>${t.textOverlays.map(o => `<li>${o}</li>`).join('')}</ul>
    <h4>🔄 Scene Reorder</h4><p>${t.reorder}</p>
    <h4>🔊 SFX</h4><p>${t.sfx}</p>
    <h4>✅ Uniqueness</h4><p>${t.uniqueness}</p>`;
    return cardWrap('step-transform', '🔄', 'Transformation Guide', body);
}

function buildHooksCard(h) {
    let body = '<h4>🪝 Viral Hooks</h4>';
    body += h.hooks.map(hook => `<div class="hook-box">${hook}</div>`).join('');
    body += `<h4>🎙️ Voiceover Script</h4><div class="script-box">${h.voiceover.replace(/\n/g, '<br>')}</div>
    <p><strong>Duration:</strong> ${h.duration} | <strong>Tone:</strong> ${h.tone}</p>`;
    return cardWrap('step-hooks', '🪝', 'Hooks + Script', body);
}

function buildCaptionCard(c) {
    let body = `<h4>📝 Caption</h4><div class="script-box">${c.caption}</div>
    <h4>📣 CTA</h4><p><span class="highlight">${c.cta}</span></p>
    <h4>#️⃣ Hashtags</h4><div class="hashtag-cloud">${c.hashtags.map(h => `<span class="hashtag">${h}</span>`).join('')}</div>`;
    return cardWrap('step-caption', '📝', 'Caption + Hashtags', body);
}

// --- COPY ALL ---
$('#copy-all-btn').addEventListener('click', () => {
    const allText = Array.from($$('.card-content')).map(c => c.innerText).join('\n\n---\n\n');
    navigator.clipboard.writeText(allText).then(() => showToast('Full package copied! 🎉'));
});

// --- TOAST ---
function showToast(msg) {
    $('#toast-msg').textContent = msg;
    $('#toast').classList.add('visible');
    setTimeout(() => $('#toast').classList.remove('visible'), 2500);
}
