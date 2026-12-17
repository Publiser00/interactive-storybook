
(() => {
  'use strict';

  const boats = {
    sail: {
      id: 'sail',
      label: '빨간 돛배',
      description: '빨간 돛을 펼친 작은 배예요.',
      subject: '빨간 돛배가',
      flashes: 2,
      buoyCount: 3,
      cargoCount: 1,
      cargoWord: '한 개',
      postcard: '고래',
      art: '<svg viewBox="0 0 96 64" aria-hidden="true"><path d="M11 46 Q47 49 86 45 L76 58 Q48 62 24 58Z" fill="#e7cc9e"/><path d="M20 54 Q49 58 80 52 L76 58 Q48 62 24 58Z" fill="#a65c49"/><path d="M48 8h3v40h-3z" fill="#947955"/><path d="M47 10 L21 43 H47Z" fill="#f2dfb8"/><path d="M52 11 Q66 22 76 43 H52Z" fill="#b86754"/><path d="M18 47 Q52 51 80 47" fill="none" stroke="#f8e6c8" stroke-width="2"/></svg>'
    },
    mail: {
      id: 'mail',
      label: '파란 우편배',
      description: '파란 지붕 아래에 엽서를 싣는 배예요.',
      subject: '파란 우편배가',
      flashes: 3,
      buoyCount: 4,
      cargoCount: 2,
      cargoWord: '두 개',
      postcard: '조개',
      art: '<svg viewBox="0 0 96 64" aria-hidden="true"><path d="M10 44 Q47 47 86 43 L76 58 Q47 62 23 58Z" fill="#ebd6ac"/><path d="M19 52 Q53 56 82 50 L76 58 Q47 62 23 58Z" fill="#506f87"/><path d="M33 25 H68 L74 44 H28Z" fill="#f0dfbc"/><path d="M34 18 H68 L75 26 H26Z" fill="#658aa0"/><path d="M43 9h4v10h-4z" fill="#9b7857"/><path d="M46 10 L58 12 L46 16Z" fill="#a85c4d"/><rect x="37" y="30" width="12" height="9" rx="2" fill="#7494a2"/><path d="M54 31h13v8H54Z" fill="#caad79"/><path d="m54 31 6.5 5 6.5-5" fill="none" stroke="#f2dfb8" stroke-width="1.5"/></svg>'
    }
  };

  const buoyArt = {
    round: '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M9 49 Q29 54 52 49" fill="none" stroke="#b3d0ca" stroke-width="3" stroke-linecap="round"/><path d="M14 43 Q14 28 30 28 Q46 28 46 43 Q43 49 30 49 Q17 49 14 43Z" fill="#6088a0"/><path d="M16 41 Q30 45 44 40" fill="none" stroke="#b0c3cf" stroke-width="4"/><path d="M28 17h4v15h-4z" fill="#f0d7a4"/><circle cx="30" cy="14" r="8" fill="#506f89"/><circle cx="28" cy="12" r="2" fill="#b2c6d1"/></svg>',
    point: '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M9 49 Q29 54 52 49" fill="none" stroke="#b3d0ca" stroke-width="3" stroke-linecap="round"/><path d="M14 42 L20 31 H40 L46 42 Q45 49 30 49 Q15 49 14 42Z" fill="#c6a264"/><path d="M17 42 Q30 47 43 42" stroke="#e9d4a4" stroke-width="4" fill="none"/><path d="M28 17h4v16h-4z" fill="#dcc797"/><path d="M30 5 L41 23 H19Z" fill="#d4b26d"/><path d="M30 8 L27 20 H23Z" fill="#ecdaa5"/></svg>'
  };

  const lightArt = '<svg viewBox="0 0 58 58" aria-hidden="true"><path d="M29 4 34 19 50 13 43 28 55 37 39 40 37 54 27 43 14 52 16 37 3 31 17 24 13 10 25 18Z" fill="#dbad57"/><path d="M29 13 Q32 22 38 21 Q35 27 43 34 Q34 34 35 43 Q30 39 26 36 Q19 40 19 37 Q22 30 13 29 Q24 27 22 19 Q27 23 29 13Z" fill="#fce4a8"/></svg>';
  const crateArt = '<svg viewBox="0 0 60 57" aria-hidden="true"><path d="M8 14 18 7 46 8 54 16 52 48 8 49Z" fill="#815d40"/><path d="M10 14 19 8 45 9 52 15 42 20Z" fill="#e6bd84"/><path d="m11 15 33 4-1 29-33-1Z" fill="#c69660"/><path d="m44 19 8-4-1 31-8 2Z" fill="#8d6244"/><path d="m13 24 27 3m-27 7 27 2" fill="none" stroke="#a7754e" stroke-width="2"/><path d="m16 17 5 1-1 29h-5Zm19 1 5 1-1 28h-5Z" fill="#e1ae71"/></svg>';
  const postcardArt = {
    whale: '<svg viewBox="0 0 96 68" aria-hidden="true"><path d="M4 5 91 3 93 63 6 65Z" fill="#f7ebd1"/><path d="M11 12 83 10 85 57 13 59Z" fill="#d5e3dc"/><path d="M22 34q7 13 23 11 18-2 22-15-10 3-18-1-17-8-27 5Zm33 10q14-1 18 5-3 5-11 4Z" fill="#688b9e"/><circle cx="31" cy="33" r="1.7" fill="#344f5f"/><path d="m33 24 2-7m3 8 5-6" stroke="#8fabb7" stroke-width="2" stroke-linecap="round"/></svg>',
    shell: '<svg viewBox="0 0 96 68" aria-hidden="true"><path d="M4 5 91 3 93 63 6 65Z" fill="#f7ebd1"/><path d="M11 12 83 10 85 57 13 59Z" fill="#cae0db"/><path d="M48 47 Q32 48 21 38 Q18 30 27 26 Q26 17 38 19 Q47 11 55 19 Q67 15 68 26 Q79 28 75 38 Q63 48 48 47Z" fill="#c4816d"/><path d="M48 46 33 24 M48 46 47 18 M48 46 61 23 M48 46 70 33" fill="none" stroke="#eed3b6" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  const selectedBoat = state => state.boat === 'mail' ? boats.mail : boats.sail;
  const routeBuoys = boat => Array.from({ length: boat.buoyCount }, (_, index) =>
    index === 1 || index === 2 ? buoyArt.point : buoyArt.round);

  function element(tag, className) {
    const node = document.createElement(tag);
    node.className = className;
    return node;
  }

  function button(className, name, graphic) {
    const control = element('button', className);
    control.type = 'button';
    control.setAttribute('aria-label', name);
    if (graphic) control.innerHTML = graphic;
    else control.textContent = name;
    return control;
  }

  function announcer() {
    const result = element('p', 'harbor-live');
    result.setAttribute('role', 'status');
    result.setAttribute('aria-atomic', 'true');
    return result;
  }

  function paint(host, graphic) {
    host.innerHTML = graphic;
  }

  function paintRouteBoat(host, boat) {
    host.classList.add('harbor-route-boat');
    host.dataset.boat = boat.id;
    paint(host, boat.art);
    return host;
  }

  function decorateBoatAtSea({ root, state }) {
    root.append(paintRouteBoat(element('div', 'harbor-sea-boat'), selectedBoat(state)));
  }

  function decorateBoatThroughWindow({ root, state }) {
    root.append(paintRouteBoat(element('div', 'harbor-window-boat'), selectedBoat(state)));
  }

  function finish(memory, done) {
    if (memory.solved) return;
    memory.solved = true;
    done();
  }

  function numberChoices({ count, unit, memory, done, message, retry, success, cue }) {
    const row = element('div', 'harbor-tray harbor-answer-row');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', '답 고르기');
    const answers = Array.from({ length: 5 }, (_, index) => {
      const number = index + 1;
      const visual = '<span class="harbor-answer-value">' + number + '</span>' +
        '<span class="harbor-answer-pips" aria-hidden="true">' + dots(number) + '</span>';
      const answer = button('harbor-piece harbor-answer', number + unit, visual);
      answer.dataset.count = String(number);
      answer.addEventListener('click', () => {
        if (memory.solved) return;
        for (const control of answers) delete control.dataset.tryAgain;
        cue.toggleAttribute('data-recount', number !== count);
        if (number !== count) {
          answer.dataset.tryAgain = '';
          message.textContent = retry;
          return;
        }
        message.textContent = success;
        finish(memory, done);
        setAvailable(true);
      });
      return answer;
    });
    row.append(...answers);

    function clearRetry() {
      row.querySelector('[data-try-again]')?.removeAttribute('data-try-again');
      cue.removeAttribute('data-recount');
    }

    function setAvailable(available) {
      for (const answer of answers) {
        const selected = Boolean(memory.solved && Number(answer.dataset.count) === count);
        answer.disabled = !available || (Boolean(memory.solved) && !selected);
        answer.toggleAttribute('data-correct', selected);
        answer.setAttribute('aria-pressed', String(selected));
      }
      row.classList.toggle('harbor-answers-wait', !available);
    }

    return { row, setAvailable, clearRetry };
  }

  function countBuoys({ root, state, memory, done }) {
    const boat = selectedBoat(state);
    const activity = element('div', 'harbor-activity harbor-buoy-count');
    const buoys = element('div', 'harbor-buoy-row');
    buoys.setAttribute('role', 'group');
    buoys.setAttribute('aria-label', '바다 위 부표');
    const message = announcer();
    const counted = memory.countedBuoys ??= [];
    const markers = routeBuoys(boat).map((art, index) => {
      const buoy = button('harbor-count-buoy', (index + 1) + '번째 부표', art);
      const tally = element('span', 'harbor-buoy-mark');
      tally.setAttribute('aria-hidden', 'true');
      buoy.append(tally);
      buoy.addEventListener('click', () => {
        if (memory.solved) return;
        const existing = counted.indexOf(index);
        if (existing === -1) counted.push(index);
        else counted.splice(existing, 1);
        answers.clearRetry();
        updateMarks();
        message.textContent = counted.length + '개의 부표를 셌어요.';
      });
      return { buoy, tally };
    });
    const answers = numberChoices({
      count: boat.buoyCount, unit: '개', memory, done, message,
      cue: buoys,
      retry: '바다 위 부표를 하나씩 다시 세어요.',
      success: '부표 ' + boat.buoyCount + '개예요.'
    });

    function updateMarks() {
      for (const [index, { buoy, tally }] of markers.entries()) {
        const number = counted.indexOf(index) + 1;
        buoy.toggleAttribute('data-counted', Boolean(number));
        buoy.setAttribute('aria-pressed', String(Boolean(number)));
        tally.hidden = !number;
        tally.textContent = number || '';
      }
    }

    buoys.append(...markers.map(({ buoy }) => buoy));
    updateMarks();
    answers.setAvailable(true);
    activity.append(buoys, answers.row, message);
    root.append(activity);
  }

  function wait(milliseconds, signal) {
    return new Promise(resolve => {
      if (signal.aborted) {
        resolve();
        return;
      }
      const timeout = window.setTimeout(end, milliseconds);
      signal.addEventListener('abort', end, { once: true });

      function end() {
        window.clearTimeout(timeout);
        signal.removeEventListener('abort', end);
        resolve();
      }
    });
  }

  function dots(count) {
    return '<span class="harbor-dots" aria-hidden="true">' + '<i></i>'.repeat(count) + '</span>';
  }

  function boatSignal({ root, state, memory, done, signal }) {
    const boat = selectedBoat(state);
    const activity = element('div', 'harbor-activity harbor-signal-game');
    const show = element('div', 'harbor-signal-show');
    const replay = button('harbor-signal-boat harbor-small-action', memory.watched ? '신호 다시 보기' : '신호 보기',
      '<span class="harbor-signal-play" aria-hidden="true"></span>');
    const boatArt = paintRouteBoat(element('span', 'harbor-signal-boat-art'), boat);
    boatArt.setAttribute('aria-hidden', 'true');
    const flash = element('span', 'harbor-flash');
    flash.setAttribute('aria-hidden', 'true');
    replay.prepend(boatArt, flash);
    const asDots = button('harbor-signal-dots harbor-small-action', '점으로 보기', '<span aria-hidden="true">점 보기</span>');
    const staticDots = element('span', 'harbor-signal-legend harbor-flash');
    staticDots.setAttribute('role', 'list');
    staticDots.setAttribute('aria-label', '신호를 나타내는 점');
    const message = announcer();
    let running = false;
    const answers = numberChoices({
      count: boat.flashes, unit: '번', memory, message,
      done, cue: show,
      retry: '신호를 다시 보며 불빛이 켜질 때마다 세어요.',
      success: '불빛이 ' + boat.flashes + '번 반짝였어요.'
    });

    function updateDots() {
      const displayed = memory.flashMode === 'dots';
      asDots.setAttribute('aria-pressed', String(displayed));
      staticDots.hidden = !displayed;
      staticDots.toggleAttribute('data-static', displayed);
      if (displayed && !staticDots.childElementCount) {
        paint(staticDots, dots(boat.flashes));
        const points = staticDots.querySelector('.harbor-dots');
        points.removeAttribute('aria-hidden');
        [...points.children].forEach((point, index) => {
          point.setAttribute('role', 'listitem');
          point.setAttribute('aria-label', (index + 1) + '번째 점');
        });
      }
    }

    function update() {
      replay.disabled = running;
      asDots.disabled = running;
      replay.toggleAttribute('data-playing', running);
      updateDots();
      answers.setAvailable(!running && Boolean(memory.watched));
    }

    replay.addEventListener('click', async event => {
      const keyboard = event.detail === 0;
      running = true;
      memory.flashMode = 'animation';
      answers.clearRetry();
      update();
      message.textContent = '잠시 후 배의 불빛이 켜져요.';
      await wait(260, signal);
      for (let index = 0; index < boat.flashes && !signal.aborted; index += 1) {
        flash.dataset.lit = '';
        message.textContent = '반짝!';
        await wait(370, signal);
        delete flash.dataset.lit;
        message.textContent = '';
        await wait(390, signal);
      }
      if (signal.aborted) return;
      running = false;
      memory.watched = true;
      replay.setAttribute('aria-label', '신호 다시 보기');
      message.textContent = '몇 번 반짝였나요?';
      update();
      if (keyboard) answers.row.querySelector('button:enabled')?.focus({ preventScroll: true });
    });

    asDots.addEventListener('click', event => {
      memory.watched = true;
      memory.flashMode = 'dots';
      replay.setAttribute('aria-label', '신호 다시 보기');
      answers.clearRetry();
      message.textContent = '불빛마다 점이 하나예요. 점을 세어 봐요.';
      update();
      if (event.detail === 0) answers.row.querySelector('button:enabled')?.focus({ preventScroll: true });
    });

    show.append(replay, asDots, staticDots);
    activity.append(show, answers.row, message);
    root.append(activity);
    update();
  }

  function fillLights({ root, memory, done }) {
    const litAtStart = 2;
    const lightsToAdd = 3;
    const activity = element('div', 'harbor-activity harbor-lights');
    const row = element('div', 'harbor-light-row');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', '등대 빛창 다섯 자리');
    const rays = element('span', 'harbor-lamp-rays');
    rays.setAttribute('aria-hidden', 'true');
    rays.hidden = true;
    const message = announcer();
    const placed = memory.lights ??= [];

    const targets = Array.from({ length: 5 }, (_, index) => {
      if (index < litAtStart) {
        const lit = element('span', 'harbor-window');
        lit.dataset.filled = '';
        paint(lit, lightArt);
        lit.setAttribute('role', 'img');
        lit.setAttribute('aria-label', (index + 1) + '번째 불이 켜져 있어요');
        return lit;
      }
      const target = button('harbor-window', (index + 1) + '번째 빛창', '<span class="harbor-empty" aria-hidden="true"></span>');
      target.dataset.slot = String(index + 1);
      target.addEventListener('click', event => {
        if (placed.includes(index)) return;
        placed.push(index);
        update();
        message.textContent = placed.length === lightsToAdd ? '불이 다섯 개! 등대가 환해졌어요.' : '불빛이 ' + (litAtStart + placed.length) + '개 켜졌어요.';
        if (placed.length === lightsToAdd) finish(memory, done);
        if (event.detail === 0) (targets.find(item => item.hasAttribute('data-active')) || target).focus({ preventScroll: true });
      });
      return target;
    });

    function update() {
      for (const [index, target] of targets.entries()) {
        if (index < litAtStart) continue;
        const filled = placed.includes(index);
        target.setAttribute('aria-disabled', String(filled));
        target.tabIndex = filled ? -1 : 0;
        target.toggleAttribute('data-filled', filled);
        target.toggleAttribute('data-active', !filled);
        target.setAttribute('aria-label', (index + 1) + '번째 ' + (filled ? '켜진 빛창' : '빈 빛창'));
        paint(target, filled ? lightArt : '<span class="harbor-empty" aria-hidden="true"></span>');
      }
      activity.toggleAttribute('data-complete', placed.length === lightsToAdd);
      rays.hidden = placed.length !== lightsToAdd;
    }

    row.append(...targets);
    activity.append(rays, row, message);
    root.append(activity);
    update();
  }

  function carryCrate(scene, crate, departure, signal, reducedMotion) {
    const frame = scene.getBoundingClientRect();
    const destination = crate.getBoundingClientRect();
    if (!frame.width || !frame.height || !departure.width || !destination.width) return;

    const flight = element('span', 'harbor-cargo-flight');
    flight.setAttribute('aria-hidden', 'true');
    paint(flight, crateArt);
    Object.assign(flight.style, {
      left: `${(destination.left - frame.left) * 100 / frame.width}%`,
      top: `${(destination.top - frame.top) * 100 / frame.height}%`,
      width: `${destination.width * 100 / frame.width}%`,
      height: `${destination.height * 100 / frame.height}%`
    });

    const x = (departure.left - destination.left) * 100 / frame.width;
    const y = (departure.top - destination.top) * 100 / frame.width;
    const slope = Math.min(5.6, Math.abs(x) * .18);
    const turn = Math.sign(x) * 7;
    scene.append(flight);
    crate.dataset.inFlight = '';
    const animation = flight.animate([
      { transform: `translate(${x}cqw, ${y}cqw)` },
      { offset: .46, transform: `translate(${x * .48}cqw, ${y * .48 - slope}cqw) rotate(${turn}deg)` },
      { offset: .83, transform: 'translate(0, -1.2cqw) rotate(-2deg)' },
      { transform: 'translate(0, 0)' }
    ], { duration: 420, easing: 'steps(5, end)', fill: 'both' });
    const stop = () => animation.cancel();
    const stopForMotion = () => { if (reducedMotion.matches) stop(); };
    const settle = () => {
      flight.remove();
      delete crate.dataset.inFlight;
      signal.removeEventListener('abort', stop);
      reducedMotion.removeEventListener('change', stopForMotion);
    };
    signal.addEventListener('abort', stop, { once: true });
    reducedMotion.addEventListener('change', stopForMotion);
    void animation.finished.then(settle, settle);
  }

  function moveCargo({ root, state, memory, done, signal }, unloading) {
    const boat = selectedBoat(state);
    const total = 2 + boat.cargoCount;
    const result = unloading ? 2 : total;
    const activity = element('div', 'harbor-activity ' + (unloading ? 'harbor-unload-cargo' : 'harbor-add-cargo'));
    const scene = element('div', 'harbor-cargo-scene');
    const deck = element('div', 'harbor-cargo-deck');
    const quay = element('div', 'harbor-cargo-quay');
    const receiver = unloading ? quay : deck;
    const sender = unloading ? deck : quay;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const boatArt = paintRouteBoat(element('span', 'harbor-cargo-art'), boat);
    boatArt.setAttribute('aria-hidden', 'true');
    deck.append(boatArt);
    const transfer = element('span', 'harbor-cargo-transfer');
    transfer.dataset.direction = unloading ? 'to-quay' : 'to-deck';
    transfer.setAttribute('aria-hidden', 'true');
    if (unloading) {
      const berth = element('span', 'harbor-cargo-berth-mark');
      berth.setAttribute('aria-hidden', 'true');
      quay.append(berth);
    }
    const message = announcer();
    const moved = memory.crates ??= [];
    const answers = numberChoices({
      count: result, unit: '개', memory, done, message,
      cue: deck,
      retry: '배 위의 상자만 하나씩 다시 세어요.',
      success: '배에 상자가 ' + result + '개 있어요.'
    });
    const slots = Array.from({ length: boat.cargoCount }, (_, index) => {
      const slot = element('span', 'harbor-cargo-slot');
      slot.dataset.cargoDestination = String(index + 1);
      slot.setAttribute('role', 'group');
      const ghost = element('span', 'harbor-cargo-ghost');
      ghost.setAttribute('aria-hidden', 'true');
      paint(ghost, crateArt);
      slot.append(ghost);
      return slot;
    });
    const crates = Array.from({ length: total }, (_, index) => {
      const movable = unloading || index >= 2;
      const crate = movable ? button('harbor-crate', '', crateArt) : element('span', 'harbor-crate');
      const source = movable ? element('span', 'harbor-cargo-source') : null;
      if (source) sender.append(source);
      crate.dataset.cargoSlot = String(index + 1);
      if (movable) crate.addEventListener('click', event => {
        if (moved.length >= boat.cargoCount || moved.includes(index)) return;
        const departure = !signal.aborted && !reducedMotion.matches && typeof crate.animate === 'function'
          ? crate.getBoundingClientRect() : null;
        moved.push(index);
        answers.clearRetry();
        update();
        if (departure) carryCrate(scene, crate, departure, signal, reducedMotion);
        const complete = moved.length === boat.cargoCount;
        message.textContent = complete ? '배 위에는 상자가 모두 몇 개 있나요?' : (unloading ? '상자를 하나 내렸어요.' : '상자를 하나 실었어요.');
        if (event.detail === 0) {
          const nextControl = complete ? answers.row.querySelector('button:enabled') : scene.querySelector('.harbor-crate:enabled');
          nextControl?.focus({ preventScroll: true });
        }
      });
      else {
        paint(crate, crateArt);
        crate.setAttribute('role', 'img');
      }
      return { crate, source };
    });

    function update() {
      const complete = moved.length === boat.cargoCount;
      for (const [index, { crate, source }] of crates.entries()) {
        const moveIndex = moved.indexOf(index);
        const movedCrate = moveIndex !== -1;
        const onDeck = unloading ? !movedCrate : index < 2 || movedCrate;
        const direction = unloading ? '내리기' : '싣기';
        const name = (onDeck ? '배' : '부두') + '의 ' + (index + 1) + '번째 상자';
        crate.toggleAttribute('data-moved', movedCrate);
        if (crate instanceof HTMLButtonElement) {
          crate.disabled = complete || movedCrate;
          crate.setAttribute('aria-label', name + (crate.disabled ? '' : ' ' + direction));
        } else crate.setAttribute('aria-label', name);
        const holder = movedCrate ? slots[moveIndex] : source ?? deck;
        if (crate.parentElement !== holder) holder.append(crate);
      }
      for (const [index, slot] of slots.entries()) {
        const filled = index < moved.length;
        slot.toggleAttribute('data-filled', filled);
        slot.firstElementChild.hidden = filled;
        slot.setAttribute('aria-label', (index + 1) + '번째 ' + (filled ? '채운 상자 자리' : '빈 상자 자리'));
        if (slot.parentElement !== receiver) receiver.append(slot);
      }
      transfer.hidden = complete;
      scene.dataset.cargoState = complete ? 'counting' : 'transferring';
      answers.setAvailable(complete);
    }

    deck.setAttribute('role', 'group');
    deck.setAttribute('aria-label', '배 위');
    quay.setAttribute('role', 'group');
    quay.setAttribute('aria-label', '부두 위');
    scene.append(deck, transfer, quay);
    activity.append(scene, answers.row, message);
    root.append(activity);
    update();
  }

  function decorateArrival({ root, state }) {
    const boat = selectedBoat(state);
    const beam = element('div', 'harbor-beam');
    const course = element('div', 'harbor-course');
    routeBuoys(boat).forEach(art => {
      const mark = element('span', 'harbor-course-buoy');
      paint(mark, art);
      course.append(mark);
    });
    const arrivingBoat = paintRouteBoat(element('div', 'harbor-arriving-boat'), boat);
    root.append(beam, course, arrivingBoat);
  }

  function decorateEnding({ root, state }) {
    const boat = selectedBoat(state);
    const beam = element('div', 'harbor-beam');
    const anchored = paintRouteBoat(element('div', 'harbor-anchored-boat'), boat);
    const postcard = element('div', 'harbor-postcard');
    paint(postcard, boat === boats.mail ? postcardArt.shell : postcardArt.whale);
    root.append(beam, anchored, postcard);
  }

  function branchPage(suffix, boat, details) {
    return {
      ...details,
      id: details.id + '-' + suffix,
      text: typeof details.text === 'function' ? details.text(boat) : details.text
    };
  }

  const buoyCounting = {
    id: 'count-buoys',
    scene: 'foggy-sea',
    hero: null,
    text: '안개 사이로 뱃길을 알려 주는 부표가 보여요. 모두 몇 개일까요?',
    decorate: decorateBoatAtSea,
    activity: countBuoys,
    after: 'harbor-swim'
  };
  const signal = {
    id: 'watch-signal',
    scene: 'foggy-sea',
    hero: null,
    text: boat => boat.subject + ' 불빛으로 신호를 보내요. 몇 번 반짝일까요?',
    activity: boatSignal,
    after: 'fill-lighthouse'
  };
  const addCargo = {
    id: 'add-cargo',
    scene: 'harbor-dusk',
    hero: null,
    text: '배에 상자 두 개가 있어요. 부두의 상자를 모두 싣고 배 위 상자를 세어 봐요.',
    activity(context) { moveCargo(context, false); },
    after: state => state.boat === 'mail' ? 'unload-cargo-mail' : 'unload-cargo-sail'
  };
  const unloadCargo = {
    id: 'unload-cargo',
    scene: 'harbor-dusk',
    hero: null,
    text: boat => '상자 ' + boat.cargoWord + '는 여기에 두고 가요. 그만큼 내리면 배에 몇 개가 남을까요?',
    activity(context) { moveCargo(context, true); },
    after: 'harbor-end'
  };

  window.extraBookContent ||= {};
  window.extraBookContent.harbor = [
    {
      id: 'harbor-opening',
      scene: 'harbor-dusk',
      hero: 'naru-standing',
      text: '해가 질 무렵, 나루는 그림엽서를 싣고 돌아올 배를 기다렸어요.',
      after: 'choose-boat'
    },
    {
      id: 'choose-boat',
      scene: 'harbor-dusk',
      hero: 'naru-standing',
      text: '어떤 배를 기다려 볼까요?',
      choiceKey: 'boat',
      choices: Object.entries(boats).map(([value, boat]) => ({
        value,
        label: boat.label,
        description: boat.description,
        icon: boat.art
      })),
      after: state => state.boat === 'mail' ? 'count-buoys-mail' : 'count-buoys-sail'
    },
    branchPage('sail', boats.sail, buoyCounting),
    branchPage('mail', boats.mail, buoyCounting),
    {
      id: 'harbor-swim',
      scene: 'harbor-cut-swim',
      hero: null,
      alt: '청록색 스카프를 한 나루가 물결을 가르며 등대로 헤엄쳐요.',
      after: 'climb-lighthouse'
    },
    {
      id: 'climb-lighthouse',
      scene: 'lighthouse-stairs',
      hero: 'naru-moving',
      motion: true,
      text: '나루는 등대에 올라갔어요. 저 멀리, 기다리던 배가 보여요.',
      decorate: decorateBoatThroughWindow,
      after: 'harbor-stair-view'
    },
    {
      id: 'harbor-stair-view',
      scene: 'harbor-cut-stairs',
      hero: null,
      alt: '등대 위에서 나선 계단을 내려다봐요. 나루가 굽은 나무 계단을 오르고 있어요.',
      after: state => state.boat === 'mail' ? 'watch-signal-mail' : 'watch-signal-sail'
    },
    branchPage('sail', boats.sail, signal),
    branchPage('mail', boats.mail, signal),
    {
      id: 'fill-lighthouse',
      scene: 'lighthouse-stairs',
      hero: null,
      text: '등대에 불빛 두 개가 켜져 있어요. 빈 창을 눌러 다섯 개로 만들어요.',
      decorate: decorateBoatThroughWindow,
      activity: fillLights,
      after: 'boat-arrives'
    },
    {
      id: 'boat-arrives',
      scene: 'harbor-dusk',
      hero: 'naru-standing',
      motion: true,
      text: state => selectedBoat(state).subject + ' 등대의 불빛과 부표를 따라 항구에 닿았어요.',
      decorate: decorateArrival,
      after: 'harbor-dock-view'
    },
    {
      id: 'harbor-dock-view',
      scene: state => state.boat === 'mail' ? 'harbor-cut-dock-mail' : 'harbor-cut-dock-sail',
      hero: null,
      alt: state => selectedBoat(state).subject + ' 부두로 다가오고, 부두 위 나루와 등대의 불빛이 보여요.',
      after: state => state.boat === 'mail' ? 'add-cargo-mail' : 'add-cargo-sail'
    },
    branchPage('sail', boats.sail, addCargo),
    branchPage('mail', boats.mail, addCargo),
    branchPage('sail', boats.sail, unloadCargo),
    branchPage('mail', boats.mail, unloadCargo),
    {
      id: 'harbor-end',
      scene: 'harbor-dusk',
      hero: 'naru-standing',
      kind: 'end',
      motion: true,
      text: state => '나루는 ' + selectedBoat(state).postcard + ' 그림엽서를 받았어요. 작은 불빛 덕분에 배가 길을 찾았어요.',
      decorate: decorateEnding
    }
  ];

  window.extraBookStyles ||= {};
  window.extraBookStyles.harbor = `
    .harbor-activity {
      display: grid;
      width: 100%;
      justify-items: center;
      gap: clamp(3px, 1cqw, 9px);
    }
    .harbor-buoy-row, .harbor-light-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: clamp(4px, 2.4cqw, 19px);
      width: min(100%, 350px);
    }
    .harbor-light-row {
      display: grid;
      gap: min(.6cqw, 6px);
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
    .harbor-tray, .harbor-signal-show {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: clamp(4px, 1.6cqw, 14px);
    }
    .harbor-activity button {
      font: inherit;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    .harbor-activity button:focus-visible {
      outline: 3px solid #174665;
      outline-offset: 2px;
    }
    .harbor-piece, .harbor-window, .harbor-count-buoy, .harbor-crate {
      min-width: 0;
      height: clamp(44px, 9.4cqw, 68px);
      display: grid;
      place-items: center;
      padding: 0;
      border: 1px solid transparent;
      border-radius: 8px;
    }
    .harbor-piece {
      width: clamp(44px, 10.8cqw, 72px);
      background: #f0ddba;
      border-color: #c5a87d;
      box-shadow: 0 2px 0 #806f55;
      color: #375468;
    }
    .harbor-piece[aria-pressed="true"], .harbor-piece[data-correct] {
      background: #fff1cf;
      box-shadow: inset 0 0 0 3px #346474, 0 2px 0 #375468;
    }
    .harbor-piece[data-try-again] {
      box-shadow: inset 0 0 0 2px #a75945;
    }
    .harbor-answer-row { gap: clamp(3px, 1.5cqw, 12px); }
    .harbor-answer-row.harbor-answers-wait { visibility: hidden; }
    .harbor-activity .harbor-answer {
      position: relative;
      font-size: clamp(22px, 6.4cqw, 39px);
      font-weight: 700;
      line-height: 1;
    }
    .harbor-answer:is([data-correct], [data-try-again])::after {
      position: absolute;
      top: 2px;
      right: 4px;
      color: #295c4a;
      font: 700 13px/1 sans-serif;
      content: '✓';
    }
    .harbor-answer[data-try-again]::after {
      color: #964631;
      content: '×';
    }
    .harbor-count-buoy {
      width: clamp(45px, 12cqw, 82px);
      filter: drop-shadow(0 1px 1px #1831448c);
    }
    .harbor-window {
      width: 100%;
      border-color: #937c5b;
      background: #665d51;
      box-shadow: inset 0 0 0 2px #a08059, 0 2px 0 #644f39;
      border-radius: 45% 45% 9px 9px;
    }
    .harbor-window[data-filled] {
      background: #dcac57;
      border-color: #f2d099;
      box-shadow: inset 0 0 0 2px #f5dfb1, 0 2px 0 #81603b;
    }
    .harbor-empty {
      display: block;
      width: 42%;
      height: 42%;
      border: 2px dashed #e2e1cd;
      border-radius: 50%;
      opacity: .57;
    }
    .harbor-window[data-active] .harbor-empty {
      opacity: 1;
      outline: 2px solid #fff0ba;
      outline-offset: 3px;
    }
    .harbor-piece svg, .harbor-window svg, .harbor-count-buoy svg, .harbor-crate svg {
      width: min(96%, 60px);
      height: 92%;
      filter: drop-shadow(0 1px 1px #263f4675);
    }
    .harbor-live {
      position: absolute;
      overflow: hidden;
      width: 1px;
      height: 1px;
      margin: 0;
      white-space: nowrap;
      clip-path: inset(50%);
      pointer-events: none;
    }
    .harbor-cargo-scene {
      display: flex;
      gap: clamp(5px, 2.7cqw, 21px);
      justify-content: center;
      align-items: end;
      width: 100%;
    }
    .harbor-cargo-deck, .harbor-cargo-quay {
      position: relative;
      display: flex;
      justify-content: center;
      gap: max(1px, .44cqw);
      padding: 0 2px 5px;
      min-width: 51px;
      min-height: 49px;
    }
    .harbor-cargo-deck { min-width: 94px; }
    .harbor-cargo-deck::before, .harbor-cargo-quay::before {
      position: absolute;
      bottom: 0;
      inset-inline: 0;
      height: 24%;
      background: #476e81;
      box-shadow: inset 0 2px 0 #c5dcdb;
      clip-path: polygon(0 0, 100% 0, 93% 98%, 14% 100%);
      content: '';
    }
    .harbor-cargo-quay::before {
      background: #b38b60;
      box-shadow: inset 0 2px 0 #efd6a7;
      clip-path: polygon(2% 0, 98% 0, 100% 91%, 0 100%);
    }
    .harbor-crate {
      z-index: 0;
      width: clamp(44px, 9.2cqw, 68px);
      background: transparent;
    }
    button.harbor-crate:enabled {
      background: #f6dfadb8;
      border: 1px solid #e8cd94;
    }
    .harbor-crate svg { pointer-events: none; }
    .harbor-signal-show { width: 100%; }
    .harbor-signal-boat {
      position: relative;
      width: clamp(54px, 15cqw, 115px);
      height: clamp(44px, 9.4cqw, 68px);
    }
    .harbor-signal-boat svg { display: block; width: 100%; height: 100%; }
    .harbor-signal-show .harbor-small-action {
      min-width: 44px;
      min-height: 44px;
      padding: 0 .42em;
      white-space: nowrap;
      font-size: clamp(13px, 3.2cqw, 22px);
    }
    .harbor-flash {
      position: absolute;
      left: 50%;
      top: 0;
      width: 20%;
      aspect-ratio: 1;
      transform: translate(-50%, -20%);
      border-radius: 50%;
      background: #f7df92;
      opacity: 0;
      pointer-events: none;
    }
    .harbor-flash[data-lit] { opacity: 1; outline: 2px solid #e9c66a; }
    .harbor-flash[data-static] {
      opacity: 1;
      display: grid;
      place-items: center;
      width: 86%;
      height: 60%;
      border-radius: 6px;
    }
    .harbor-dots {
      display: grid;
      grid-template-columns: repeat(2, minmax(5px, 1fr));
      justify-content: center;
      align-content: center;
      gap: clamp(2px, .7cqw, 5px);
    }
    .harbor-dots i {
      width: clamp(6px, 1.5cqw, 12px);
      aspect-ratio: 1;
      background: #4a6f81;
      border-radius: 48%;
    }
    .harbor-dots:has(i:only-child) { grid-template-columns: 1fr; }
    .harbor-beam {
      position: absolute;
      inset: 0;
      background: #ffdb8a4d;
      clip-path: polygon(84% 20%, 85% 25%, 16% 67%, 7% 52%);
    }
    .harbor-course, .harbor-arriving-boat, .harbor-anchored-boat, .harbor-postcard {
      position: absolute;
      pointer-events: none;
    }
    .harbor-course {
      top: 63%;
      left: 24%;
      width: 56%;
      display: flex;
      justify-content: space-between;
      transform: rotate(-4deg);
    }
    .harbor-course-buoy { width: 11%; }
    .harbor-arriving-boat, .harbor-anchored-boat {
      top: 63%;
      left: 39%;
      width: 22%;
      filter: drop-shadow(0 2px 1px #193c5570);
    }
    .harbor-anchored-boat { top: 68%; left: 34%; width: 19%; }
    .harbor-postcard {
      top: 72%;
      left: 58%;
      width: 19%;
      transform: rotate(6deg);
      filter: drop-shadow(1px 2px 1px #243a4e75);
    }
    .harbor-course svg, .harbor-arriving-boat svg, .harbor-anchored-boat svg, .harbor-postcard svg {
      display: block;
      width: 100%;
      height: auto;
    }
  `;
})();

(() => {
  const FLOWER_SHOP = 'flower-shop';
  const MAILBOX = 'red-mailbox-path';
  const POST_OFFICE = 'post-office';

  const flowerIcon = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path fill="#7f8451" d="M30 28h4v26h-4zM31 46c-11 0-15-6-16-12 9-1 16 3 16 12zm2 1c10 0 15-6 16-12-9-1-16 3-16 12z"/>
    <path fill="#c9694c" d="M19 48h26l-4 12H23z"/>
    <path fill="#f1c899" d="M32 17c-3-13 13-14 13-2 12-1 15 13 3 16-1 13-16 11-16-1-7 10-20 4-15-6-7-10 7-17 15-7z"/>
    <circle cx="33" cy="23" r="5" fill="#ca7851"/>
  </svg>`;
  const mailboxIcon = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path fill="#8d603c" d="M31 37h8v22h-8z"/>
    <path fill="#ae5944" d="M10 23a16 16 0 0 1 16-16h14a14 14 0 0 1 14 14v21H10z"/>
    <path fill="#c76c51" d="M10 23a16 16 0 1 1 32 0v19H10z"/>
    <rect x="15" y="24" width="22" height="4" rx="2" fill="#69362a"/>
  </svg>`;
  const envelopeIcon = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <rect x="7" y="15" width="50" height="35" rx="5" fill="#f2cd8d"/>
    <path fill="#f9dfab" d="M8 18h48L32 37z"/>
    <path d="m9 48 15-15m31 15L40 33" fill="none" stroke="#deb279" stroke-width="2"/>
  </svg>`;
  const seedIcon = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path fill="#c38158" d="m15 12 34 1 5 40-3 5H13l-3-5z"/>
    <path fill="#aa704b" d="m15 12 34 1-2 9H17z"/>
    <path fill="#f2d49a" d="M17 29h30v20H17z"/>
    <path fill="#74834e" d="M31 48v-9c-6 0-9-4-10-9 6 0 10 3 11 8 0-6 5-10 11-10-1 6-5 10-10 11v9z"/>
  </svg>`;
  const postageIcon = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path fill="#f2d49a" d="m10 8 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 4 4-3 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-4 4-5-3-5 3-5-3-5 3-5-3-5 3-5-3-5 3-4-4 3-5-3-5 3-5-3-5 3-5-3-5 3-5-3-5z"/>
    <rect x="14" y="16" width="31" height="32" rx="3" fill="#8d935f"/>
    <path fill="#f5ddb0" d="M18 41c5-8 7-14 13-13 2-3 4-4 8-4l-3 8c-2 5-9 9-18 9z"/>
  </svg>`;

  const officeWords = {
    id: 'office', completed: 'momoLetterLabeled',
    clue: '소식을 적어 보내는 편지예요. 편지라고 쓰인 이름표를 찾아요.',
    icon: envelopeIcon, options: ['편찌', '편지'], word: '편지'
  };
  const flowerWords = {
    id: 'flower', completed: 'momoFlowerDelivered',
    clue: '화분에 꽃이 피었어요. 이름을 쓸 때는 꽃이라고 써요.',
    icon: flowerIcon, options: ['꽃', '꽂'], word: '꽃', afterGap: '집',
    labels: { 꽃: '꽃, 꽃이 피어요', 꽂: '꽂, 꽂아요의 첫 글자' }
  };
  const seedWords = {
    id: 'seed', completed: 'momoSeedLabeled',
    clue: '땅에 심으면 싹이 나는 씨앗이에요. 씨앗이 자라요.',
    icon: seedIcon, options: ['앝', '앗'], word: '앗', beforeGap: '씨',
    labels: { 앝: '앝, 받침 티읕', 앗: '앗, 받침 시옷' }
  };
  const mailboxWords = {
    id: 'mailbox', completed: 'momoMailboxNamed',
    clue: '우체국과 우체통에는 똑같이 체가 들어가요.',
    icon: mailboxIcon, options: ['채', '체'], word: '체', beforeGap: '우', afterGap: '통',
    labels: { 채: '채, 모음 애', 체: '체, 모음 에' }
  };
  const stampWords = {
    id: 'stamp', completed: 'momoMailDelivered',
    clue: '편지를 보낼 때 봉투에 붙이는 건 우표예요.',
    icon: postageIcon, options: ['표', '포'], word: '표', beforeGap: '우'
  };
  const problems = [officeWords, flowerWords, seedWords, mailboxWords, stampWords];

  function node(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
  }

  function spellingActivity({ root, state, memory, done, signal, speak }, problem) {
    const panel = node('section', 'extra-activity momo-spelling');
    panel.dataset.puzzle = problem.id;
    const controls = node('div', 'momo-controls');
    const listen = node('button', 'extra-retry momo-clue');
    listen.type = 'button';
    listen.setAttribute('aria-label', '단서 다시 듣기');
    listen.innerHTML = problem.icon;
    listen.append(node('span', '', '듣기'));
    listen.addEventListener('click', () => speak(problem.clue, { manual: true }), { signal });
    controls.append(listen);

    const choices = node('div', 'momo-options');
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', '바른 글자 고르기');
    const status = node('p', 'momo-status');
    status.setAttribute('role', 'status');
    const options = problem.options.map(word => {
      const button = node('button', 'extra-action momo-word', word);
      button.type = 'button';
      button.dataset.word = word;
      if (problem.labels?.[word]) button.setAttribute('aria-label', problem.labels[word]);
      choices.append(button);
      return { correct: word === problem.word, button };
    });

    function resolve(origin) {
      memory.solved = true;
      state[problem.completed] = true;
      panel.dataset.result = 'done';
      if (origin) status.textContent = '맞았어요.';
      for (const { button, correct } of options) {
        button.classList.toggle('is-correct', Boolean(correct));
        button.classList.remove('is-incorrect');
        if (correct) button.setAttribute('aria-disabled', 'true');
        else button.disabled = true;
      }
      if (origin) root.closest('.extra-stage')?.dispatchEvent(new CustomEvent('momo:spelling-complete', {
        detail: { id: problem.id, origin }
      }));
      done({ animate: Boolean(origin) });
    }

    for (const { button, correct } of options) {
      button.addEventListener('click', () => {
        if (memory.solved) return;
        if (correct) {
          resolve(button.getBoundingClientRect());
          return;
        }
        panel.dataset.result = 'retry';
        button.classList.add('is-incorrect');
        status.textContent = '다른 글자를 골라 보세요.';
      }, { signal });
    }
    controls.append(choices);
    panel.append(controls, status);
    root.append(panel);
    if (memory.solved || state[problem.completed]) resolve();
  }

  function animatePiece(stage, gap, word, origin, signal) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const area = stage.getBoundingClientRect();
    const target = gap.getBoundingClientRect();
    const fromX = origin.x + origin.width / 2 - area.x;
    const fromY = origin.y + origin.height / 2 - area.y;
    const dx = target.x + target.width / 2 - area.x - fromX;
    const dy = target.y + target.height / 2 - area.y - fromY;
    const piece = node('span', 'momo-moving-piece', word);
    piece.setAttribute('aria-hidden', 'true');
    piece.style.left = `${fromX}px`;
    piece.style.top = `${fromY}px`;
    stage.append(piece);
    const motion = piece.animate([
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) scale(.72)`, opacity: 1 }
    ], { duration: 360, easing: 'cubic-bezier(.3,.8,.4,1)' });
    const remove = () => {
      signal.removeEventListener('abort', cancel);
      piece.remove();
    };
    const cancel = () => {
      motion.cancel();
      remove();
    };
    signal.addEventListener('abort', cancel, { once: true });
    void motion.finished.then(remove, remove);
    return true;
  }

  function fitTarget({ root, state, signal }, problem) {
    const target = node('span', `momo-fit-target momo-fit-${problem.id}`);
    target.dataset.puzzle = problem.id;
    target.setAttribute('aria-hidden', 'true');
    if (problem.id === 'office' || problem.id === 'seed' || problem.id === 'stamp') {
      const prop = node('span', 'momo-fit-prop');
      prop.innerHTML = problem.icon;
      target.append(prop);
    }
    const label = node('span', 'momo-fit-label');
    const gap = node('span', 'momo-fit-gap');
    if (problem.id === 'office') gap.classList.add('momo-fit-wide');
    label.append(problem.beforeGap ?? '', gap, problem.afterGap ?? '');
    target.append(label);
    root.append(target);
    function fill(origin) {
      if (origin && animatePiece(stage, gap, problem.word, origin, signal)) target.classList.add('is-fitting');
      gap.textContent = problem.word;
      target.classList.add('is-written');
    }
    const stage = root.closest('.extra-stage');
    if (state[problem.completed]) fill();
    stage?.addEventListener('momo:spelling-complete', event => {
      if (event.detail.id === problem.id) fill(event.detail.origin);
    }, { signal });
  }

  function postLetter({ root, state, signal }) {
    const envelope = node('span', 'momo-envelope');
    const seal = node('span', 'momo-mail-seal');
    envelope.setAttribute('aria-hidden', 'true');
    seal.setAttribute('aria-hidden', 'true');
    seal.innerHTML = mailboxIcon;
    envelope.hidden = true;
    seal.hidden = !state.momoMailDelivered;
    root.append(envelope, seal);
    root.closest('.extra-stage')?.addEventListener('momo:spelling-complete', event => {
      if (event.detail.id !== stampWords.id) return;
      envelope.hidden = false;
      envelope.classList.add('is-posting');
      seal.hidden = false;
      seal.classList.add('is-stamped');
    }, { signal });
  }

  function deliveryStamps({ root, state }) {
    const stamps = node('div', 'momo-delivery-stamps');
    stamps.setAttribute('aria-hidden', 'true');
    const stops = [[seedWords.completed, flowerIcon], [stampWords.completed, mailboxIcon]];
    if (state.momoFirstStop === MAILBOX) stops.reverse();
    for (const [completed, icon] of stops) {
      if (!state[completed]) continue;
      const stamp = node('span', 'momo-delivery-stamp');
      stamp.innerHTML = icon;
      stamps.append(stamp);
    }
    root.append(stamps);
  }

  window.extraBookAudio ||= {};
  window.extraBookAudio.momo = problems.map(problem => problem.clue);
  window.extraBookContent ||= {};
  window.extraBookContent.momo = [
    {
      id: 'momo-start', scene: POST_OFFICE, hero: 'momo-standing',
      text: '모모가 우체국에서 첫 배달을 맡았어요. 꽃집에 갈 이름표와 편지를 챙겨요.'
    },
    {
      id: 'momo-office-word', scene: POST_OFFICE, hero: 'momo-standing', kind: 'activity',
      text: '봉투의 이름표가 비어 있어요.',
      decorate: tools => fitTarget(tools, officeWords),
      activity: tools => spellingActivity(tools, officeWords)
    },
    {
      id: 'momo-route', scene: POST_OFFICE, hero: 'momo-standing', kind: 'choice',
      text: '모모는 어디부터 갈까요?', choiceKey: 'momoFirstStop',
      choices: [
        { value: FLOWER_SHOP, label: '꽃집', icon: flowerIcon },
        { value: MAILBOX, label: '빨간 우체통', icon: mailboxIcon }
      ],
      after: state => state.momoFirstStop === MAILBOX ? 'momo-mail-flight' : 'momo-flower-approach'
    },
    {
      id: 'momo-flower-approach', scene: 'momo-cut-flower-approach',
      alt: '모모가 꽃집으로 이어지는 굽은 길 위를 날아요.'
    },
    {
      id: 'momo-flower-arrival', scene: FLOWER_SHOP, hero: 'momo-flying',
      motion: true,
      text: '꽃집에 도착했어요. 빈 간판과 씨앗 봉지가 보여요.',
      decorate(tools) {
        fitTarget(tools, flowerWords);
        fitTarget(tools, seedWords);
      }
    },
    {
      id: 'momo-flower-word', scene: FLOWER_SHOP, hero: 'momo-standing', kind: 'activity',
      completionMotion: true,
      completionHero: 'momo-flying',
      text: '모모가 간판을 채우려고 해요.',
      decorate: tools => fitTarget(tools, flowerWords),
      activity: tools => spellingActivity(tools, flowerWords)
    },
    {
      id: 'momo-seed-view', scene: 'momo-cut-seed-window',
      alt: '꽃집 창턱에 앉은 모모가 작업대 위 씨앗 봉지를 바라봐요.'
    },
    {
      id: 'momo-seed-word', scene: FLOWER_SHOP, hero: 'momo-standing', kind: 'activity',
      practiceState: { [flowerWords.completed]: true },
      text: '씨앗 봉지에도 글자 하나가 빠졌어요.',
      decorate(tools) {
        fitTarget(tools, flowerWords);
        fitTarget(tools, seedWords);
      },
      activity: tools => spellingActivity(tools, seedWords),
      after: state => state.momoFirstStop === MAILBOX ? 'momo-return' : 'momo-mail-flight'
    },
    {
      id: 'momo-mail-flight', scene: 'momo-cut-overhead',
      alt: '모모가 정원 사이로 굽은 길 위를 날아 빨간 우체통으로 가요.'
    },
    {
      id: 'momo-mail-arrival', scene: MAILBOX, hero: 'momo-flying',
      motion: true,
      text: '길 끝에 빨간 우체통이 보여요. 모모가 조심조심 다가갔어요.',
      decorate: tools => fitTarget(tools, mailboxWords)
    },
    {
      id: 'momo-mail-word', scene: MAILBOX, hero: 'momo-flying', kind: 'activity',
      text: '빨간 우체통에 이름표를 달아요.',
      decorate: tools => fitTarget(tools, mailboxWords),
      activity: tools => spellingActivity(tools, mailboxWords)
    },
    {
      id: 'momo-stamp-word', scene: MAILBOX, hero: 'momo-flying', kind: 'activity',
      practiceState: { [mailboxWords.completed]: true },
      completionMotion: true,
      text: '편지를 부치려면 봉투에 우표를 붙여야 해요.',
      decorate(tools) {
        fitTarget(tools, mailboxWords);
        fitTarget(tools, stampWords);
        postLetter(tools);
      },
      activity: tools => spellingActivity(tools, stampWords)
    },
    {
      id: 'momo-letter-close', scene: 'momo-cut-letter-slot',
      alt: '모모가 부리에 문 편지를 빨간 우체통 투입구에 넣어요.',
      after: state => state.momoFirstStop === MAILBOX ? 'momo-flower-approach' : 'momo-return'
    },
    {
      id: 'momo-return', scene: POST_OFFICE, hero: 'momo-flying',
      text: state => state.momoFirstStop === MAILBOX
        ? '편지를 먼저 부치고, 꽃집 간판도 붙였어요. 모모는 우체국으로 돌아왔어요.'
        : '꽃집 간판을 먼저 붙이고, 편지도 부쳤어요. 모모는 우체국으로 돌아왔어요.',
      decorate: deliveryStamps
    },
    {
      id: 'momo-end', scene: POST_OFFICE, hero: 'momo-standing', kind: 'end',
      motion: true,
      text: '첫 배달 도장 두 개가 찍혔어요. “내일도 제가 배달할래요!”',
      decorate: deliveryStamps
    }
  ];

  window.extraBookStyles ||= {};
  window.extraBookStyles.momo = `
    .momo-spelling :is(.momo-controls, .momo-options) {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: clamp(5px, 1.5cqw, 15px);
    }
    @container extra-reader (min-width: 270px) and (max-width: 420px) {
      .momo-spelling:not([data-puzzle="flower"]) .momo-controls { margin-inline-end: 20cqw; }
    }
    .momo-spelling .momo-clue {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      min-width: 44px;
      min-height: 44px;
    }
    .momo-clue svg { width: 1.25em; height: 1.25em; }
    .momo-spelling .momo-word {
      position: relative;
      min-width: 62px;
      min-height: 44px;
      padding-inline: clamp(8px, 2cqw, 18px);
      font-size: clamp(20px, 4.7cqw, 36px);
    }
    .momo-word.is-correct { background-color: #e9edd0; border-color: #8c935f; color: #354122; }
    .momo-word.is-incorrect { background-color: #f5e1c3; border-color: #bb865f; }
    .momo-word:is(.is-correct, .is-incorrect)::after {
      position: absolute;
      top: 1px;
      right: 3px;
      font: 700 12px/1 sans-serif;
      pointer-events: none;
    }
    .momo-word.is-correct::after { color: #376146; content: '✓'; }
    .momo-word.is-incorrect::after { color: #8e4933; content: '×'; }
    .momo-status {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: 0;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    .momo-fit-target {
      position: absolute;
      display: grid;
      place-items: center;
      transform: translate(-50%, -50%);
      color: #603c27;
      font-size: clamp(12px, 4.4cqw, 34px);
      font-weight: 750;
      line-height: 1.1;
    }
    .momo-fit-label {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: .1em;
      padding: .12em .21em;
      border-radius: .16em;
      background: #fae3b9;
      white-space: nowrap;
    }
    .momo-fit-flower { left: 47.6%; top: 28%; }
    .momo-fit-flower .momo-fit-label { background: transparent; }
    .momo-fit-office { left: 81%; top: 44%; width: 23%; aspect-ratio: 3 / 2; }
    .momo-fit-seed { left: 83%; top: 52%; width: 18%; aspect-ratio: 1; }
    .momo-fit-mailbox { left: 77%; top: 53.4%; }
    .momo-fit-stamp { left: 71%; top: 34%; width: 15.5%; aspect-ratio: 1; }
    .momo-fit-seed .momo-fit-label, .momo-fit-stamp .momo-fit-label {
      padding-inline: .08em;
      font-size: .88em;
    }
    .momo-fit-prop, .momo-fit-prop svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
    }
    .momo-fit-gap {
      display: inline-grid;
      place-items: center;
      box-sizing: border-box;
      min-width: 1em;
      min-height: 1.06em;
      border: .075em dashed #a17848;
      border-radius: .16em;
    }
    .momo-fit-wide { min-width: 2.05em; }
    .momo-fit-target.is-written .momo-fit-gap { border-color: transparent; background: #fff1cb; }
    .momo-fit-target.is-fitting .momo-fit-gap { animation: momo-fit-stamp 140ms 290ms both; }
    .momo-moving-piece {
      position: absolute;
      z-index: 4;
      padding: .15em .25em;
      border: 1px solid #98a172;
      border-radius: .18em;
      color: #3c4326;
      background: #f0ecd2;
      font-size: clamp(18px, 4.7cqw, 34px);
      line-height: 1.1;
      box-shadow: 0 2px 4px #6f50377a;
      pointer-events: none;
    }
    .momo-envelope {
      position: absolute;
      left: 77%;
      top: 43.5%;
      width: 7%;
      aspect-ratio: 3 / 2;
      border-radius: 4%;
      opacity: 0;
      background-color: #ffe4ad;
      box-shadow: 0 1px 2px #642e2b70;
    }
    .momo-envelope::before {
      position: absolute;
      inset: 0;
      content: '';
      background: #f7cd95;
      clip-path: polygon(0 0, 50% 69%, 100% 0);
    }
    .momo-envelope.is-posting { animation: momo-post-envelope 520ms 420ms steps(10, end) both; }
    .momo-mail-seal {
      position: absolute;
      left: 83%;
      top: 57%;
      width: 3.2%;
      aspect-ratio: 1;
      border-radius: 50%;
      transform: translate(-50%, -50%) rotate(8deg);
      background-color: #f7d59d;
      box-shadow: 0 1px 2px #6e3f3080;
    }
    .momo-mail-seal.is-stamped { animation: momo-mail-stamp 200ms 790ms both; }
    .momo-delivery-stamps {
      position: absolute;
      left: 64%;
      top: 63%;
      display: flex;
      gap: 4px;
      width: 14%;
      transform: translate(-50%, -50%);
    }
    .momo-delivery-stamp {
      display: grid;
      flex: 1;
      place-items: center;
      padding: 8%;
      aspect-ratio: 1;
      border: 1px dashed #b47850;
      border-radius: 11%;
      background: #fff0ca;
      transform: rotate(-7deg);
    }
    .momo-delivery-stamp:nth-child(2) { transform: rotate(7deg); }
    .momo-delivery-stamp svg, .momo-mail-seal svg { width: 100%; height: 100%; }
    @keyframes momo-post-envelope {
      0% { opacity: 1; transform: translate(-280%, -8%) rotate(-7deg); }
      67% { opacity: 1; transform: translate(-50%, -50%) rotate(0); }
      100% { opacity: 0; transform: translate(-50%, -50%) scaleY(.12); }
    }
    @keyframes momo-fit-stamp {
      from { opacity: 0; transform: scale(.9); }
      to { opacity: 1; transform: scale(1); }
    }
    @keyframes momo-mail-stamp {
      from { opacity: 0; transform: translate(-50%, -50%) rotate(-10deg) scale(1.25); }
      to { opacity: 1; transform: translate(-50%, -50%) rotate(8deg) scale(1); }
    }
    @media (prefers-reduced-motion: reduce) {
      .momo-envelope.is-posting, .momo-mail-seal.is-stamped, .momo-fit-target.is-fitting .momo-fit-gap { animation: none; }
    }
  `;
})();

