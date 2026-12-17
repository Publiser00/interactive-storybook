
(() => {
  const library = document.getElementById('tori-library');
  const shelf = library.querySelector('.ts-library-shelf');
  const bookList = library.querySelector('.ts-landscape-spread');
  const preview = library.querySelector('.ts-library-preview');
  const previewCover = preview.querySelector('.ts-library-preview-cover');
  const previewTitle = preview.querySelector('.ts-library-preview-title');
  const readingOptions = preview.querySelector('.ts-library-reading-options');
  const continueFromPreview = preview.querySelector('.ts-library-continue');
  const closePreviewButton = preview.querySelector('.ts-library-close');
  const readerPanel = library.querySelector('.ts-library-reader');
  const backToShelf = library.querySelector('.ts-library-back');
  const root = document.getElementById('tori-story');
  const stage = root.querySelector('.ts-stage');
  const backdrop = root.querySelector('.ts-backdrop');
  const rabbit = root.querySelector('.ts-rabbit');
  const targetArea = root.querySelector('.ts-targets');
  const tray = root.querySelector('.ts-tray');
  const choiceArea = root.querySelector('.ts-choices') ?? stage.appendChild(document.createElement('div'));
  choiceArea.className = 'ts-choices';
  choiceArea.hidden = true;
  const choicePrompt = document.createElement('p');
  choicePrompt.id = 'tori-choice-prompt';
  choicePrompt.className = 'ts-choice-prompt';
  choicePrompt.hidden = true;
  choiceArea.before(choicePrompt);
  const choiceHint = document.createElement('p');
  choiceHint.className = 'ts-choice-hint';
  choiceHint.setAttribute('aria-hidden', 'true');
  choiceHint.hidden = true;
  choiceArea.after(choiceHint);
  const finale = root.querySelector('.ts-finale');
  const effects = root.querySelector('.ts-effects');
  const caption = root.querySelector('.ts-story-caption');
  const storyCopy = root.querySelector('.ts-story-copy');
  const previousPage = root.querySelector('.ts-prev-page');
  const nextPage = root.querySelector('.ts-next-page');
  const status = root.querySelector('.ts-status');
  const assets = JSON.parse(document.getElementById('tori-story-assets').textContent);
  const readerAudio = createReaderAudio();
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const planStory = '달이 뜨면 개울 건너에서 만나자! 친구들은 소풍을 약속했어요.';
  const departureStory = {
    meadow: '“개울가 풀밭으로 가자!”',
    hill: '“달맞이 언덕으로 가자!”'
  };
  const names = {
    round_flower: '동그란 꽃', triangle_flower: '세모 꽃', square_flower: '네모 꽃',
    red_lantern: '빨간 등불', yellow_lantern: '노란 등불', blue_lantern: '파란 등불',
    small_stone: '작은 돌', large_stone: '큰 돌', apple: '사과', pear: '배', raspberry: '산딸기',
    short_plank: '짧은 나무판', long_plank: '긴 나무판', folded_mat: '접은 돗자리'
  };
  const scenes = [
    {
      id: 'flags', rabbit: [13, 80, 15],
      story: '비가 그쳤어요. 그런데 소풍에 가져갈 종이꽃이 바람에 흩어졌어요!',
      prompt: '비에 흩어진 꽃 장식을 주워요. 꽃의 겉모양을 보고 동그라미, 세모, 네모끼리 바구니에 담아요.',
      done: '꽃 장식을 모두 모았어요. 토리가 꽃을 수레에 실었어요.',
      pieces: ['triangle_flower', 'round_flower', 'square_flower', 'round_flower', 'square_flower', 'triangle_flower'],
      alternateArt: true,
      targets: [
        { kind: 'basket', match: 'round_flower', label: '동그라미 꽃 바구니', xyw: [31, 59, 18], max: 2 },
        { kind: 'basket', match: 'triangle_flower', label: '세모 꽃 바구니', xyw: [53, 59, 18], max: 2 },
        { kind: 'basket', match: 'square_flower', label: '네모 꽃 바구니', xyw: [75, 59, 18], max: 2 }
      ]
    },
    {
      id: 'lights', rabbit: [13, 80, 15],
      prompt: '개울가가 어두워요. 등불을 골라 같은 색의 자리에 놓아요.',
      done: '등불이 켜져 개울가가 보여요.',
      pieces: ['blue_lantern', 'red_lantern', 'yellow_lantern', 'blue_lantern', 'yellow_lantern', 'red_lantern'],
      targets: [
        { kind: 'lantern', match: 'red_lantern', label: '빨간 등불 자리', xyw: [28, 56, 16], max: 2 },
        { kind: 'lantern', match: 'yellow_lantern', label: '노란 등불 자리', xyw: [50, 53, 16], max: 2 },
        { kind: 'lantern', match: 'blue_lantern', label: '파란 등불 자리', xyw: [72, 56, 16], max: 2 }
      ]
    },
    {
      id: 'bridge', rabbit: [16, 84, 16],
      story: '토리는 수레를 세우고 과일 꾸러미를 챙겼어요. 개울 건너 친구들이 손을 흔들었어요.',
      prompt: '토리가 개울을 건너야 해요. 돌을 골라 같은 모양의 빈자리에 놓아요.',
      done: '징검다리가 완성됐어요. 토리가 돌을 밟고 건너요.',
      pieces: ['small_stone', 'large_stone'],
      targets: [
        { kind: 'stone', match: 'small_stone', label: '작은 돌 자리', xyw: [45, 62, 11.8], max: 1 },
        { kind: 'stone', match: 'large_stone', label: '큰 돌 자리', xyw: [62, 56.5, 16], max: 1 }
      ]
    },
    {
      id: 'fruit', rabbit: [12, 79, 14],
      prompt: '친구들이 소풍을 기다려요. 세 친구의 접시에 사과를 두 개씩 나눠요.',
      done: '친구들이 사과를 두 개씩 받았어요. 꽃 장식과 등불을 걸고 소풍을 시작해요!',
      pieces: Array(6).fill('apple'),
      targets: [
        { kind: 'plate', match: 'apple', label: '왼쪽 친구의 접시', xyw: [33, 67, 17.5], max: 2 },
        { kind: 'plate', match: 'apple', label: '가운데 친구의 접시', xyw: [54, 67, 17.5], max: 2 },
        { kind: 'plate', match: 'apple', label: '오른쪽 친구의 접시', xyw: [74, 67, 17.5], max: 2 }
      ]
    },
    { id: 'cargo', rabbit: [13, 80, 15], story: '꽃을 모았어요. 이제 친구들과 나눌 과일을 챙겨요.' },
    { id: 'setup', rabbit: [13, 80, 15] }
  ];

  const route = ['plan', 'location', 'flags-story', 'flags', 'cargo-story', 'produce', 'cargo', 'lights-story', 'lights',
    'bridge-story', 'material', 'bridge', 'fruit-story', 'fruit', 'setup', 'ending'];
  const oldRoute = ['plan', 'flags-story', 'flags', 'lights-story', 'lights', 'bridge-story', 'bridge', 'fruit-story', 'fruit', 'ending'];
  const choicePages = {
    location: {
      prompt: '달을 보러 어디로 갈까요?', backdrop: 'plan_scene', depends: [5],
      options: [
        ['meadow', '개울가 풀밭', 'meadow_setup_scene', '풀밭에서는 물에 비친 달을 봐요!'],
        ['hill', '달맞이 언덕', 'hill_setup_scene', '언덕 꽃밭에 앉아 떠오르는 달을 봐요!']
      ]
    },
    produce: {
      prompt: '어떤 과일 꾸러미를 가져갈까요?', backdrop: 'fruit_picker_scene', depends: [4, 3],
      options: [
        ['apple', '사과', 'apple', '아삭한 사과를 친구들과 나눠요.'],
        ['pear', '배', 'pear', '달콤한 배를 친구들과 나눠요.'],
        ['raspberry', '산딸기', 'raspberry', '새콤한 산딸기를 친구들과 나눠요.']
      ]
    },
    material: {
      prompt: '어느 다리로 건널까요?', backdrop: 'wood', depends: [2],
      options: [
        ['wood', '나무다리', 'wood', '길이가 다른 판자를 맞춰 건너요.'],
        ['stone', '징검돌', 'bridge_scene', '크기가 다른 돌을 맞춰 총총 건너요.']
      ]
    }
  };
  const defaultChoices = { location: 'meadow', produce: 'apple', material: 'stone' };
  const choices = {};
  const visited = new Set();
  const completed = new Set();
  const history = scenes.map(() => ({ placements: [], selection: null }));
  const chosen = key => toriPractice?.choices[key] ?? choices[key] ?? defaultChoices[key];
  const activeHistory = index => toriPractice?.entry ?? history[index];

  function sceneAt(index) {
    const scene = scenes[index];
    const fruit = chosen('produce');
    if (scene.id === 'fruit') {
      return { ...scene, pieces: Array(6).fill(fruit), targets: scene.targets.map(target => ({ ...target, match: fruit })),
        prompt: `친구들의 접시에 ${names[fruit]}를 두 개씩 나눠요.`, done: '친구들에게 과일을 골고루 나누어 주었어요.' };
    }
    if (scene.id === 'bridge' && chosen('material') === 'wood') {
      return { ...scene, rabbit: [17, 65, 14], backdrop: 'wood', pieces: ['short_plank', 'long_plank'],
        targets: [
          { kind: 'plank', match: 'short_plank', label: '짧은 나무판 자리', xyw: [40.5, 49.2, 14], paintWidth: 4.8, paintOffset: 0.7, max: 1 },
          { kind: 'plank', match: 'long_plank', label: '긴 나무판 자리', xyw: [59.3, 49.2, 14], paintWidth: 9.3, paintOffset: -1.5, max: 1 }
        ], prompt: '길이가 맞는 자리에 나무판을 놓아요.', done: '나무다리가 완성됐어요. 토리가 다리를 건너요.' };
    }
    if (scene.id === 'setup') {
      const hill = chosen('location') === 'hill';
      const targets = hill ? [[41, 47], [65, 47], [35, 71], [71, 71]].map(([x, y], corner) => ({
        kind: 'corner', match: 'small_stone', label: ['왼쪽 위', '오른쪽 위', '왼쪽 아래', '오른쪽 아래'][corner] + ' 돗자리 모서리', xyw: [x, y, 6], max: 1
      })) : [{ kind: 'mat', match: 'folded_mat', mark: 'mat', placed: 'mat', label: '돗자리 펼칠 자리', xyw: [53, 60, 40], max: 1 }];
      return { ...scene, backdrop: hill ? 'hill_setup_scene' : 'meadow_setup_scene',
        pieces: hill ? Array(4).fill('small_stone') : ['folded_mat'], targets,
        prompt: hill ? '바람에 날리지 않도록 돗자리의 네 모서리에 돌을 놓아요.' : '들판에 돗자리를 펼쳐요.',
        done: '소풍 자리가 준비됐어요.' };
    }
    return scene;
  }

  let sceneIndex = 0;
  let selection = null;
  let placements = [];
  let pieces = [];
  let targets = [];
  let busy = false;
  let hasLocalInput = false;
  let restored = false;
  let windTimer;
  let introSkip;
  let opening;
  let cue;
  let toriStarted = false;
  let pendingSnapshot = window.openai?.widgetState;
  let activePreview;
  let activeBook;
  let turnId = 0;
  let turning = false;
  let readingRun = 0;
  let toriPractice;

  function canAnimate() {
    return !root.hidden && !motion.matches;
  }

  function createReaderAudio() {
    const toggle = readerPanel.querySelector('.ts-audio-toggle');
    const repeat = readerPanel.querySelector('.ts-audio-repeat');
    if (!toggle || !repeat) return { enter() {}, leave() {}, setText() {}, stop() {} };

    const label = toggle.querySelector('.ts-audio-toggle-label, .ts-audio-label') ?? toggle;
    const notice = readerPanel.querySelector('.ts-audio-status');
    if (notice) readerPanel.append(notice);
    const volumeControl = readerPanel.querySelector('.ts-music-volume-control');
    const volumeSlider = readerPanel.querySelector('.ts-music-volume');
    const manifest = document.getElementById('tori-audio-assets');
    let sound = {};
    if (manifest) {
      try { sound = JSON.parse(manifest.textContent) ?? {}; }
      catch { sound = {}; }
    }
    const musicCredit = document.getElementById('tori-music-credit');
    if (musicCredit) musicCredit.hidden = !sound.showMusicCredit;
    const bookRecordings = JSON.parse(document.getElementById('extra-narration-assets').textContent);
    const clips = { ...sound.narration, ...bookRecordings };
    const speech = window.speechSynthesis;
    const synthAvailable = Boolean(speech && window.SpeechSynthesisUtterance);
    const recording = Object.keys(clips).length ? new Audio() : null;
    const music = sound.music ? new Audio() : null;
    const musicLevel = sound.musicLevel ?? 0.4;
    const duckedLevel = sound.duckedLevel ?? 0.11;
    const narrationRate = sound.narrationRate ?? 1;
    if (volumeControl) volumeControl.hidden = !music;
    if (music) {
      music.preload = 'none';
      music.loop = true;
      music.src = sound.music;
    }
    let enabled = false;
    let inReader = false;
    let text = '';
    let activeVoice;
    let musicContext;
    let musicGain;

    function setNotice(message) {
      if (notice) notice.textContent = message;
    }

    function updateControls() {
      toggle.hidden = !music && !recording && !synthAvailable;
      label.textContent = enabled ? '소리 끄기' : '소리 켜기';
      toggle.setAttribute('aria-pressed', String(enabled));
      repeat.hidden = !enabled || !text || !(Object.hasOwn(clips, text) || synthAvailable);
      readerPanel.dataset.audioEnabled = String(enabled);
    }

    function musicVolume() {
      const level = readerPanel.classList.contains('is-narrating') ? duckedLevel : musicLevel;
      return Math.min(1, level * ((volumeSlider?.valueAsNumber ?? 50) / 50));
    }

    function updateMusicVolume() {
      if (!music) return;
      const volume = musicVolume();
      if (musicGain) {
        const time = musicContext.currentTime;
        musicGain.gain.cancelScheduledValues(time);
        musicGain.gain.setTargetAtTime(volume, time, 0.04);
      } else {
        music.volume = volume;
      }
    }

    function setNarrating(narrating) {
      readerPanel.classList.toggle('is-narrating', narrating);
      updateMusicVolume();
    }

    function startMusic() {
      if (!music || !enabled || !inReader) return;
      const Context = window.AudioContext ?? window.webkitAudioContext;
      if (!musicContext && Context) {
        let context;
        try {
          context = new Context();
          const gain = context.createGain();
          gain.gain.value = musicVolume();
          context.createMediaElementSource(music).connect(gain);
          gain.connect(context.destination);
          musicContext = context;
          musicGain = gain;
          music.volume = 1;
        } catch {
          void context?.close().catch(() => {});
        }
      }
      updateMusicVolume();
      const unavailable = error => {
        if (error?.name !== 'AbortError' && inReader && enabled) setNotice('배경음악을 재생할 수 없어요.');
      };
      void musicContext?.resume().catch(unavailable);
      void music.play().catch(unavailable);
    }

    function stop() {
      const voice = activeVoice;
      activeVoice = null;
      if (voice) voice.stop();
      else recording?.pause();
      setNarrating(false);
    }

    function pauseMusic() {
      music?.pause();
      void musicContext?.suspend().catch(() => {});
    }

    function beginVoice(voice) {
      if (voice === activeVoice) setNarrating(true);
    }

    function finishVoice(voice) {
      if (voice !== activeVoice) return false;
      activeVoice = null;
      voice.cleanup?.();
      setNarrating(false);
      return true;
    }

    function speakInKorean(message = text) {
      if (!synthAvailable) {
        setNotice('이 기기에서는 한국어 낭독을 재생할 수 없어요.');
        return;
      }
      const voices = speech.getVoices();
      const korean = voices.filter(voice => /^ko(?:[-_]|$)/i.test(voice.lang));
      if (voices.length && !korean.length) {
        setNotice('이 기기에서 한국어 목소리를 찾을 수 없어요.');
        return;
      }
      const line = new SpeechSynthesisUtterance(message);
      line.lang = 'ko-KR';
      line.rate = sound.narrationRate ?? 0.84;
      const preferred = korean.find(voice => voice.localService) ?? korean[0];
      if (preferred) line.voice = preferred;
      const voice = { stop: () => speech.cancel() };
      activeVoice = voice;
      line.onstart = () => beginVoice(voice);
      line.onend = () => finishVoice(voice);
      line.onerror = () => {
        if (finishVoice(voice)) setNotice('이 장면을 낭독할 수 없어요.');
      };
      speech.speak(line);
    }

    function read(message = text, { manual = false } = {}) {
      stop();
      if ((!enabled && !manual) || !inReader || !message) return;
      setNotice('');
      const source = Object.hasOwn(clips, message) ? clips[message] : null;
      if (!source || !recording) {
        speakInKorean(message);
        return;
      }
      // Keep a single recording element so consent survives source changes on WebKit.
      if (recording.getAttribute('src') === source) recording.currentTime = 0;
      else recording.src = source;
      recording.playbackRate = narrationRate;
      recording.preservesPitch = true;
      const events = new AbortController();
      const voice = {
        cleanup: () => events.abort(),
        stop() {
          events.abort();
          recording.pause();
        }
      };
      activeVoice = voice;
      const recover = error => {
        if (error?.name !== 'AbortError' && finishVoice(voice)) speakInKorean(message);
      };
      const listener = { signal: events.signal };
      recording.addEventListener('playing', () => { if (!recording.paused) beginVoice(voice); }, listener);
      recording.addEventListener('ended', () => { if (recording.ended) finishVoice(voice); }, listener);
      recording.addEventListener('error', () => { if (recording.error) recover(recording.error); }, listener);
      void recording.play().catch(recover);
    }

    function primeRecording() {
      if (!recording || Object.hasOwn(clips, text)) return;
      // A 10ms silent WAV gives this element consent even on a page with no spoken text.
      recording.src = 'data:audio/wav;base64,@@base64[assets/audio/silence.wav]@@';
      void recording.play().catch(() => {});
    }

    toggle.addEventListener('click', () => {
      enabled = !enabled;
      updateControls();
      if (enabled) {
        startMusic();
        read();
        primeRecording();
      } else {
        stop();
        pauseMusic();
        setNotice('');
      }
    });
    repeat.addEventListener('click', () => read());
    volumeSlider?.addEventListener('input', updateMusicVolume);
    updateControls();

    return {
      enter() {
        inReader = true;
        startMusic();
        read();
      },
      leave() {
        inReader = false;
        stop();
        pauseMusic();
        setNotice('');
      },
      setText(message) {
        text = message || '';
        updateControls();
        read();
      },
      speak: read,
      stop
    };
  }

  function art(key, className) {
    const image = document.createElement('img');
    image.src = assets[key];
    image.alt = '';
    image.draggable = false;
    if (className) image.className = className;
    return image;
  }

  function fruitPouch(fruit, className = '') {
    const pouch = document.createElement('span');
    pouch.className = `ts-produce-pouch ${className}`.trim();
    pouch.dataset.produce = fruit;
    pouch.setAttribute('aria-hidden', 'true');
    pouch.append(art(fruit, 'ts-produce-icon'));
    if (assets.fruit_pouch) pouch.append(art('fruit_pouch', 'ts-produce-bag'));
    return pouch;
  }

  function position(element, [x, y, width]) {
    element.style.setProperty('--x', `${x}%`);
    element.style.setProperty('--y', `${y}%`);
    element.style.setProperty('--w', `${width}%`);
  }

  function tell(message) {
    status.textContent = message;
  }

  function showCaption(message, canTurn) {
    storyCopy.textContent = message;
    storyCopy.hidden = !message;
    nextPage.hidden = !canTurn;
    caption.hidden = false;
    readerAudio.setText(message);
  }

  function notePage(page) {
    if (toriPractice) return;
    visited.add(page);
    previousPage.hidden = page === 'plan';
  }

  function button(className, label) {
    const control = document.createElement('button');
    control.className = `${className} cursor-interaction`;
    control.type = 'button';
    control.setAttribute('aria-label', label);
    return control;
  }

  function stopIntro() {
    introSkip?.remove();
    introSkip = null;
    stopOpening();
  }

  function stopOpening() {
    if (!opening) return;
    clearTimeout(opening.timer);
    opening.observer?.disconnect();
    opening.events.abort();
    opening.layer.remove();
    root.classList.remove('is-opening');
    opening = null;
  }

  function playOpening(onRevealed) {
    if (motion.matches || !assets.curtain_left || !assets.curtain_right) {
      onRevealed();
      return;
    }

    const layer = document.createElement('div');
    layer.className = 'ts-opening';
    layer.setAttribute('aria-hidden', 'true');
    const left = art('curtain_left', 'ts-curtain-left');
    const right = art('curtain_right', 'ts-curtain-right');
    layer.append(left, right);
    stage.append(layer);
    root.classList.add('is-opening');

    const events = new AbortController();
    const canObserve = typeof IntersectionObserver === 'function';
    const current = { layer, events, inView: !canObserve, started: false };
    opening = current;

    function finish() {
      if (opening !== current) return;
      stopOpening();
      onRevealed();
    }

    async function reveal() {
      if (current.started || !current.inView || document.visibilityState === 'hidden') return;
      current.started = true;
      current.observer?.disconnect();
      await Promise.race([Promise.allSettled([left.decode?.(), right.decode?.()]), wait(180)]);
      if (opening !== current) return;

      right.addEventListener('animationend', finish, { once: true, signal: events.signal });
      layer.classList.add('is-revealing');
      current.timer = setTimeout(finish, 1650);
    }

    motion.addEventListener('change', () => {
      if (motion.matches) finish();
    }, { signal: events.signal });
    document.addEventListener('visibilitychange', reveal, { signal: events.signal });
    if (canObserve) {
      current.observer = new IntersectionObserver(([entry]) => {
        current.inView = entry.isIntersecting;
        void reveal();
      });
      current.observer.observe(stage);
    } else {
      void reveal();
    }
  }

  function beginIntro(keyboard = false) {
    resetStage(0);
    clearControls();
    root.dataset.stage = 'intro';
    backdrop.src = assets.plan_scene;
    rabbit.hidden = true;
    tell('종이 숲이 열리고 소풍 이야기가 시작돼요.');

    introSkip = button('ts-intro-skip', '소풍 약속 장면으로 넘어가기');
    introSkip.addEventListener('click', event => {
      hasLocalInput = true;
      renderPlan(event.detail === 0);
      save();
    });
    stage.append(introSkip);
    if (keyboard) introSkip.focus({ preventScroll: true });
    playOpening(() => {
      renderPlan(document.activeElement === introSkip);
      if (hasLocalInput) save();
    });
  }

  function renderPlan(keyboard) {
    resetStage(0);
    clearControls();
    root.dataset.stage = 'story';
    root.dataset.story = 'plan';
    backdrop.src = assets.plan_scene;
    rabbit.hidden = true;
    notePage('plan');
    showPassage(planStory, keyboard);
  }

  function showWindWeather() {
    const rain = document.createElement('div');
    rain.className = 'ts-rain ts-wind-rain';
    const drops = [[13, 30], [20, 50], [28, 23], [33, 63], [38, 42], [45, 30], [51, 60], [57, 40], [62, 20], [68, 53], [76, 36], [83, 22], [89, 55], [94, 41]];
    for (const [index, [x, y]] of drops.entries()) {
      const drop = document.createElement('i');
      drop.style.setProperty('--x', `${x}%`);
      drop.style.setProperty('--y', `${y}%`);
      drop.style.setProperty('--delay', `${index % 4 * 90}ms`);
      rain.append(drop);
    }
    effects.append(rain);

    const gusts = document.createElement('div');
    gusts.className = 'ts-wind-gusts';
    const streaks = [[15, 27, 20], [43, 34, 21], [32, 49, 16], [62, 48, 20], [51, 67, 15], [75, 72, 18]];
    for (const [index, [x, y, width]] of streaks.entries()) {
      const streak = document.createElement('i');
      position(streak, [x, y, width]);
      streak.style.setProperty('--delay', `${index * 84}ms`);
      gusts.append(streak);
    }
    effects.append(gusts);
  }

  function blowFlowers() {
    const routes = [
      [[49.1, 56.1], [58, 47], [64, 74], 82],
      [[51.7, 55.4], [63, 46], [73, 75], -128],
      [[54.2, 56.6], [65, 44], [79, 64], 145],
      [[57.1, 55.2], [68, 46], [81, 77], -105],
      [[59.8, 56.7], [72, 42], [89, 69], 126],
      [[62.8, 55.8], [74, 39], [91, 59], -136]
    ];
    const flowerScene = scenes[0];
    for (const [index, kind] of flowerScene.pieces.entries()) {
      const [start, lift, land, spin] = routes[index];
      const flower = art(pieceAsset(flowerScene, kind, index), 'ts-bridge-prop ts-wind-flower');
      position(flower, [...(canAnimate() ? start : land), 4.5]);
      effects.append(flower);
      if (!flower.animate || !canAnimate()) continue;
      const frame = ([x, y], angle) => ({
        left: `${x}%`, top: `${y}%`, transform: `translate(-50%, -50%) rotate(${angle}deg)`
      });
      flower.animate([
        frame(start, -8),
        { ...frame(lift, spin * 0.62), offset: 0.56 },
        frame(land, spin)
      ], { duration: 1060, delay: 320 + index * 68, fill: 'both', easing: 'steps(11, end)' });
    }
  }

  function renderWind(keyboard) {
    resetStage(0);
    clearControls();
    root.dataset.stage = 'wind';
    backdrop.src = assets.wind_scene;
    rabbit.hidden = true;
    tell('바람이 불고 비가 내리자, 수레에 담아 둔 종이꽃이 날아갔어요.');
    blowFlowers();
    effects.append(art('wind_scene', 'ts-wind-cart-front'));
    showWindWeather();
    windTimer = setTimeout(() => {
      renderStory(0, keyboard);
      if (hasLocalInput) save();
    }, 1940);
  }

  function scatterOrnaments() {
    const scattered = [
      ['triangle_flower', 27, 70, -24], ['round_flower_alt', 37, 76, 11],
      ['square_flower', 49, 67, -19], ['round_flower', 60, 72, 6],
      ['triangle_flower_alt', 67, 62, 23], ['square_flower_alt', 76, 70, -11]
    ];
    for (const [key, x, y, angle] of scattered) {
      const ornament = art(key, 'ts-bridge-prop ts-scattered-flower');
      position(ornament, [x, y, 5.6]);
      ornament.style.transform = `translate(-50%, -50%) rotate(${angle}deg) scaleY(.72)`;
      effects.append(ornament);
    }
  }

  function stopCue() {
    if (!cue) return;
    clearTimeout(cue.timer);
    cue.animation?.cancel();
    cue.flight?.cancel();
    cue.ghost?.remove();
    cue.piece.classList.remove('is-demonstrating');
    cue.target.classList.remove('is-demonstrating');
    rabbit.classList.remove('is-gesturing');
    rabbit.src = assets.rabbit;
    cue = null;
  }

  function guidePlacement() {
    if (!canAnimate()) return;
    const { piece, target } = cue;
    const source = piece.firstElementChild.getBoundingClientRect();
    const destination = target.getBoundingClientRect();
    const bounds = stage.getBoundingClientRect();
    const x = source.left + source.width / 2;
    const y = source.top + source.height / 2;
    const dx = destination.left + destination.width / 2 - x;
    const dy = destination.top + destination.height / 2 - y;
    const ghost = art(piece.dataset.asset, 'ts-bridge-prop ts-cue-ghost');
    if (!ghost.animate) return;
    ghost.style.setProperty('--x', `${x - bounds.left}px`);
    ghost.style.setProperty('--y', `${y - bounds.top}px`);
    ghost.style.setProperty('--w', `${source.width}px`);
    effects.append(ghost);
    cue.ghost = ghost;
    cue.flight = ghost.animate([
      { transform: 'translate(-50%, -50%)', opacity: 0 },
      { opacity: 0.62, offset: 0.16 },
      { transform: `translate(${dx}px, ${dy}px) translate(-50%, -50%) scale(.72)`, opacity: 0.62, offset: 0.82 },
      { transform: `translate(${dx}px, ${dy}px) translate(-50%, -50%) scale(.72)`, opacity: 0 }
    ], { duration: 620, fill: 'both', easing: 'ease-in-out' });
    cue.flight.finished.then(() => ghost.remove(), () => ghost.remove());
  }

  function demonstrate() {
    const piece = pieces.find(item => !item.disabled);
    if (!piece) return;
    const matching = targets.find(item => item.match === piece.dataset.kind && item.count < item.max);
    if (!matching) return;
    cue = { piece, target: matching.control };
    cue.timer = setTimeout(() => {
      if (assets.rabbit_cue) rabbit.src = assets.rabbit_cue;
      rabbit.classList.add('is-gesturing');
      cue.piece.classList.add('is-demonstrating');
      if (rabbit.animate && canAnimate()) {
        cue.animation = rabbit.animate([
          { transform: 'translate(-50%, -100%)' },
          { transform: 'translate(-43%, -100%) rotate(4deg)' }
        ], { duration: 310, fill: 'forwards', easing: 'ease-out' });
      }
      cue.timer = setTimeout(() => {
        cue.target.classList.add('is-demonstrating');
        guidePlacement();
        cue.timer = setTimeout(stopCue, 750);
      }, 420);
    }, 260);
  }

  function pieceAsset(scene, key, index) {
    const repeated = scene.alternateArt && scene.pieces.indexOf(key) !== index;
    return repeated ? `${key}_alt` : key;
  }

  function makePiece(key, index) {
    const control = button('ts-piece', names[key]);
    control.dataset.kind = key;
    control.dataset.asset = pieceAsset(sceneAt(sceneIndex), key, index);
    control.setAttribute('aria-pressed', 'false');
    control.append(art(control.dataset.asset));
    control.addEventListener('click', event => {
      if (busy) return;
      if (!toriPractice) hasLocalInput = true;
      stopCue();
      select(selection === index ? null : index);
      activeHistory(sceneIndex).selection = selection;
      if (selection !== null) {
        tell(`${names[key]} 선택. 알맞은 자리를 찾아요.`);
        if (event.detail === 0) targets.find(target => target.count < target.max)?.control.focus();
      } else {
        tell('놓을 조각을 하나 골라요.');
      }
    });
    return control;
  }

  function makeTarget(config, index) {
    const { kind, match, label, xyw } = config;
    const control = button('ts-target', label);
    control.dataset.kind = kind;
    control.dataset.match = match;
    position(control, xyw);
    if (kind === 'basket' || kind === 'plate') control.append(art(kind, 'ts-target-base'));
    if (kind === 'lantern') control.append(art(match, 'ts-target-base'));
    if (kind === 'basket') control.append(art(`${match}_marker`, 'ts-target-mark'));
    if (['stone', 'plank', 'corner', 'mat'].includes(kind)) {
      const marker = config.mark ?? match;
      control.append(art(marker, 'ts-target-mark'));
      control.style.setProperty('--mask', `url("${assets[marker]}")`);
      control.style.setProperty('--stone-art-w', `${config.paintWidth ?? xyw[2]}cqw`);
      if (kind === 'plank') control.style.setProperty('--plank-offset', `${config.paintOffset}cqw`);
    }
    if (kind === 'plate') {
      const guides = document.createElement('span');
      guides.className = 'ts-plate-guides';
      guides.setAttribute('aria-hidden', 'true');
      guides.append(art(match), art(match));
      control.append(guides);
    }
    const deposit = document.createElement('span');
    deposit.className = 'ts-deposit';
    control.append(deposit);
    control.addEventListener('click', event => tryPlace(index, event.detail === 0));
    const target = { ...config, control, deposit, count: 0 };
    updateTarget(target);
    return target;
  }

  function updateTarget(target) {
    const { control, count, max, label, kind } = target;
    control.dataset.count = String(count);
    control.toggleAttribute('data-complete', count === max);
    const progress = kind === 'stone' ? (count ? ', 채워짐' : '') : `, ${count}개 놓임`;
    control.setAttribute('aria-label', `${label}${progress}`);
  }

  function select(index) {
    selection = index;
    root.classList.toggle('has-selection', index !== null);
    tray.classList.remove('is-cued');
    for (const target of targets) target.control.classList.remove('is-cued');
    pieces.forEach((piece, pieceIndex) => piece.setAttribute('aria-pressed', String(index === pieceIndex)));
  }

  function deposit(pieceIndex, targetIndex, animate) {
    const piece = pieces[pieceIndex];
    const target = targets[targetIndex];
    if (!piece || !target || piece.disabled || target.match !== piece.dataset.kind || target.count >= target.max) return null;

    const start = animate && canAnimate() ? piece.firstElementChild.getBoundingClientRect() : null;
    const image = art(target.placed ?? piece.dataset.asset);
    piece.disabled = true;
    target.count += 1;
    target.deposit.append(image);
    updateTarget(target);
    placements.push([pieceIndex, targetIndex]);
    if (target.kind === 'mat') {
      const anchor = art('small_stone', 'ts-bridge-prop ts-mat-anchor');
      position(anchor, [35, 72.4, 4.8]);
      effects.append(anchor);
    }
    return flyInto(image, start);
  }

  function flyInto(image, start, duration = 290, delay = 0, lift = 3) {
    if (!start || !image.animate || !canAnimate()) return null;

    const end = image.getBoundingClientRect();
    if (!end.width) return null;
    const dx = start.left + (start.width - end.width) / 2 - end.left;
    const dy = start.top + (start.height - end.height) / 2 - end.top;
    const resting = getComputedStyle(image).transform;
    const base = resting === 'none' ? '' : resting;
    const scale = start.width / end.width;
    return image.animate([
      { transform: `translate(${dx}px, ${dy}px) ${base} rotate(-5deg) scale(${scale})` },
      { transform: `translateY(${-lift}px) ${base} rotate(2deg)`, offset: 0.85 },
      { transform: resting }
    ], { duration, delay, fill: 'backwards', easing: 'ease-out' });
  }

  function tryPlace(index, keyboard) {
    if (busy) return;
    if (!toriPractice) hasLocalInput = true;
    stopCue();
    if (selection === null) {
      tray.classList.add('is-cued');
      tell('먼저 아래에서 조각 하나를 골라요.');
      if (keyboard) pieces.find(piece => !piece.disabled)?.focus();
      return;
    }

    const target = targets[index];
    const key = pieces[selection].dataset.kind;
    if (target.match !== key || target.count >= target.max) {
      for (const option of targets) {
        option.control.classList.toggle('is-cued', option.match === key && option.count < option.max);
      }
      tell(target.count >= target.max ? '이 자리는 다 채웠어요. 빈 곳에 놓아요.' : '빛나는 자리를 살펴봐요.');
      return;
    }

    const animation = deposit(selection, index, true);
    select(null);
    activeHistory(sceneIndex).selection = null;
    if (placements.length === pieces.length) {
      void completeScene(keyboard, animation);
    } else {
      tell(`${target.label}에 ${target.count}개 놓았어요.`);
      if (keyboard) pieces.find(piece => !piece.disabled)?.focus();
    }
    save();
  }

  const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

  async function hop(route, duration, endWidth = sceneAt(sceneIndex).rabbit[2], lift = 7) {
    const run = readingRun;
    const last = route.at(-1);
    const startWidth = sceneAt(sceneIndex).rabbit[2];
    if (rabbit.animate && canAnimate()) {
      const frames = [];
      const steps = route.length - 1;
      for (const [index, [x, y]] of route.entries()) {
        if (index > 0) {
          const [prevX, prevY] = route[index - 1];
          frames.push({
            offset: (index - 0.5) / steps,
            left: `${(prevX + x) / 2}%`, top: `${(prevY + y) / 2 - lift}%`,
            transform: 'translate(-50%, -100%) rotate(-5deg)', easing: 'ease-in'
          });
        }
        frames.push({
          offset: index / steps, left: `${x}%`, top: `${y}%`,
          width: `${startWidth + (endWidth - startWidth) * index / steps}%`,
          transform: 'translate(-50%, -100%)', easing: 'ease-out'
        });
      }
      rabbit.classList.add('is-crossing');
      await rabbit.animate(frames, { duration }).finished.catch(() => {});
      if (run !== readingRun) return;
      rabbit.classList.remove('is-crossing');
    }
    position(rabbit, [last[0], last[1], endWidth]);
  }

  function decorate(decorations) {
    for (const [key, x, y, width] of decorations) {
      const item = art(key, 'ts-celebration-item');
      position(item, [x, y, width]);
      finale.append(item);
    }
  }

  function celebrate(lowAngle = false) {
    const string = document.createElement('span');
    string.className = 'ts-party-string';
    finale.replaceChildren(string);
    if (lowAngle) {
      string.classList.add('ts-low-angle-string');
      decorate([
        ['red_lantern', 26.7, 33, 4.1], ['yellow_lantern', 54.4, 30.2, 4.1], ['blue_lantern', 81.7, 24, 4.1],
        ['square_flower_alt', 33.6, 28.9, 4.2], ['triangle_flower_alt', 40, 29.8, 4.3], ['square_flower', 46.8, 29.2, 4.1],
        ['round_flower_alt', 61.1, 27.8, 4.1], ['round_flower', 67.7, 26.4, 4.1], ['triangle_flower', 74.1, 24.5, 4.2]
      ]);
      return;
    }
    decorate([
      ['red_lantern', 23, 27, 5], ['yellow_lantern', 51, 31, 5], ['blue_lantern', 79, 27, 5],
      ['square_flower_alt', 31, 24, 4.8], ['triangle_flower_alt', 38, 26, 4.8], ['square_flower', 45, 28, 4.8],
      ['round_flower_alt', 58, 28, 4.8], ['round_flower', 65, 26, 4.8], ['triangle_flower', 72, 24, 4.8]
    ]);
  }

  async function loadCart() {
    const run = readingRun;
    const cart = [
      [72.4, 40.4, 3.5], [74.3, 41.2, 3.6], [75.7, 39.8, 3.4],
      [77, 41.6, 3.6], [78.7, 40.1, 3.4], [79.1, 41.6, 3.2]
    ];
    const ornaments = targets.flatMap(target => [...target.deposit.children]);
    const drop = stage.clientHeight * 0.052;
    const animations = ornaments.map((image, index) => {
      const start = image.getBoundingClientRect();
      const loaded = image.cloneNode();
      loaded.className = 'ts-celebration-item ts-cart-flower';
      position(loaded, cart[index]);
      finale.append(loaded);
      image.style.visibility = 'hidden';
      return flyInto(loaded, start, 520, index * 62, drop);
    });
    finale.append(art('flags_scene', 'ts-cart-front'));
    await Promise.all(animations.map(animation => animation?.finished.catch(() => {})));
    if (run === readingRun) root.classList.add('is-cart-loaded');
  }

  function showFriends(close = false) {
    const friends = close ? [
      ['friend_bear', 32, 74, 15.5],
      ['friend_fox', 51, 74, 15.5],
      ['friend_hedgehog', 70, 74, 14.8]
    ] : chosen('material') === 'wood' ? [
      ['friend_bear', 91.5, 40.3, 10.4], ['friend_fox', 94.7, 57.6, 9.5], ['friend_hedgehog', 90.2, 69.5, 8.6]
    ] : [
      ['friend_bear', 88.55, 43.9, 4.9],
      ['friend_fox', 93.55, 41.6, 4.65],
      ['friend_hedgehog', 97.95, 40.65, 3.9]
    ];
    for (const [index, [key, x, y, width]] of friends.entries()) {
      if (!assets[key]) continue;
      const friend = art(key, close ? 'ts-bridge-prop ts-friend ts-story-friend' : 'ts-bridge-prop ts-friend');
      position(friend, [x, y, width]);
      const rest = 'translate(-50%, -100%)';
      friend.style.transform = rest;
      friend.style.transformOrigin = '50% 100%';
      effects.append(friend);
      if (friend.animate && canAnimate()) {
        friend.animate([
          { transform: rest },
          { transform: `${rest} rotate(-8deg)`, offset: 0.35 },
          { transform: `${rest} rotate(4deg)`, offset: 0.68 },
          { transform: rest }
        ], {
          duration: close ? 700 : 640,
          delay: 220 + index * 120,
          easing: close ? 'steps(7, end)' : 'ease-in-out'
        });
      }
    }
  }

  function toriStoryboardRows() {
    const hill = chosen('location') === 'hill';
    const wood = chosen('material') === 'wood';
    const destination = hill ? '달맞이 언덕' : '개울가 풀밭';
    const fruitKey = chosen('produce');
    const fruit = names[fruitKey];
    const locationArt = hill ? 'hill_setup_scene' : 'meadow_setup_scene';
    const moonArt = hill ? 'hill_moon_scene' : 'meadow_moon_scene';
    const bridgeArt = wood ? 'wood' : 'bridge_scene';
    const crossing = wood ? '나무다리' : '징검돌';
    const trailArt = assets.towing_trail_scene ? 'towing_trail_scene' : 'lantern_walk_scene';
    const fruitStoryArt = assets.fruit_shared_story ? 'fruit_shared_story' : 'fruit_story_scene';
    const actor = (key, x, y, width) => ({ image: assets[key], x, y, width });
    const row = (id, key, title, detail, kind, options = {}) => ({
      id, image: assets[key], title, detail, kind, ...options
    });
    return [
      row('opening', 'plan_scene', '종이 숲이 열려요', '양옆으로 숲의 종이 장막이 열려요.', 'cutscene', { duration: '약 1.5초' }),
      row('plan', 'plan_scene', '달빛 소풍 약속', '토리와 친구들은 달이 뜨면 개울 건너에서 만나기로 해요.', 'story'),
      row('location', locationArt, destination + ' 고르기', hill ? '언덕에 올라 떠오르는 달을 보기로 해요.' : '개울가 풀밭에서 물에 비친 달을 보기로 해요.', 'choice'),
      row('wind', 'wind_scene', '비바람이 불어요', '수레에 담아 둔 종이꽃 여섯 송이가 바람에 날아가요.', 'cutscene', { duration: '약 2초' }),
      row('flags-story', 'flags_scene', '흩어진 종이꽃 발견', '비가 그치고 숲길에 떨어진 꽃 장식이 보여요.', 'story', { hero: actor('round_flower', 60, 76, 5.6) }),
      row('flags', 'flags_scene', '꽃을 모양별로 모으기', '동그라미, 세모, 네모 꽃을 같은 모양 바구니에 두 송이씩 넣어요.', 'activity', { hero: actor('rabbit', 13, 80, 15) }),
      row('flags-load', 'flags_scene', '꽃을 수레에 싣기', '모은 종이꽃이 수레 안으로 옮겨지고 토리가 수레로 다가가요.', 'cutscene', { duration: '약 1.8초', hero: actor('round_flower', 74, 43, 3.6) }),
      row('cargo-story', 'fruit_picker_scene', '소풍 과일 챙기기', '친구들과 나눠 먹을 과일을 준비해요.', 'story'),
      row('produce', 'fruit_picker_scene', fruit + ' 꾸러미 고르기', '사과, 배, 산딸기 중에서 ' + fruit + ' 꾸러미를 골라요.', 'choice'),
      row('cargo', assets.fruit_loading_scene ? 'fruit_loading_scene' : 'cargo_scene', fruit + ' 꾸러미 싣기', '토리가 고른 꾸러미를 들어 수레 안에 담아요. 먼저 모은 꽃도 함께 실려 있어요.', 'story', { duration: '싣는 동작 약 0.9초' }),
      row('lights-story', assets.towing_trail_scene ? 'towing_trail_scene' : 'lights_scene', '어두운 숲길을 바라봐요', destination + '으로 가려던 토리가 수레를 멈추고 어두운 앞길을 바라봐요.', 'story', { hero: actor(assets.rabbit_cue ? 'rabbit_cue' : 'rabbit', 39.8, 85.3, 13.6) }),
      row('lights', 'lights_scene', '같은 색 등불 놓기', '빨강, 노랑, 파랑 등불을 같은 색 자리에 두 개씩 놓아요.', 'activity', { hero: actor('rabbit', 13, 80, 15) }),
      row('lantern-walk', trailArt, '손잡이를 잡고 밝아진 숲길로', '길가의 등불 세 개가 켜져요. 토리는 손잡이를 잡고 꽃과 ' + fruit + ' 꾸러미가 든 수레를 끌어요.', 'cutscene', { duration: '약 1.6초', hero: actor('tori_wagon_pair', 42, 86, 41) }),
      row('bridge-story', 'bridge_story_scene', '개울 건너 손 흔드는 친구들', '토리는 수레를 세워 ' + fruit + ' 꾸러미를 챙겨요. 친구들이 건너편에서 손을 흔들어요.', 'story', { hero: actor('friend_bear', 32, 74, 15.5) }),
      row('material', assets[choicePages.material.backdrop] ? choicePages.material.backdrop : bridgeArt, crossing + ' 고르기', '나무다리와 징검돌 중 ' + crossing + '로 건너기로 해요.', 'choice'),
      row('bridge', bridgeArt, wood ? '나무판 두 개 맞추기' : '징검돌 두 개 맞추기', wood ? '길이가 다른 나무판을 알맞은 빈자리에 넣어요.' : '크기가 다른 돌을 알맞은 빈자리에 놓아요.', 'activity', { hero: wood ? actor('rabbit', 17, 65, 14) : actor('rabbit', 16, 84, 16) }),
      row('bridge-crossing', bridgeArt, '개울 건너기', wood ? '토리가 이은 나무다리 위를 건너 친구들에게 가요.' : '토리가 놓인 돌을 밟아 친구들에게 총총 건너가요.', 'cutscene', { duration: '약 2.4초', hero: wood ? actor('rabbit', 80.9, 59, 14) : actor('rabbit', 83.4, 44.65, 4.9) }),
      row('fruit-story', fruitStoryArt, '친구들과 꾸러미 풀기', '토리가 ' + fruit + ' 꾸러미를 풀어 바구니에 담아요.', 'story'),
      row('fruit', 'fruit_scene', fruit + ' 여섯 개 나누기', '친구 세 명의 접시에 ' + fruit + '를 두 개씩 나눠요.', 'activity', { hero: actor('rabbit', 12, 79, 14) }),
      row('setup', locationArt, '소풍 자리 꾸미기', hill ? '돗자리가 날리지 않도록 네 모서리에 돌을 하나씩 놓아요.' : '개울가 풀밭에 돗자리를 펼쳐요.', 'activity'),
      row('ending', assets[moonArt] ? moonArt : 'moon_scene', '함께 바라본 달', '토리와 친구들이 ' + fruit + '가 두 개씩 담긴 접시 네 개를 앞에 두고 달빛을 바라봐요. ' + (hill ? '언덕 위로 달이 떠올라요.' : '달빛이 개울에 비쳐요.'), 'ending')
    ];
  }

  async function gazeAtMoon(keyboard, animate = true) {
    const run = readingRun;
    let transition;
    const hill = chosen('location') === 'hill';
    const endingArt = hill ? 'hill_moon_scene' : 'meadow_moon_scene';
    const moonKey = assets[endingArt] ? endingArt : 'moon_scene';
    if (assets[moonKey]) {
      const moonScene = art(moonKey);
      await moonScene.decode().catch(() => {});
      if (run !== readingRun) return;
      if (animate && stage.animate && canAnimate()) {
        transition = stage.animate([{ opacity: 1 }, { opacity: 0.2 }], { duration: 220, fill: 'forwards' });
        await transition.finished.catch(() => {});
      }
    }
    if (run !== readingRun) return;
    const focusReplay = keyboard && root.contains(document.activeElement);
    targetArea.inert = true;
    if (assets[moonKey]) {
      stage.querySelector('.ts-setup-mat')?.remove();
      effects.replaceChildren();
      backdrop.src = assets[moonKey];
      rabbit.hidden = true;
      targetArea.hidden = true;
      celebrate(true);
      if (moonKey !== 'moon_scene') decorateEndingFruit(hill);
    }
    if (transition) {
      transition.cancel();
      if (canAnimate()) {
        await stage.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 340 }).finished.catch(() => {});
      }
    }
    if (run !== readingRun) return;
    root.classList.add('is-finished', 'is-moon-finale');
    root.classList.remove('is-reviewing');
    busy = false;
    notePage('ending');
    const ending = hill ? '언덕 위로 달이 떠올랐어요.' : '달빛이 개울에 비쳤어요.';
    showCaption(ending, false);
    tell(`토리와 친구들이 함께 고개를 들어 달을 바라봐요. ${ending}`);
    const replay = button('ts-replay-book', '토리 책 표지로 돌아가기');
    replay.append(art('replay_book'));
    replay.addEventListener('click', returnToCover);
    stage.append(replay);
    const summary = button('ts-storyboard-button', '장면 모아보기');
    summary.title = '장면 모아보기';
    const summaryLabel = document.createElement('span');
    summaryLabel.textContent = '장면';
    summaryLabel.setAttribute('aria-hidden', 'true');
    summary.append(summaryLabel);
    summary.addEventListener('click', () => showToriTimeline());
    root.append(summary);
    if (focusReplay && (document.activeElement === document.body || root.contains(document.activeElement))) {
      replay.focus({ preventScroll: true });
    }
  }

  function renderLanternWalk() {
    resetStage(sceneIndex);
    clearControls();
    root.dataset.stage = 'lantern-walk';
    const towingTrail = assets.tori_wagon_pair && assets.towing_trail_scene;
    backdrop.src = towingTrail || assets.lantern_walk_scene;
    rabbit.hidden = true;
    tell('토리는 등불이 이어진 숲길을 따라 개울가로 갔어요.');

    const lamps = [
      ['red_lantern', 19, 79, 8.5],
      ['yellow_lantern', 65, 68, 6.7],
      ['blue_lantern', 77, 59, 5.3]
    ];
    for (const [index, [key, x, y, width]] of lamps.entries()) {
      const lamp = document.createElement('span');
      lamp.className = 'ts-walk-lantern';
      position(lamp, [x, y, width]);
      lamp.style.setProperty('--light-delay', `${140 + index * 310}ms`);
      lamp.append(art(key));
      effects.append(lamp);
    }
    if (towingTrail) showTowingRig([42, 69, 41], 'gripped');
  }

  async function transitionTo(render) {
    const run = readingRun;
    if (!stage.animate || !canAnimate()) {
      render();
      return;
    }

    const fade = stage.animate([{ opacity: 1 }, { opacity: 0.2 }], { duration: 160, fill: 'forwards' });
    await fade.finished.catch(() => {});
    if (run !== readingRun) return;
    render();
    fade.cancel();
    if (canAnimate()) stage.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 220 });
  }

  async function completeScene(keyboard, placementAnimation) {
    const run = readingRun;
    busy = true;
    previousPage.hidden = true;
    tray.classList.add('is-empty');
    const scene = sceneAt(sceneIndex);
    tell(scene.done);
    if (placementAnimation) await placementAnimation.finished.catch(() => {});
    if (run !== readingRun) return;
    if (!toriPractice) completed.add(scene.id);
    if (scene.id === 'setup') {
      if (toriPractice) {
        finishToriActivity(keyboard);
        return;
      }
      await wait(430);
      if (run !== readingRun) return;
      await gazeAtMoon(keyboard);
      if (run === readingRun && hasLocalInput) save();
      return;
    }
    if (scene.id === 'bridge') {
      const small = scene.targets[0].xyw;
      const large = scene.targets[1].xyw;
      const wooden = chosen('material') === 'wood';
      const crossing = wooden
        ? [[24, 57.5], [33, 53.5], [43.5, 53.5], [54, 53.5], [64.5, 53.5], [74, 53.5], [80.9, 59]]
        : [[30, 66.5], [small[0], small[1] - 0.8], [large[0], large[1] - 0.8], [75, 49], [83.4, 44.65]];
      await hop([scene.rabbit, ...crossing], 1500, wooden ? scene.rabbit[2] : 4.9, wooden ? 2.2 : 7);
      if (run !== readingRun) return;
      root.classList.add('is-bridge-landed');
      await wait(850);
    } else if (scene.id === 'flags') {
      await loadCart();
      if (run !== readingRun) return;
      await hop([scene.rabbit, [23, 77], [38, 72], [55, 64], [67, 54]], 760, 11);
      await wait(180);
    } else if (scene.id === 'lights') {
      root.classList.add('is-path-lit');
      if (toriPractice) {
        finishToriActivity(keyboard);
        return;
      }
      await wait(540);
      if (run !== readingRun) return;
      await hop([scene.rabbit, [24, 76], [41, 70]], 650, 12);
      if (run !== readingRun) return;
      await transitionTo(renderLanternWalk);
      await wait(1640);
    } else await wait(520);

    if (run !== readingRun) return;
    if (toriPractice) {
      finishToriActivity(keyboard);
      return;
    }
    const next = route[route.indexOf(scene.id) + 1];
    await transitionTo(() => { void showPage(next, keyboard); });
    if (run === readingRun && hasLocalInput) save();
  }

  function resetStage(index) {
    readerAudio.setText('');
    stopIntro();
    clearTimeout(windTimer);
    stopCue();
    stage.querySelector('.ts-replay-book')?.remove();
    root.querySelector('.ts-storyboard-button')?.remove();
    sceneIndex = index;
    placements = [];
    busy = false;
    delete root.dataset.story;
    root.dataset.location = chosen('location');
    root.dataset.produce = chosen('produce');
    root.dataset.material = chosen('material');
    root.classList.remove('is-finished', 'is-path-lit', 'is-moon-finale', 'is-cart-loaded', 'is-bridge-landed', 'is-reviewing');
    rabbit.src = assets.rabbit;
    rabbit.hidden = false;
    rabbit.classList.remove('is-gesturing');
    position(rabbit, scenes[index].rabbit);
    tray.classList.remove('is-empty');
    targetArea.inert = false;
    targetArea.hidden = false;
    finale.replaceChildren();
    effects.replaceChildren();
    stage.querySelector('.ts-setup-mat')?.remove();
    choiceArea.replaceChildren();
    choiceArea.hidden = true;
    choicePrompt.hidden = true;
    choiceHint.hidden = true;
    choiceHint.textContent = '';
    previousPage.hidden = true;
    caption.hidden = true;
    storyCopy.textContent = '';
  }

  function clearControls() {
    pieces = [];
    targets = [];
    select(null);
    tray.replaceChildren();
    targetArea.replaceChildren();
  }

  function showStoryArt(scene) {
    switch (scene.id) {
      case 'flags':
        scatterOrnaments();
        break;
      case 'lights':
        showTowingRig([34, 63, 49], 'resting');
        rabbit.src = assets.rabbit_cue ?? assets.rabbit;
        rabbit.hidden = false;
        position(rabbit, [51, 85.3, 13.6]);
        break;
      case 'bridge':
        showFriends(true);
        break;
    }
  }

  function renderStory(index, keyboard = false) {
    resetStage(index);
    clearControls();
    const scene = scenes[index];
    root.dataset.stage = 'story';
    root.dataset.story = scene.id;
    const storyBackdrop = {
      lights: assets.towing_trail_scene ? 'towing_trail_scene' : null,
      bridge: 'bridge_story_scene',
      cargo: assets.fruit_picker_scene ? 'fruit_picker_scene' : null,
      fruit: assets.fruit_shared_story ? 'fruit_shared_story' : assets.fruit_story_empty ? 'fruit_story_empty' : 'fruit_story_scene'
    }[scene.id];
    backdrop.src = assets[storyBackdrop ?? `${scene.id}_scene`];
    rabbit.hidden = Boolean(storyBackdrop);
    notePage(`${scene.id}-story`);
    showStoryArt(scene);
    if (scene.id === 'fruit' && (assets.fruit_shared_story || assets.fruit_story_empty)) decorateOfferedFruit();
    const story = scene.id === 'lights' ? departureStory[chosen('location')] : scene.id === 'fruit'
      ? `토리는 꾸러미를 풀어 ${names[chosen('produce')]}를 바구니에 담았어요. 친구들과 두 개씩 나눠요.` : scene.story;
    showPassage(story, keyboard);
  }

  function showTowingRig(geometry, hitch) {
    if (!assets.tori_wagon_pair) return null;
    const rig = document.createElement('div');
    rig.className = 'ts-bridge-prop ts-towing-rig';
    rig.dataset.hitch = hitch;
    const pair = art('tori_wagon_pair', 'ts-towing-pair');
    pair.style.width = '100%';
    pair.style.display = 'block';
    rig.append(pair);
    const fruit = chosen('produce');
    const pouch = fruitPouch(fruit, 'ts-bridge-prop ts-wagon-pouch');
    pouch.append(art(fruit, 'ts-produce-icon ts-produce-icon-extra'));
    position(rig, geometry);
    position(pouch, [22, 61.5, 14]);
    addWagonFlowers(rig, [[10, 65.7, 5], [32.9, 64.7, 5.2], [35.4, 60.9, 4.8]]);
    rig.append(pouch, art('tori_wagon_pair', 'ts-towing-front'));
    if (hitch === 'resting') rig.append(art('wagon_handle', 'ts-resting-handle'));
    effects.append(rig);
    if (hitch === 'gripped' && canAnimate() && rig.animate) {
      rig.animate([
        { offset: 0, transform: 'translate(-57%, -47%) scale(1.045)' },
        { offset: 0.275, transform: 'translate(-57%, -47%) scale(1.045)' },
        { offset: 0.61, transform: 'translate(-40%, -57%) scale(.97)' },
        { transform: 'translate(-24%, -72%) scale(.9)' }
      ], { duration: 1600, easing: 'steps(15, end)', fill: 'forwards' });
    }
    return rig;
  }

  function addWagonFlowers(container, arrangements) {
    const flowerKeys = ['round_flower', 'triangle_flower_alt', 'square_flower'];
    for (const [index, geometry] of arrangements.entries()) {
      const flower = art(flowerKeys[index], 'ts-bridge-prop ts-wagon-flower');
      position(flower, geometry);
      flower.style.setProperty('--tilt', `${index * 18 - 13}deg`);
      container.append(flower);
    }
  }

  function renderCargoLoad(keyboard, animate) {
    resetStage(4);
    clearControls();
    root.dataset.stage = 'story';
    root.dataset.story = 'cargo-load';
    const loadingArt = assets.fruit_loading_scene;
    backdrop.src = loadingArt ?? assets.cargo_scene;
    rabbit.hidden = Boolean(loadingArt);
    const fruit = chosen('produce');
    const pouch = fruitPouch(fruit, 'ts-bridge-prop ts-wagon-pouch');
    const destination = loadingArt ? [60.8, 57.1, 17] : [56.5, 43, 11];
    position(pouch, destination);
    addWagonFlowers(effects, loadingArt ? [[50.5, 57, 3.6], [70.5, 59.5, 3.8], [73.8, 58.5, 3.4]] :
      [[46, 42, 3.3], [64.5, 43, 3.4], [67.4, 45, 2.9]]);
    effects.append(pouch);
    if (loadingArt) effects.append(art('fruit_loading_scene', 'ts-load-cart-front'));
    notePage('cargo');
    showPassage(`토리는 ${names[fruit]} 꾸러미를 수레에 실었어요.`, keyboard);

    if (animate && canAnimate() && pouch.animate) {
      const from = loadingArt ? [45.9, 52.8] : [26, 70];
      const dx = (from[0] - destination[0]) * stage.clientWidth / 100;
      const dy = (from[1] - destination[1]) * stage.clientHeight / 100;
      const arc = stage.clientHeight * 0.09;
      const rest = 'translate(-50%, -50%)';
      pouch.animate([
        { transform: `${rest} translate(${dx}px, ${dy}px) rotate(-12deg)` },
        { offset: 0.65, transform: `${rest} translate(${-stage.clientWidth * 0.04}px, ${-arc}px) rotate(6deg)` },
        { transform: rest }
      ], { duration: 720, delay: 160, easing: 'steps(7, end)', fill: 'backwards' });
    }
  }

  function renderChoice(key, keyboard) {
    const page = choicePages[key];
    resetStage(key === 'material' ? 2 : 0);
    clearControls();
    root.dataset.stage = 'choice';
    root.dataset.story = key;
    backdrop.src = assets[page.backdrop] ?? assets.cargo_scene;
    rabbit.hidden = true;
    choiceArea.hidden = false;
    choicePrompt.textContent = page.prompt;
    choicePrompt.hidden = false;
    choiceHint.hidden = false;
    choiceArea.setAttribute('role', 'group');
    choiceArea.setAttribute('aria-labelledby', choicePrompt.id);
    notePage(key);
    showCaption('', Boolean(choices[key]));
    tell(page.prompt);
    readerAudio.setText(page.prompt);

    let hovered;
    let focused;
    const showHint = () => {
      const id = hovered ?? focused ?? choices[key];
      choiceHint.textContent = page.options.find(([optionId]) => optionId === id)?.[3] ?? '';
    };

    for (const [id, label, asset, description] of page.options) {
      const option = button(key === 'produce' ? 'ts-choice ts-choice-produce' : 'ts-choice', label);
      option.dataset.choice = id;
      option.setAttribute('aria-pressed', String(choices[key] === id));
      const name = document.createElement('span');
      name.className = 'ts-choice-name';
      name.textContent = label;
      const detail = document.createElement('span');
      detail.id = `tori-choice-description-${id}`;
      detail.hidden = true;
      detail.textContent = description;
      option.setAttribute('aria-describedby', detail.id);
      option.append(window.renderToriSceneChoiceArt({ key, id, asset, art, fruitPouch }), name, detail);
      option.addEventListener('pointerenter', event => {
        if (event.pointerType === 'touch') return;
        hovered = id;
        showHint();
      });
      option.addEventListener('pointerleave', () => {
        if (hovered === id) hovered = undefined;
        showHint();
      });
      option.addEventListener('focus', () => {
        if (option.matches(':focus-visible')) focused = id;
        showHint();
      });
      option.addEventListener('blur', () => {
        if (focused === id) focused = undefined;
        showHint();
      });
      option.addEventListener('click', () => {
        readerAudio.stop();
        hasLocalInput = true;
        if (choices[key] && choices[key] !== id) {
          for (const index of page.depends) {
            history[index] = { placements: [], selection: null };
            completed.delete(scenes[index].id);
          }
          if (key === 'produce') visited.delete('cargo');
          visited.delete('ending');
        }
        choices[key] = id;
        root.dataset.location = chosen('location');
        root.dataset.produce = chosen('produce');
        root.dataset.material = chosen('material');
        for (const choice of choiceArea.children) {
          choice.setAttribute('aria-pressed', String(choice === option));
        }
        nextPage.hidden = false;
        showHint();
        tell(`${label} 선택.`);
        save();
      });
      choiceArea.append(option);
    }
    showHint();
    if (keyboard) (choiceArea.querySelector('[aria-pressed=true]') ?? choiceArea.firstElementChild).focus({ preventScroll: true });
  }

  function showSetupArt() {
    if (chosen('location') !== 'hill') return;
    const mat = art('mat', 'ts-bridge-prop ts-setup-mat');
    position(mat, [53, 59, 38]);
    backdrop.after(mat);
  }

  function decorateOfferedFruit() {
    const fruit = chosen('produce');
    decorate([[fruit, 41, 78.4, 4.7], [fruit, 45, 78.4, 4.7]]);
  }

  function decorateEndingFruit(hill) {
    const plates = hill ? [[38.7, 76.7], [61.2, 76.7], [31.9, 86], [68.1, 86]] : [[37.3, 74.4], [60.8, 74.4], [33.5, 85], [63.5, 85]];
    const fruit = chosen('produce');
    decorate(plates.flatMap(([x, y]) => [[fruit, x - 2.4, y, 4.3], [fruit, x + 2.4, y, 4.3]]));
  }

  function showPassage(story, keyboard) {
    showCaption(story, true);
    tell(keyboard ? '' : story);
    if (keyboard) nextPage.focus({ preventScroll: true });
  }

  function currentPage() {
    if (root.classList.contains('is-moon-finale')) return 'ending';
    const { stage: stageId, story } = root.dataset;
    if (stageId === 'choice' || story === 'plan') return story;
    if (stageId === 'story' && story === 'cargo-load') return 'cargo';
    return stageId === 'story' ? `${story}-story` : stageId;
  }

  async function showEndingFromReview(keyboard, animate = true) {
    const run = readingRun;
    busy = true;
    previousPage.hidden = true;
    caption.hidden = true;
    celebrate();
    await gazeAtMoon(false, animate);
    if (run === readingRun && keyboard && !root.hidden) stage.querySelector('.ts-replay-book')?.focus({ preventScroll: true });
  }

  async function showPage(page, keyboard, animate = true) {
    if (page === 'plan') {
      renderPlan(keyboard);
    } else if (page === 'ending') {
      await showEndingFromReview(keyboard, visited.has('ending'));
    } else if (page === 'cargo') {
      renderCargoLoad(keyboard, animate && !visited.has('cargo'));
    } else if (choicePages[page]) {
      renderChoice(page, keyboard);
    } else {
      const story = page.endsWith('-story');
      const id = story ? page.slice(0, -6) : page;
      const index = scenes.findIndex(scene => scene.id === id);
      if (story) renderStory(index, keyboard);
      else renderScene(index, history[index].placements, keyboard, completed.has(id));
    }
  }

  function cancelPageTurn() {
    turnId += 1;
    turning = false;
    root.classList.remove('is-page-turning');
  }

  async function turnPage(direction, keyboard) {
    const control = direction < 0 ? previousPage : nextPage;
    if (root.hidden || turning || busy || control.hidden || (direction > 0 && caption.hidden)) return;
    readerAudio.setText('');
    hasLocalInput = true;
    turning = true;
    const id = ++turnId;
    const page = currentPage();
    const animated = canAnimate();
    if (animated) {
      root.classList.add('is-page-turning');
      await wait(125);
    }
    if (id !== turnId) return;
    const destination = route[route.indexOf(page) + direction];
    if (!destination) { cancelPageTurn(); return; }
    if (direction > 0 && page === 'location' && !visited.has('flags-story')) renderWind(keyboard);
    else await showPage(destination, keyboard && direction > 0);
    if (id !== turnId) return;
    if (keyboard && direction < 0) {
      (previousPage.hidden ? nextPage : previousPage).focus({ preventScroll: true });
    }
    save();
    if (animated) {
      await wait(130);
      if (id !== turnId) return;
      root.classList.remove('is-page-turning');
    }
    turning = false;
  }

  function renderScene(index, progress = [], keyboard = false, review = false) {
    resetStage(index);
    const scene = sceneAt(index);
    root.dataset.stage = scene.id;
    backdrop.src = assets[scene.backdrop ?? `${scene.id}_scene`];
    position(rabbit, scene.rabbit);
    if (scene.id === 'bridge') showFriends();
    if (scene.id === 'setup') showSetupArt();

    pieces = scene.pieces.map(makePiece);
    targets = scene.targets.map(makeTarget);
    tray.replaceChildren(...pieces);
    targetArea.replaceChildren(...targets.map(target => target.control));
    select(null);
    for (const pair of progress) {
      if (Array.isArray(pair) && pair.every(Number.isInteger)) deposit(pair[0], pair[1], false);
    }
    activeHistory(index).placements = placements;
    notePage(scene.id);
    tell(scene.prompt);
    if (placements.length === pieces.length) {
      if (review) {
        root.classList.add('is-reviewing');
        tray.classList.add('is-empty');
        targetArea.inert = true;
        showCaption('', true);
        tell('이 활동에서 놓은 조각을 다시 볼 수 있어요.');
        if (keyboard) nextPage.focus({ preventScroll: true });
      } else {
        void completeScene(false, null);
      }
      return;
    }

    const remembered = activeHistory(index).selection;
    if (pieces[remembered] && !pieces[remembered].disabled) select(remembered);
    else activeHistory(index).selection = null;
    if (keyboard) {
      if (selection === null) pieces.find(piece => !piece.disabled)?.focus();
      else targets.find(target => target.count < target.max)?.control.focus();
    }
    if (!placements.length && selection === null) demonstrate();
  }

  function save(opening = false) {
    if (toriPractice) return;
    const current = currentPage();
    const page = opening || current === 'intro' ? 'plan' : current === 'wind' ? 'location' : current === 'lantern-walk' ? 'lights' : current;
    const furthestPage = Math.max(0, ...[...visited].map(id => oldRoute.indexOf(id)));
    const progress = {
      sceneIndex: page === 'cargo' ? 4 : sceneIndex,
      placements: page === 'cargo' || page === 'lights' ? history[page === 'cargo' ? 4 : 1].placements.slice() : placements.slice(),
      furthestPage,
      ...(opening || current === 'intro' ? {} : { page }),
      choices: { ...choices },
      visited: [...visited],
      completed: [...completed],
      activityHistory: history.map(entry => ({ placements: entry.placements.slice(), selection: entry.selection }))
    };
    const { stage: currentStage, story } = root.dataset;
    if (opening || currentStage === 'intro' || story === 'plan') progress.atOpening = true;
    else if (currentStage === 'story') progress.atStory = true;
    if (story === 'plan') progress.atPlan = true;
    if (root.classList.contains('is-moon-finale')) progress.atEnding = true;
    window.openai?.setWidgetState?.(previous => ({
      ...previous,
      privateContent: { ...previous?.privateContent, toriStory: progress }
    }))?.catch(() => {});
  }

  function completedPlacements(scene) {
    const remaining = scene.targets.map(target => target.max);
    return scene.pieces.map((kind, pieceIndex) => {
      const targetIndex = scene.targets.findIndex((target, index) => target.match === kind && remaining[index] > 0);
      remaining[targetIndex] -= 1;
      return [pieceIndex, targetIndex];
    });
  }

  function toriProgress(snapshot) {
    const progress = snapshot?.privateContent?.toriStory;
    if (!Number.isInteger(progress?.sceneIndex) || !scenes[progress.sceneIndex] || !Array.isArray(progress.placements)) return null;
    return progress;
  }

  function restore(snapshot) {
    if (toriPractice) return false;
    const progress = toriProgress(snapshot);
    if (restored || hasLocalInput || !progress) return;
    restored = true;
    const index = progress.sceneIndex;
    const modern = Array.isArray(progress.visited) && progress.choices && !Array.isArray(progress.choices);
    const atOpening = progress.atOpening === true && index === 0 && !progress.placements.length;
    const atStory = progress.atStory === true && !progress.placements.length;
    const legacyPage = atOpening ? 'plan' : progress.atEnding ? 'ending' : atStory ? `${scenes[index].id}-story` : scenes[index].id;
    const savedPage = route.includes(progress.page) ? progress.page : legacyPage;
    const legacyFrontier = Math.max(oldRoute.indexOf(savedPage), Number.isInteger(progress.furthestPage) ? Math.min(progress.furthestPage, oldRoute.length - 1) : 0);
    for (const [key, config] of Object.entries(choicePages)) {
      const value = progress.choices?.[key];
      if (config.options.some(([id]) => id === value)) choices[key] = value;
      else if (!modern && legacyFrontier > 0) choices[key] = defaultChoices[key];
    }
    const seen = modern ? progress.visited : oldRoute.slice(0, legacyFrontier + 1);
    for (const id of seen) if (route.includes(id)) visited.add(id);
    if (modern && Array.isArray(progress.completed)) {
      for (const id of progress.completed) if (scenes.some(scene => scene.id === id)) completed.add(id);
    }
    for (const [sceneIndex, entry] of history.entries()) {
      const scene = sceneAt(sceneIndex);
      const saved = progress.activityHistory?.[sceneIndex];
      entry.placements = Array.isArray(saved?.placements) ? saved.placements : [];
      entry.selection = Number.isInteger(saved?.selection) ? saved.selection : null;
      if ((savedPage === scene.id || (savedPage === 'ending' && !modern)) && sceneIndex === index) entry.placements = progress.placements;
      const earlierLegacy = !modern && oldRoute.indexOf(scene.id) >= 0 && oldRoute.indexOf(scene.id) < legacyFrontier;
      const addedLegacy = !modern && scene.id === 'setup' && savedPage === 'ending';
      if (earlierLegacy || addedLegacy) {
        if (entry.placements.length !== scene.pieces.length) entry.placements = completedPlacements(scene);
        completed.add(scene.id);
      }
    }
    let page = savedPage;
    if (['produce', 'cargo'].includes(savedPage) && !completed.has('flags')) {
      if (visited.has('flags')) page = 'flags';
      else page = visited.has('flags-story') ? 'flags-story' : 'location';
    }
    if (!route.includes(page)) return false;
    if (atOpening && !progress.atPlan && !progress.page) { if (!root.dataset.stage) beginIntro(); }
    else if (page === 'ending') {
      renderScene(5, history[5].placements, false, true);
      void showEndingFromReview(false, false);
    } else void showPage(page, false, false);
    return true;
  }

  function toriSnapshot() {
    return pendingSnapshot === undefined ? window.openai?.widgetState : pendingSnapshot;
  }

  function canContinueTori() {
    if (toriStarted && root.dataset.stage) return root.dataset.stage !== 'intro';
    const progress = toriProgress(toriSnapshot());
    return Boolean(progress && (
      progress.sceneIndex > 0 || progress.placements.length || progress.atPlan || progress.atStory || progress.atEnding ||
      progress.furthestPage > 0 || route.includes(progress.page) ||
      (Array.isArray(progress.visited) && progress.visited.some(page => route.includes(page)))
    ));
  }

  function restartToriReading() {
    readingRun += 1;
    hasLocalInput = true;
    pendingSnapshot = undefined;
    cancelPageTurn();
    stopCue();
    for (const animation of stage.getAnimations?.({ subtree: true }) ?? []) animation.cancel();
    rabbit.classList.remove('is-crossing');
    for (const key of Object.keys(choices)) delete choices[key];
    visited.clear();
    completed.clear();
    for (const entry of history) {
      entry.placements = [];
      entry.selection = null;
    }
    beginIntro();
    save(true);
  }

  function startTori(mode = 'continue') {
    if (mode?.activity) {
      const parts = /^(meadow|hill)-(apple|pear|raspberry)-(wood|stone)$/.exec(mode.variant ?? '');
      const branch = parts ? { location: parts[1], produce: parts[2], material: parts[3] } : defaultChoices;
      openToriPractice(mode.activity, branch, false);
      return;
    }
    if (!toriStarted) {
      toriStarted = true;
      for (const key of ['rabbit_cue', 'lights_scene', 'bridge_scene', 'fruit_scene', 'moon_scene', 'replay_book', 'wind_scene',
        'tori_wagon_pair', assets.towing_trail_scene ? 'towing_trail_scene' : 'lantern_walk_scene', 'bridge_story_scene',
        assets.fruit_shared_story ? 'fruit_shared_story' : 'fruit_story_scene']) {
        if (assets[key]) art(key);
      }
      nextPage.addEventListener('click', event => { void turnPage(1, event.detail === 0); });
      previousPage.addEventListener('click', event => { void turnPage(-1, event.detail === 0); });
    }
    if (mode === 'start') {
      restartToriReading();
    } else if (!root.dataset.stage) {
      const snapshot = toriSnapshot();
      pendingSnapshot = undefined;
      if (!restore(snapshot)) beginIntro();
    }
  }

  const practiceNav = document.createElement('div');
  practiceNav.className = 'ts-practice-nav';
  practiceNav.setAttribute('role', 'group');
  practiceNav.setAttribute('aria-label', '활동 다시하기');
  practiceNav.hidden = true;
  const practiceExit = button('extra-practice-exit', '타임라인으로');
  practiceExit.innerHTML = '<span class="extra-practice-label">타임라인으로</span><span class="extra-practice-short" aria-hidden="true">장면</span>';
  const practiceReset = button('extra-practice-reset', '다시하기');
  practiceReset.innerHTML = '<span class="extra-practice-label">다시하기</span><span class="extra-practice-short" aria-hidden="true">다시</span>';
  practiceNav.append(practiceExit, practiceReset);
  root.append(practiceNav);

  function toriActivityIndex(id) {
    return scenes.findIndex(scene => scene.id === id && scene.id !== 'cargo');
  }

  function cancelToriActivityMotion() {
    readingRun += 1;
    cancelPageTurn();
    stopCue();
    for (const animation of stage.getAnimations?.({ subtree: true }) ?? []) animation.cancel();
    rabbit.classList.remove('is-crossing');
  }

  function resetToriActivity(keyboard = false) {
    cancelToriActivityMotion();
    toriPractice.entry = { placements: [], selection: null };
    renderScene(toriPractice.index, [], keyboard);
    nextPage.hidden = true;
    previousPage.hidden = true;
  }

  function openToriPractice(id, branch, fromEnding) {
    const index = toriActivityIndex(id);
    if (index < 0) return;
    toriPractice = { id, index, choices: { ...branch }, fromEnding, previousIndex: sceneIndex };
    root.dataset.mode = 'practice';
    practiceNav.hidden = false;
    const label = fromEnding ? '장면 모아보기' : '타임라인으로';
    practiceExit.setAttribute('aria-label', label);
    practiceExit.querySelector('.extra-practice-label').textContent = label;
    resetToriActivity(true);
  }

  function finishToriActivity(keyboard) {
    targetArea.inert = true;
    busy = false;
    if (keyboard) practiceReset.focus({ preventScroll: true });
  }

  function showToriTimeline(focusScene) {
    const branch = Object.fromEntries(Object.keys(choicePages).map(key => [key, chosen(key)]));
    const rows = toriStoryboardRows().map(row => row.kind === 'activity' ? {
      ...row, practice: () => openToriPractice(row.id, branch, true)
    } : row);
    showStorybookStoryboard({
      title: '토리와 달빛 소풍', rows, book: 'tori', trigger: root.querySelector('.ts-storyboard-button'), focusScene
    });
  }

  async function leaveToriPractice(returnToScenes = false) {
    const { id, fromEnding, previousIndex } = toriPractice;
    cancelToriActivityMotion();
    toriPractice = undefined;
    practiceNav.hidden = true;
    delete root.dataset.mode;
    if (fromEnding) {
      renderScene(5, history[5].placements, false, true);
      await showEndingFromReview(false, false);
      if (returnToScenes && !root.hidden) showToriTimeline(id);
    } else {
      resetStage(previousIndex);
      clearControls();
      delete root.dataset.stage;
    }
  }

  practiceReset.addEventListener('click', event => resetToriActivity(event.detail === 0));
  practiceExit.addEventListener('click', () => {
    if (toriPractice.fromEnding) void leaveToriPractice(true);
    else window.parent.postMessage('storybook:exit-practice', '*');
  });

  const extraReader = createExtraReader({
    audio: readerAudio,
    assets: {"harbor-dusk":"data:image/webp;base64,@@base64[assets/images/harbor-dusk.webp]@@","foggy-sea":"data:image/webp;base64,@@base64[assets/images/foggy-sea.webp]@@","lighthouse-stairs":"data:image/webp;base64,@@base64[assets/images/lighthouse-stairs.webp]@@","naru-standing":"data:image/webp;base64,@@base64[assets/images/naru-standing.webp]@@","naru-moving":"data:image/webp;base64,@@base64[assets/images/naru-moving.webp]@@","harbor-cut-swim":"data:image/webp;base64,@@base64[assets/images/harbor-cut-swim.webp]@@","harbor-cut-stairs":"data:image/webp;base64,@@base64[assets/images/harbor-cut-stairs.webp]@@","harbor-cut-dock-sail":"data:image/webp;base64,@@base64[assets/images/harbor-cut-dock-sail.webp]@@","harbor-cut-dock-mail":"data:image/webp;base64,@@base64[assets/images/harbor-cut-dock-mail.webp]@@","post-office":"data:image/webp;base64,@@base64[assets/images/post-office.webp]@@","flower-shop":"data:image/webp;base64,@@base64[assets/images/flower-shop.webp]@@","red-mailbox-path":"data:image/webp;base64,@@base64[assets/images/red-mailbox-path.webp]@@","momo-standing":"data:image/webp;base64,@@base64[assets/images/momo-standing.webp]@@","momo-flying":"data:image/webp;base64,@@base64[assets/images/momo-flying.webp]@@","momo-cut-flower-approach":"data:image/webp;base64,@@base64[assets/images/momo-cut-flower-approach.webp]@@","momo-cut-seed-window":"data:image/webp;base64,@@base64[assets/images/momo-cut-seed-window.webp]@@","momo-cut-overhead":"data:image/webp;base64,@@base64[assets/images/momo-cut-overhead.webp]@@","momo-cut-letter-slot":"data:image/webp;base64,@@base64[assets/images/momo-cut-letter-slot.webp]@@"},
    returnToCover() {
      const { book, reader, card } = activeBook;
      closeBook(false);
      showPreview(book, reader, card);
    }
  });
  readerPanel.append(extraReader.element);
  const extraBook = id => ({
    readerId: 'extraReader',
    open(mode) {
      if (mode?.activity) {
        extraReader.openPractice(id, this.title, mode.activity, {
          variant: mode.variant,
          onExit: () => window.parent.postMessage('storybook:exit-practice', '*')
        });
      } else extraReader.open(id, this.title, mode);
    },
    canContinue() { return extraReader.canContinue(id); },
    onClose: extraReader.close
  });

  const books = [
    {
      id: 'tori', title: '토리와 달빛 소풍', cover: 'tori_cover', readerId: 'tori-story',
      coverTitle: '토리와\n달빛 소풍',
      open: startTori,
      canContinue: canContinueTori,
      onClose() {
        if (toriPractice) {
          void leaveToriPractice();
          return;
        }
        cancelPageTurn();
        stopCue();
        if (root.dataset.stage === 'intro') {
          renderPlan(false);
          if (hasLocalInput) save();
        }
      }
    },
    { id: 'harbor', title: '바다와 등대', cover: 'harbor_cover', ...extraBook('harbor') },
    {
      id: 'momo', title: '참새 모모의 첫 배달', cover: 'momo_cover', ...extraBook('momo'),
      spineTitle: '참새\n모모의\n첫 배달', coverTitle: '참새 모모의\n첫 배달'
    }
  ];

  function refreshReadingOptions() {
    if (activePreview) continueFromPreview.disabled = !activePreview.book.canContinue?.();
  }

  function showPreview(book, reader, card) {
    if (activeBook || activePreview) return;
    selectLandscapeBook(book);
    activePreview = { book, reader, card };
    preview.dataset.book = book.id;
    previewCover.src = assets[book.cover];
    previewTitle.textContent = book.coverTitle ?? book.title;
    readingOptions.hidden = !reader;
    refreshReadingOptions();
    preview.hidden = false;
    bookList.inert = true;
    closePreviewButton.focus({ preventScroll: true });
  }

  function dismissPreview(restoreFocus = true) {
    if (!activePreview) return;
    const { card } = activePreview;
    activePreview = null;
    preview.hidden = true;
    delete preview.dataset.book;
    previewCover.removeAttribute('src');
    previewTitle.textContent = '';
    readingOptions.hidden = true;
    bookList.inert = false;
    if (restoreFocus) card.focus({ preventScroll: true });
  }

  function openBook(book, reader, card, mode) {
    if (activeBook) return;
    selectLandscapeBook(book);
    card = landscapeCover;
    activeBook = { book, reader, card };
    shelf.hidden = true;
    readerPanel.dataset.openBook = book.id;
    readerPanel.hidden = false;
    reader.hidden = false;
    book.open(mode);
    readerAudio.enter();
    backToShelf.focus({ preventScroll: true });
  }

  function closeBook(restoreFocus = true) {
    if (!activeBook) return;
    const { book, reader, card } = activeBook;
    readerAudio.leave();
    activeBook = null;
    reader.hidden = true;
    readerPanel.hidden = true;
    delete readerPanel.dataset.openBook;
    shelf.hidden = false;
    book.onClose?.();
    if (restoreFocus) card.focus({ preventScroll: true });
  }

  function returnToCover() {
    if (activeBook?.book.id !== 'tori') return;
    const { book, reader, card } = activeBook;
    closeBook(false);
    showPreview(book, reader, card);
  }

  let landscapeSelection;
  const landscapeCover = button('ts-landscape-cover', '선택한 동화 표지와 읽기 방법');
  landscapeCover.id = 'ts-landscape-selected-cover';
  landscapeCover.hidden = true;
  const landscapeCoverImage = document.createElement('img');
  landscapeCoverImage.className = 'ts-landscape-cover-image';
  landscapeCoverImage.alt = '';
  landscapeCoverImage.draggable = false;
  const landscapeCoverTitle = document.createElement('span');
  landscapeCoverTitle.className = 'ts-landscape-cover-title';
  landscapeCoverTitle.setAttribute('aria-hidden', 'true');
  landscapeCover.append(landscapeCoverImage, landscapeCoverTitle);

  const selectionStatus = document.createElement('p');
  selectionStatus.className = 'ts-landscape-selection-status ts-sr-only';
  selectionStatus.setAttribute('role', 'status');
  selectionStatus.setAttribute('aria-live', 'polite');

  function selectLandscapeBook(book) {
    if (landscapeSelection?.book === book) return;
    const entry = bookList.querySelector('.ts-landscape-entry[data-book="' + book.id + '"]');
    if (!entry) return;
    const reader = book.readerId ? document.getElementById(book.readerId) : null;
    const pick = entry.querySelector('.ts-landscape-pick');
    if (landscapeSelection) {
      landscapeSelection.entry.classList.remove('is-lifted');
      landscapeSelection.pick.setAttribute('aria-pressed', 'false');
    }
    landscapeSelection = { book, reader, entry, pick };
    entry.classList.add('is-lifted');
    pick.setAttribute('aria-pressed', 'true');
    shelf.dataset.selection = book.id;
    landscapeCover.dataset.book = book.id;
    landscapeCover.setAttribute('aria-label', book.title + ' 표지와 읽기 방법');
    landscapeCoverImage.src = assets[book.cover];
    landscapeCoverTitle.textContent = book.coverTitle ?? book.title;
    landscapeCover.hidden = false;
    landscapeCover.disabled = !reader;
    selectionStatus.textContent = book.title + ' 선택. 책 표지를 눌러 처음부터 또는 이어서 읽기를 골라요.';
  }

  landscapeCover.addEventListener('click', () => {
    if (!landscapeSelection || activeBook || activePreview) return;
    const { book, reader } = landscapeSelection;
    showPreview(book, reader, landscapeCover);
  });
  bookList.style.setProperty('--landscape-source', `url("${assets.library_scene}")`);
  if (!preview.id) preview.id = 'tori-library-preview';
  landscapeCover.setAttribute('aria-controls', preview.id);
  landscapeCover.setAttribute('aria-haspopup', 'dialog');
  for (const book of books) {
    const entry = document.createElement('div');
    entry.className = 'ts-landscape-entry';
    entry.dataset.book = book.id;
    const pick = button('ts-landscape-pick', book.title + ' 고르기');
    pick.dataset.book = book.id;
    pick.setAttribute('aria-pressed', 'false');
    pick.setAttribute('aria-controls', landscapeCover.id);
    const illustration = document.createElement('span');
    illustration.className = 'ts-landscape-art';
    illustration.setAttribute('aria-hidden', 'true');
    paintStorybookLandscape(illustration, pick, book.id, assets.library_scene);
    pick.append(illustration);
    pick.addEventListener('click', () => {
      if (!activeBook && !activePreview) selectLandscapeBook(book);
    });
    entry.append(pick);
    bookList.append(entry);
  }
  bookList.append(landscapeCover, selectionStatus);
  closePreviewButton.addEventListener('click', () => dismissPreview());
  readingOptions.addEventListener('click', event => {
    const option = event.target.closest('button[data-mode]');
    if (!activePreview?.reader || !option || option.disabled) return;
    const { book, reader, card } = activePreview;
    dismissPreview(false);
    openBook(book, reader, card, option.dataset.mode);
  });
  window.addEventListener('openai:set_globals', refreshReadingOptions);
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !activePreview) return;
    event.preventDefault();
    dismissPreview();
  });
  backToShelf.addEventListener('click', () => closeBook());
  const launch = JSON.parse(document.getElementById('storybook-practice-launch').textContent);
  if (launch && (launch.book === 'tori' ? toriActivityIndex(launch.activity) >= 0 : extraReader.canPractice(launch.book, launch.activity))) {
    const book = books.find(candidate => candidate.id === launch.book);
    const card = bookList.querySelector('.ts-landscape-pick[data-book="' + launch.book + '"]');
    openBook(book, document.getElementById(book.readerId), card, launch);
  }
  window.addEventListener('openai:set_globals', event => {
    const globals = event.detail?.globals;
    if (!globals || !Object.hasOwn(globals, 'widgetState')) return;
    if (toriStarted) restore(globals.widgetState);
    else pendingSnapshot = globals.widgetState;
  });
})();