function playStorybookOpening(stage, { book, bird, reduceMotion, signal }) {
  const overlay = document.createElement('div');
  overlay.className = `storybook-opening ${book}-opening-scene`;
  overlay.dataset.book = book;
  overlay.setAttribute('aria-hidden', 'true');

  function addLayer(className, parent = overlay) {
    const layer = document.createElement('span');
    layer.className = className;
    parent.append(layer);
    return layer;
  }

  let lastLayer;
  if (book === 'harbor') {
    addLayer('harbor-opening-sky');
    addLayer('harbor-opening-shore');
    addLayer('harbor-opening-beam');
    const lighthouse = addLayer('harbor-opening-lighthouse');
    addLayer('harbor-opening-lamp', lighthouse);
    addLayer('harbor-opening-sea');
    addLayer('harbor-opening-wave harbor-opening-wave-back');
    addLayer('harbor-opening-wave harbor-opening-wave-mid');
    lastLayer = addLayer('harbor-opening-wave harbor-opening-wave-front');
  } else {
    addLayer('momo-opening-hills');
    addLayer('momo-opening-table');
    const flyingMomo = document.createElement('img');
    flyingMomo.className = 'momo-opening-bird';
    flyingMomo.alt = '';
    flyingMomo.src = bird;
    overlay.append(flyingMomo);
    lastLayer = addLayer('momo-opening-envelope');
    addLayer('momo-opening-note', lastLayer);
    addLayer('momo-opening-flap', lastLayer);
    addLayer('momo-opening-seal', lastLayer);
  }

  return new Promise(resolve => {
    function finish() {
      clearTimeout(fallback);
      lastLayer.removeEventListener('animationend', onAnimationEnd);
      signal.removeEventListener('abort', finish);
      reduceMotion.removeEventListener('change', onMotionChange);
      overlay.remove();
      resolve();
    }

    function onAnimationEnd(event) {
      if (event.target === lastLayer) finish();
    }

    function onMotionChange(event) {
      if (event.matches) finish();
    }

    const fallback = setTimeout(finish, 1800);
    lastLayer.addEventListener('animationend', onAnimationEnd);
    signal.addEventListener('abort', finish, { once: true });
    reduceMotion.addEventListener('change', onMotionChange);
    stage.append(overlay);
  });
}

function showStorybookStoryboard({ title, rows, book, trigger = document.activeElement, focusScene }) {
  if (!rows.length || document.querySelector('dialog.storybook-storyboard[open]')) return;
  let selectedActivity;
  let returnFocus;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function picture(row) {
    const frame = element('figure', 'storyboard-picture');
    const image = element('img', 'storyboard-scenery');
    image.src = row.image;
    image.alt = row.alt || '';
    image.loading = 'lazy';
    image.decoding = 'async';
    frame.append(image);

    const actor = typeof row.hero === 'string' ? { image: row.hero } : row.hero;
    if (actor?.image) {
      const hero = element('img', 'storyboard-hero');
      hero.src = actor.image;
      hero.alt = '';
      hero.loading = 'lazy';
      hero.decoding = 'async';
      hero.style.setProperty('--storyboard-hero-x', `${actor.x ?? 24}%`);
      hero.style.setProperty('--storyboard-hero-y', `${actor.y ?? 80}%`);
      hero.style.setProperty('--storyboard-hero-width', `${actor.width ?? 18}%`);
      frame.append(hero);
    }
    return frame;
  }

  const kindNames = { story: '이야기', art: '그림', choice: '선택', activity: '활동', cutscene: '그림', ending: '결말' };

  function sceneRow(row, index) {
    const item = element('li', 'storyboard-row');
    item.append(element('span', 'storyboard-number', String(index + 1).padStart(2, '0')));
    item.firstChild.setAttribute('aria-hidden', 'true');
    if (row.image) item.append(picture(row));
    else item.classList.add('storyboard-row-no-art');

    const copy = element('div', 'storyboard-copy');
    copy.append(element('h3', 'storyboard-scene-title', row.title));
    if (row.detail && row.detail !== row.title) copy.append(element('p', 'storyboard-detail', row.detail));
    item.append(copy);

    const meta = element('div', 'storyboard-meta');
    if (row.kind) meta.append(element('span', 'storyboard-kind', kindNames[row.kind] || row.kind));
    if (row.audio) meta.append(element('span', 'storyboard-audio', row.audio === true ? '낭독' : row.audio));
    if (row.duration !== undefined && row.duration !== null && row.duration !== '') {
      meta.append(element('span', 'storyboard-time', typeof row.duration === 'number' ? `${row.duration}초` : row.duration));
    }
    if (row.practice) {
      const replay = element('button', 'storyboard-practice', '다시하기');
      replay.type = 'button';
      replay.setAttribute('aria-label', `${row.title} 다시하기`);
      if (row.id === focusScene) returnFocus = replay;
      replay.addEventListener('click', () => {
        selectedActivity = row.practice;
        dialog.close();
      });
      meta.append(replay);
    }
    if (meta.childElementCount) item.append(meta);
    return item;
  }

  const dialog = element('dialog', 'storybook-storyboard');
  dialog.dataset.book = book || trigger?.closest('.ts-library-reader')?.dataset.openBook || 'tori';
  dialog.setAttribute('aria-labelledby', 'storybook-storyboard-title');

  const header = element('header', 'storyboard-header');
  const headings = element('div', 'storyboard-heading');
  const bookTitle = element('h2', 'storyboard-book-title', title);
  bookTitle.id = 'storybook-storyboard-title';
  headings.append(element('p', 'storyboard-name', '장면 모아보기'), bookTitle);

  const close = element('button', 'storyboard-close', '×');
  close.type = 'button';
  close.autofocus = true;
  close.setAttribute('aria-label', '장면 모아보기 닫기');
  close.addEventListener('click', () => dialog.close());
  header.append(headings, close);

  const sheet = element('section', 'storyboard-sheet');
  sheet.setAttribute('aria-label', '장면 순서');
  sheet.tabIndex = 0;

  const columnHeadings = element('div', 'storyboard-columns');
  columnHeadings.setAttribute('aria-hidden', 'true');
  columnHeadings.append(
    element('span', 'storyboard-column-number', '순서'),
    element('span', 'storyboard-column-art', '그림'),
    element('span', 'storyboard-column-copy', '이야기와 활동'),
    element('span', 'storyboard-column-meta', rows.some(row => row.duration != null && row.duration !== '') ? '유형 · 소리 · 길이' : '유형 · 소리')
  );
  const list = element('ol', 'storyboard-rows');
  list.setAttribute('role', 'list');
  list.append(...rows.map(sceneRow));
  sheet.append(columnHeadings, list);
  dialog.append(header, sheet);
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (selectedActivity) selectedActivity();
    else if (trigger?.isConnected) trigger.focus({ preventScroll: true });
  }, { once: true });

  document.body.append(dialog);
  dialog.showModal();
  returnFocus?.focus();
}

function createExtraReader({ audio, returnToCover, assets }) {
  const progressVersion = 1;
  const sceneTitles = {
    'harbor-opening': '그림엽서를 기다려요', 'choose-boat': '돌아올 배를 골라요', 'count-buoys': '부표를 세어요',
    'harbor-swim': '등대로 헤엄치는 나루', 'climb-lighthouse': '등대에 올라요', 'harbor-stair-view': '등대의 나선 계단',
    'watch-signal': '배의 불빛 신호', 'fill-lighthouse': '등대에 불을 밝혀요', 'boat-arrives': '배가 항구에 와요',
    'harbor-dock-view': '부두와 기다리던 배', 'add-cargo': '상자를 배에 실어요',
    'unload-cargo': '상자를 부두에 내려요', 'harbor-end': '나루가 받은 그림엽서',
    'momo-start': '모모의 첫 배달', 'momo-office-word': '봉투에 이름표 붙이기', 'momo-route': '먼저 들를 곳을 골라요',
    'momo-flower-approach': '꽃집으로 날아가요', 'momo-flower-arrival': '꽃집에 도착했어요', 'momo-flower-word': '꽃집 간판 채우기',
    'momo-seed-view': '창가의 씨앗 봉지', 'momo-seed-word': '씨앗 봉지 글자 맞추기', 'momo-mail-flight': '빨간 우체통으로 날아가요',
    'momo-mail-arrival': '우체통에 도착했어요', 'momo-mail-word': '우체통 이름표 맞추기', 'momo-stamp-word': '봉투에 우표 붙이기',
    'momo-letter-close': '우체통에 넣는 편지', 'momo-return': '우체국으로 돌아온 모모', 'momo-end': '첫 배달 도장 두 개'
  };
  const arrow = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 5h16l8 8v14H4z" fill="currentColor"/><path d="M20 5v8h8" fill="none" stroke="#fff3d7" stroke-width="1.5"/><path d="m12 12 6 5-6 5" fill="none" stroke="#fff3d7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const bookIcon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 8c-4-3-10-3-14-1v18c5-2 10-1 14 2 4-3 9-4 14-2V7c-4-2-10-2-14 1z" fill="#f6dfac" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16 8v19M6 12l6 1m-6 4 6 1m8-5 6-1m-6 6 6-1" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
  const element = document.createElement('section');
  element.id = 'extraReader';
  element.className = 'extra-reader';
  element.hidden = true;
  element.lang = 'ko';
  element.innerHTML = `<div class="extra-stage">
    <img class="extra-background" alt="" draggable="false">
    <img class="extra-hero" alt="" draggable="false" hidden>
    <div class="extra-decor" aria-hidden="true"></div>
    <p class="extra-copy" tabindex="-1"></p>
    <div class="extra-content" tabindex="-1" hidden></div>
  </div>
  <div class="extra-nav" role="group" aria-label="책장 넘기기">
    <button type="button" class="extra-back cursor-interaction" aria-label="이전 페이지" hidden>${arrow}</button>
    <button type="button" class="extra-next cursor-interaction" aria-label="다음 페이지">${arrow}</button>
    <button type="button" class="extra-finish cursor-interaction" aria-label="표지로 돌아가기" hidden>${bookIcon}</button>
    <button type="button" class="extra-storyboard cursor-interaction" aria-label="장면 모아보기" title="장면 모아보기" hidden><span aria-hidden="true">장면</span></button>
    <button type="button" class="extra-practice-exit cursor-interaction" hidden><span class="extra-practice-label">타임라인으로</span><span class="extra-practice-short" aria-hidden="true">장면</span></button>
    <button type="button" class="extra-practice-reset cursor-interaction" aria-label="다시하기" hidden><span class="extra-practice-label">다시하기</span><span class="extra-practice-short" aria-hidden="true">다시</span></button>
  </div>`;

  const stage = element.querySelector('.extra-stage');
  const background = element.querySelector('.extra-background');
  const hero = element.querySelector('.extra-hero');
  const decor = element.querySelector('.extra-decor');
  const copy = element.querySelector('.extra-copy');
  const content = element.querySelector('.extra-content');
  const nav = element.querySelector('.extra-nav');
  const back = element.querySelector('.extra-back');
  const next = element.querySelector('.extra-next');
  const finish = element.querySelector('.extra-finish');
  const storyboard = element.querySelector('.extra-storyboard');
  const practiceExit = element.querySelector('.extra-practice-exit');
  const practiceReset = element.querySelector('.extra-practice-reset');
  const sessions = new Map();
  const savedProgress = new Map();
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current;
  let pageEvents;

  function evaluate(value, state = current.state) {
    return typeof value === 'function' ? value(state) : value;
  }

  function isRecord(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function restoreProgress(book) {
    const saved = window.openai?.widgetState?.privateContent?.extraStorybooks?.[book];
    const pages = window.extraBookContent[book];
    if (!Array.isArray(pages) || !isRecord(saved) || saved.version !== progressVersion || !isRecord(saved.state) || !Array.isArray(saved.trail)
      || !Array.isArray(saved.visited) || !Number.isInteger(saved.index) || saved.index < 0 || saved.index >= saved.trail.length) return null;

    const ids = new Set(pages.map(page => page.id));
    if (!saved.visited.length || !saved.visited.every(id => ids.has(id)) || saved.trail[0]?.id !== pages[0].id
      || !saved.trail.every(entry => isRecord(entry) && ids.has(entry.id) && isRecord(entry.before)
        && isRecord(entry.memory) && typeof entry.completed === 'boolean')) return null;
    return saved;
  }

  function writeProgress(book, snapshot) {
    const serialized = snapshot && JSON.stringify(snapshot);
    if (savedProgress.get(book) === serialized) return;
    savedProgress.set(book, serialized);
    window.openai?.setWidgetState?.(previous => {
      const stories = { ...previous?.privateContent?.extraStorybooks };
      if (snapshot) stories[book] = snapshot;
      else delete stories[book];
      return { ...previous, privateContent: { ...previous?.privateContent, extraStorybooks: stories } };
    })?.catch(() => {});
  }

  function save() {
    if (!current?.visited.size || current.practice) return;
    writeProgress(current.book, {
      version: progressVersion, index: current.index, state: current.state,
      visited: [...current.visited], trail: current.trail
    });
  }

  function newSession(book, title, saved) {
    const pages = window.extraBookContent[book];
    const progress = saved ? structuredClone(saved) : null;
    return {
      book, title, pages: new Map(pages.map(page => [page.id, page])), order: pages.map(page => page.id),
      visited: new Set(progress?.visited), state: progress?.state ?? {},
      trail: progress?.trail ?? [{ id: pages[0].id, before: {}, memory: {}, completed: false }], index: progress?.index ?? 0
    };
  }

  function practicePage(book, id) {
    if (!Object.hasOwn(window.extraBookContent, book)) return null;
    return window.extraBookContent[book].find(page => page.id === id && page.activity) ?? null;
  }

  function practiceState(book, page, variant) {
    const route = window.extraBookContent[book].find(candidate => candidate.choiceKey);
    const options = evaluate(route?.choices, {}) ?? [];
    const selection = options.find(option => page.id.endsWith('-' + option.value))
      ?? options.find(option => option.value === variant) ?? options[0];
    return { ...page.practiceState, ...(selection && { [route.choiceKey]: selection.value }) };
  }

  function resetActivity(moveFocus) {
    const { id, initialState } = current.practice;
    current.state = structuredClone(initialState);
    current.trail = [{ id, before: structuredClone(initialState), memory: {}, completed: false }];
    render(moveFocus);
  }

  function openPractice(book, title, id, { variant, state, onExit, exitLabel = '타임라인으로' }) {
    const page = practicePage(book, id);
    if (!page) return;
    current = newSession(book, title);
    current.practice = { id, initialState: structuredClone(state ?? practiceState(book, page, variant)), onExit, exitLabel };
    element.dataset.book = book;
    element.setAttribute('aria-label', title);
    resetActivity(true);
  }

  function setPracticeControls() {
    const practice = current.practice;
    practiceExit.hidden = practiceReset.hidden = !practice;
    if (practice) {
      practiceExit.setAttribute('aria-label', practice.exitLabel);
      practiceExit.querySelector('.extra-practice-label').textContent = practice.exitLabel;
    }
    nav.setAttribute('aria-label', practice ? '활동 다시하기' : '책장 넘기기');
    if (practice) element.dataset.mode = 'practice';
    else delete element.dataset.mode;
  }

  // Interactive pages update their own puzzle memory, including after a signal finishes.
  new MutationObserver(save).observe(content, { attributes: true, childList: true, subtree: true });

  function showHero(pose) {
    hero.hidden = !pose;
    if (!pose) return;
    hero.dataset.hero = pose;
    if (hero.getAttribute('src') !== assets[pose]) hero.src = assets[pose];
  }

  function showChoices(page, entry, choices) {
    const group = document.createElement('div');
    group.className = 'extra-options';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', '이야기 선택');
    const buttons = choices.map(({ value, label, description, icon }, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'extra-option cursor-interaction';
      button.dataset.value = value;
      button.setAttribute('aria-pressed', String(current.state[page.choiceKey] === value));
      if (icon) {
        const art = document.createElement('span');
        art.className = 'extra-choice-icon';
        art.setAttribute('aria-hidden', 'true');
        art.innerHTML = icon;
        button.append(art);
      }
      const title = document.createElement('span');
      title.className = 'extra-choice-label';
      title.textContent = label;
      button.append(title);
      if (description) {
        const detail = document.createElement('span');
        detail.id = `extra-choice-${page.id}-${index}`;
        detail.className = 'extra-choice-description';
        detail.textContent = description;
        button.setAttribute('aria-describedby', detail.id);
        button.append(detail);
      }
      button.addEventListener('click', () => {
        if (current.state[page.choiceKey] !== value) {
          current.trail.splice(current.index + 1);
          current.state = { ...entry.before, [page.choiceKey]: value };
          for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
        }
        next.hidden = false;
      });
      return button;
    });
    group.append(...buttons);
    content.append(group);
  }

  function render(moveFocus = false) {
    pageEvents?.abort();
    pageEvents = new AbortController();
    const { signal } = pageEvents;
    const entry = current.trail[current.index];
    const page = current.pages.get(entry.id);
    const scene = evaluate(page.scene);
    const illustration = evaluate(page.alt) || '';
    const pose = evaluate((entry.completed && page.completionHero) || page.hero);
    const choices = evaluate(page.choices);
    const ending = page.kind === 'end';
    const practicing = Boolean(current.practice);
    const hasControls = Boolean(choices || page.activity);
    const firstVisit = !current.visited.has(page.id);
    current.visited.add(page.id);
    stage.classList.remove('extra-is-opening');
    nav.inert = false;
    stage.dataset.scene = scene;
    stage.dataset.page = page.id;
    delete stage.dataset.sceneCompleted;
    if (firstVisit && page.motion && !hasControls && !reduceMotion.matches) {
      stage.dataset.sceneMotion = page.id;
    } else delete stage.dataset.sceneMotion;
    stage.classList.toggle('extra-has-controls', hasControls);
    stage.classList.toggle('extra-has-choices', Boolean(choices));
    stage.classList.toggle('extra-is-end', ending);
    if (background.getAttribute('src') !== assets[scene]) background.src = assets[scene];
    background.alt = illustration;
    if (illustration) background.tabIndex = -1;
    else background.removeAttribute('tabindex');
    background.hidden = false;
    showHero(pose);
    const narration = evaluate(page.text) || '';
    copy.textContent = narration;
    copy.hidden = !narration;
    setPracticeControls();
    back.hidden = practicing || current.index === 0;
    next.hidden = practicing || ending || (choices && !current.state[page.choiceKey]) || (page.activity && !entry.completed);
    finish.hidden = !ending;
    storyboard.hidden = !ending;
    content.hidden = !hasControls;
    content.replaceChildren();
    decor.replaceChildren();

    const api = {
      state: current.state,
      memory: entry.memory,
      signal,
      speak: (message, options) => audio.speak(message, options),
      done({ animate = false } = {}) {
        if (signal.aborted) return;
        const firstCompletion = !entry.completed;
        entry.completed = true;
        if (firstCompletion && page.completionHero) showHero(evaluate(page.completionHero));
        if (firstCompletion && animate && page.completionMotion && !reduceMotion.matches) {
          stage.dataset.sceneCompleted = page.id;
        }
        next.hidden = practicing || ending;
      }
    };
    page.decorate?.({ root: decor, ...api });
    if (choices) showChoices(page, entry, choices);
    if (page.activity) page.activity({ root: content, ...api });
    audio.setText(narration);
    if (moveFocus) {
      const focusTarget = illustration ? background : narration ? copy : content;
      focusTarget.focus({ preventScroll: true });
    }
    save();
  }

  function openWithIntro(book) {
    pageEvents?.abort();
    pageEvents = new AbortController();
    const { signal } = pageEvents;
    delete stage.dataset.scene;
    delete stage.dataset.page;
    delete stage.dataset.sceneMotion;
    delete stage.dataset.sceneCompleted;
    stage.classList.remove('extra-has-controls', 'extra-has-choices', 'extra-is-end');
    stage.classList.add('extra-is-opening');
    for (const image of [background, hero]) {
      image.hidden = true;
      image.removeAttribute('src');
    }
    background.alt = '';
    background.removeAttribute('tabindex');
    for (const layer of [decor, copy, content]) layer.replaceChildren();
    copy.hidden = content.hidden = true;
    nav.inert = true;
    setPracticeControls();
    back.hidden = next.hidden = finish.hidden = storyboard.hidden = true;
    audio.setText('');

    void playStorybookOpening(stage, { book, bird: assets['momo-flying'], reduceMotion, signal }).then(() => {
      if (!signal.aborted) render();
    });
  }

  function appendPage(id) {
    current.trail.push({ id, before: { ...current.state }, memory: {}, completed: false });
  }

  back.addEventListener('click', () => {
    if (back.hidden || !current) return;
    current.index -= 1;
    render(true);
  });
  next.addEventListener('click', () => {
    if (next.hidden || !current) return;
    const id = current.trail[current.index].id;
    const page = current.pages.get(id);
    if (!current.trail[current.index + 1]) {
      const nextId = evaluate(page.after) ?? current.order[current.order.indexOf(id) + 1];
      if (!current.pages.has(nextId)) return;
      appendPage(nextId);
    }
    current.index += 1;
    render(true);
  });
  finish.addEventListener('click', () => {
    if (finish.hidden || !current) return;
    save();
    returnToCover();
  });
  practiceExit.addEventListener('click', () => current?.practice?.onExit());
  practiceReset.addEventListener('click', () => {
    if (current?.practice) resetActivity(true);
  });

  function showTimeline(trigger, focusScene) {
    const reading = current;
    const { title, book, trail, pages } = reading;
    const rows = trail.map((entry, index) => {
      const page = pages.get(entry.id);
      const state = trail[index + 1]?.before ?? reading.state;
      const illustration = evaluate(page.alt, state);
      const narration = evaluate(page.text, state);
      const choices = evaluate(page.choices, state);
      const selected = choices?.find(option => option.value === state[page.choiceKey]);
      const pose = evaluate((entry.completed && page.completionHero) || page.hero, state);
      return {
        id: page.id,
        image: assets[evaluate(page.scene, state)], hero: assets[pose],
        title: selected?.label ?? sceneTitles[page.id.replace(/-(?:sail|mail)$/u, '')] ?? '이야기 장면',
        detail: narration || illustration, audio: Boolean(narration),
        kind: page.kind === 'end' ? '결말' : choices ? '선택' : page.activity ? '활동' : illustration ? '그림' : '이야기',
        practice: page.activity ? () => openPractice(book, title, page.id, {
          state: entry.before,
          exitLabel: '장면 모아보기',
          onExit() {
            current = reading;
            render();
            showTimeline(trigger, page.id);
          }
        }) : null
      };
    });
    showStorybookStoryboard({ title, rows, book, trigger, focusScene });
  }

  storyboard.addEventListener('click', event => {
    if (!storyboard.hidden && current) showTimeline(event.currentTarget);
  });

  return {
    element,
    canPractice: (book, id) => Boolean(practicePage(book, id)),
    openPractice,
    canContinue(book) {
      return sessions.has(book) ? Boolean(sessions.get(book).visited.size) : Boolean(restoreProgress(book));
    },
    open(book, title, mode = 'continue') {
      element.dataset.book = book;
      element.setAttribute('aria-label', title);
      if (mode === 'start') {
        current = newSession(book, title);
        writeProgress(book, null);
      } else {
        current = sessions.get(book) ?? newSession(book, title, restoreProgress(book));
      }
      current.title = title;
      sessions.set(book, current);
      if (!current.visited.size && !reduceMotion.matches) openWithIntro(book);
      else render();
    },
    close() {
      save();
      pageEvents?.abort();
      stage.classList.remove('extra-is-opening');
      nav.inert = false;
      delete stage.dataset.sceneMotion;
      delete stage.dataset.sceneCompleted;
      pageEvents = undefined;
      current = undefined;
    }
  };
}

(() => {
  'use strict';

  const steppingStones = [
    ['large_stone', 32.1, 69.2, 9.4],
    ['small_stone', 40.4, 72.9, 7.7],
    ['large_stone', 48.2, 70.8, 8.7],
    ['small_stone', 56.5, 73.2, 7.9],
    ['large_stone', 64.5, 69.9, 9.4]
  ];

  window.renderToriSceneChoiceArt = ({ key, id, asset, art, fruitPouch }) => {
    if (key === 'produce') return fruitPouch(asset);

    const prop = document.createElement('span');
    prop.setAttribute('aria-hidden', 'true');
    if (key === 'location') {
      prop.className = 'ts-choice-wayfinder';
      prop.append(art(asset, 'ts-choice-wayfinder-art'));
    } else if (id === 'wood') {
      prop.className = 'ts-choice-wood-silhouette';
      prop.append(art('wood'));
    } else {
      prop.className = 'ts-choice-stone-course';
      for (const [key, x, y, width] of steppingStones) {
        const stone = art(key, 'ts-choice-course-stone');
        stone.style.setProperty('--course-x', `${x}%`);
        stone.style.setProperty('--course-y', `${y}%`);
        stone.style.setProperty('--course-w', `${width}%`);
        prop.append(stone);
      }
    }
    return prop;
  };
})();

function paintStorybookLandscape(art, pick, book, source) {
  // The paths use the original 1536 × 1024 illustration coordinates.
  // Shared edges follow the visible paper silhouette, including the two pier posts.
  const forestDown = `C568 480 579 491 575 502 C565 520 540 531 520 543
    C499 554 484 568 475 580 C498 591 520 611 526 632
    C503 647 477 662 453 677 C452 668 421 665 419 680
    L419 715 L339 777 L339 773 C338 761 300 761 299 773 L299 854
    C345 882 401 920 420 957 C432 980 427 1004 414 1024`;
  const forestUp = `C427 1004 432 980 420 957 C401 920 345 882 299 854
    L299 773 C300 761 338 761 339 773 L339 777 L419 715 L419 680
    C421 665 452 668 453 677 C477 662 503 647 526 632
    C520 611 498 591 475 580 C484 568 499 554 520 543
    C540 531 565 520 575 502 C579 491 568 480 549 468`;

  // Trace the complete flower mound and its foreground leaf before reaching the path.
  const villageDown = `C1020 501 1007 532 1007 554 C1026 557 1041 568 1050 581
    C1058 582 1063 586 1064 590 L1047 600 C1036 611 1028 625 1028 640
    C1028 648 1030 654 1033 660 L1030 670 C1007 665 982 678 973 699
    C968 710 965 719 965 725 L993 733 C970 737 948 749 934 766
    C922 782 917 797 916 809 L978 822 C959 841 946 861 944 880
    C941 903 950 921 967 938 C989 959 1014 971 1037 993 L1076 1024`;
  const villageUp = `L1037 993 C1014 971 989 959 967 938 C950 921 941 903 944 880
    C946 861 959 841 978 822 L916 809 C917 797 922 782 934 766
    C948 749 970 737 993 733 L965 725 C965 719 968 710 973 699
    C982 678 1007 665 1030 670 L1033 660 C1030 654 1028 648 1028 640
    C1028 625 1036 611 1047 600 L1064 590 C1063 586 1058 582 1050 581
    C1041 568 1026 557 1007 554 C1007 532 1020 501 1036 480`;
  const shapes = {
    tori: {
      box: [0, 246, 584, 778],
      path: `M0 295 C20 278 38 272 55 272 C75 247 103 247 128 265
        C155 245 189 249 215 275 C237 276 256 289 268 310 L281 314
        C316 306 354 314 386 339 C414 364 425 391 440 406
        C461 393 490 395 505 414 C527 414 548 438 545 462 L549 468
        ${forestDown}
        H0 Z`
    },
    harbor: {
      box: [296, 347, 780, 677],
      path: `M549 468 C576 463 610 459 647 467 C668 471 680 480 696 476
        C728 466 757 463 782 470 C805 474 823 484 842 480 C858 476 876 470 886 469
        L892 441 L885 436 L886 428 L891 425 L891 419 L899 418 L899 394
        L893 394 Q888 391 896 384 L926 360 Q919 354 925 350 Q931 344 937 351 L936 362
        L966 387 Q971 392 963 395 L959 395 L959 418 L968 421 L972 427 L970 435 L966 440 L972 468
        C998 470 1014 474 1036 480 ${villageDown}
        L414 1024 ${forestUp} Z`
    },
    momo: {
      box: [912, 289, 624, 735],
      path: `M1036 480 C1067 448 1103 434 1145 434 C1175 393 1216 372 1265 375
        C1305 321 1351 292 1396 290 C1453 286 1496 308 1536 343 V1024 H1076
        ${villageUp} Z`
    }
  };
  const { box: [x, y, width, height], path } = shapes[book];
  for (const [key, value] of [['left', x / 1536], ['top', y / 1024], ['width', width / 1536], ['height', height / 1024]]) {
    pick.style.setProperty(`--landscape-${key}`, `${value * 100}%`);
  }

  const namespace = 'http://www.w3.org/2000/svg';
  function shape(tag, attributes) {
    const element = document.createElementNS(namespace, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
  }

  const scene = shape('svg', { viewBox: `${x} ${y} ${width} ${height}`, preserveAspectRatio: 'none', focusable: 'false' });
  const mask = shape('clipPath', { id: `landscape-clip-${book}` });
  mask.append(shape('path', { d: path }));
  const definitions = shape('defs', {});
  definitions.append(mask);
  const picture = shape('image', { href: source, width: 1536, height: 1024, class: 'ts-landscape-picture', 'clip-path': `url(#landscape-clip-${book})` });
  const border = shape('path', { d: path, class: 'ts-landscape-outline', 'vector-effect': 'non-scaling-stroke' });
  const hit = shape('path', { d: path, class: 'ts-landscape-hit' });
  scene.append(definitions, picture, border, hit);
  art.append(scene);
}

for (const css of Object.values(window.extraBookStyles || {})) {
  const element = document.createElement('style');
  element.textContent = css;
  document.head.append(element);
}
