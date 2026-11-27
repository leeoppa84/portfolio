const NORMAL = [
  { id: 'Q01', npcId: 'NPC01', nextId: 'Q02' },
  { id: 'Q02', npcId: 'NPC02', nextId: 'Q03' },
  { id: 'Q03', npcId: 'NPC02', nextId: 'Q04' },
  { id: 'Q04', npcId: 'NPC03', nextId: null }
];
const BROKEN = [
  { id: 'Q01', npcId: 'NPC01', nextId: 'Q02' },
  { id: 'Q02', npcId: 'NPC99', nextId: 'Q01' },
  { id: 'Q02', npcId: 'NPC02', nextId: 'Q88' },
  { id: 'Q04', npcId: 'NPC03', nextId: null }
];

// 가상 데이터만 검사하며 입력을 코드로 실행하지 않습니다.
export function validateQuests(value) {
  if (!Array.isArray(value) || !value.length) return ['오류 · 퀘스트를 하나 이상 포함한 배열을 입력해 주세요.'];
  const messages = [], ids = new Map(), npcs = new Set(['NPC01', 'NPC02', 'NPC03']);
  value.forEach((q, i) => {
    if (!q || typeof q !== 'object' || Array.isArray(q) || typeof q.id !== 'string' || !q.id.trim()) {
      messages.push(`오류 · ${i + 1}행의 id는 빈 문자열이 아닌 문자여야 합니다.`); return;
    }
    if (ids.has(q.id)) messages.push(`중복 ID · ${q.id} (${i + 1}행)`);
    else ids.set(q.id, q);
    if (!npcs.has(q.npcId)) messages.push(`없는 NPC 참조 · ${q.id}: ${String(q.npcId)}`);
  });
  value.forEach(q => {
    if (!q || typeof q !== 'object') return;
    if (q.nextId !== null && q.nextId !== '' && q.nextId !== undefined && !ids.has(q.nextId)) messages.push(`없는 nextId · ${q.id}: ${String(q.nextId)}`);
  });
  const visited = new Set(), active = new Set(), cycles = new Set();
  function walk(id) {
    if (!ids.has(id)) return;
    if (active.has(id)) { cycles.add(id); return; }
    if (visited.has(id)) return;
    visited.add(id); active.add(id); walk(ids.get(id).nextId); active.delete(id);
  }
  ids.forEach((_, id) => walk(id));
  cycles.forEach(id => messages.push(`순환 참조 · ${id}로 되돌아오는 연결이 있습니다.`));
  const reachable = new Set();
  let current = value[0]?.id;
  while (ids.has(current) && !reachable.has(current)) { reachable.add(current); current = ids.get(current).nextId; }
  ids.forEach((_, id) => { if (!reachable.has(id)) messages.push(`도달 불가 · 시작 퀘스트 ${String(value[0]?.id)}에서 ${id}에 도달하지 못합니다.`); });
  return messages.length ? messages : [`정상 · 퀘스트 ${value.length}개, NPC 참조 및 연결에 문제가 없습니다.`, `시작 퀘스트 ${value[0].id}에서 모든 퀘스트에 도달합니다.`];
}

const mapBase = `<rect x="1" y="1" width="798" height="438" rx="12" fill="#12171b" stroke="#343a41"/>
  <defs><pattern id="lab-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#242c32" stroke-width="1"/></pattern></defs>
  <rect x="1" y="1" width="798" height="438" rx="12" fill="url(#lab-grid)"/>
  <path d="M64 334V94H304V48H722V358H420V392H64Z" fill="#20282d" stroke="#56616b" stroke-width="2"/>
  <path d="M84 314V114H324V68H702V338H400V372H84Z" fill="#161d22" stroke="#2e383f"/>
  <path d="M280 94V238M280 290V334M420 48V140M420 200V358" stroke="#778089" stroke-width="9"/>
  <path d="M420 140V200" stroke="#d1f485" stroke-width="5"/>
  <rect x="610" y="100" width="55" height="42" fill="#343c42" stroke="#66717a"/>
  <rect x="600" y="276" width="65" height="36" fill="#343c42" stroke="#66717a"/>`;

export function initLabs() {
  const root = document.getElementById('lab-root');
  if (!root || root.dataset.initialized) return;
  root.dataset.initialized = 'true';
  root.innerHTML = `<div class="lab-workbench">
    <div class="lab-tabs" role="tablist" aria-label="기획 작업실">
      <button class="lab-tab" role="tab" id="lab-tab-boss" aria-controls="lab-panel-boss" aria-selected="true" tabindex="0">보스 등장 시퀀스</button>
      <button class="lab-tab" role="tab" id="lab-tab-npc" aria-controls="lab-panel-npc" aria-selected="false" tabindex="-1">NPC 배치와 시선</button>
      <button class="lab-tab" role="tab" id="lab-tab-quest" aria-controls="lab-panel-quest" aria-selected="false" tabindex="-1">퀘스트 데이터 검사</button>
    </div>
    <section class="lab-panel" id="lab-panel-boss" role="tabpanel" aria-labelledby="lab-tab-boss">
      <div class="lab-intro"><span class="lab-tag">설계 설명용 재구성</span><h3>이벤트는 순서보다 조건이 중요합니다.</h3><p>보스 AI가 준비되기 전, 단계별 스크립트를 설계하고 직접 플레이로 예외 동선을 검토했던 경험을 재구성했습니다.</p></div>
      <div class="lab-split"><div class="lab-stage"><div class="lab-map-heading"><span>보스 구역 · 블록아웃</span><span id="lab-time-label">00.0초 / 20초</span></div>
        <svg class="lab-map" viewBox="0 0 800 440" role="img" aria-label="플레이어의 동선과 보스 등장 단계를 보여주는 구역 지도">${mapBase}
          <path id="lab-route-line" d="M105 266H310L340 170L455 185" fill="none" stroke="#d1f485" stroke-width="2" stroke-dasharray="7 7" opacity=".5"/>
          <circle cx="340" cy="170" r="42" fill="#d1f485" fill-opacity=".07" stroke="#d1f485" stroke-dasharray="4 5"/>
          <text x="299" y="111" class="lab-svg-text">접근 감지 영역</text><text x="233" y="241" class="lab-svg-text">정문</text>
          <g id="lab-boss-marker"><circle r="30" fill="#e9ad79" fill-opacity=".1"/><path d="M0 -18L18 0L0 18L-18 0Z" fill="#e9ad79"/><text y="47" text-anchor="middle" class="lab-svg-text">보스</text></g>
          <g id="lab-player-marker"><circle r="18" fill="#d1f485" fill-opacity=".15"/><circle r="8" fill="#d1f485"/><text y="36" text-anchor="middle" class="lab-svg-text">플레이어</text></g>
          <text x="99" y="352" class="lab-svg-text">시작 지점</text><text x="610" y="211" class="lab-svg-text">보스 대기실</text>
        </svg><div class="lab-legend"><span><i class="lab-player-dot"></i>플레이어</span><span><i class="lab-boss-dot"></i>보스</span><span>점선: 설계 동선</span></div></div>
        <div class="lab-controls"><div class="lab-control-title">조건을 바꿔 확인해 보세요.</div>
          <div class="lab-segment" role="group" aria-label="플레이어 동선"><button id="lab-route-normal" aria-pressed="true">정상 동선</button><button id="lab-route-detour" aria-pressed="false">우회 동선</button></div>
          <ol class="lab-steps"><li>정문 통과</li><li>플레이어 접근</li><li>보스 등장</li><li>지정 지점 이동</li><li>플레이어 조우</li></ol>
          <div class="lab-status" id="lab-boss-status" role="status"></div>
          <label class="lab-label" for="lab-timeline">시퀀스 시간</label><input id="lab-timeline" type="range" min="0" max="20" step="0.05" value="0">
          <div class="lab-buttons"><button id="lab-play" class="lab-primary">재생</button><button id="lab-reset">초기화</button></div>
          <p class="lab-note">실무 빌드가 아닌 설명용 데모입니다. 우회 동선의 5~9초에서 접근 조건을 기다립니다.</p>
        </div></div>
    </section>
    <section class="lab-panel" id="lab-panel-npc" role="tabpanel" aria-labelledby="lab-tab-npc" hidden>
      <div class="lab-intro"><span class="lab-tag">홈페이지용 가상 예제</span><h3>배치 한 번으로 달라지는 만남의 방향.</h3><p>지도를 누르거나 NPC를 끌어 위치를 바꿔 보세요. 이동 경로와 인물의 시선이 자연스럽게 만나는지 확인합니다.</p></div>
      <div class="lab-split"><div class="lab-stage"><div class="lab-map-heading"><span>작은 광장 · 배치 검토</span><span>1칸 = 1m</span></div>
        <svg id="lab-npc-map" class="lab-map lab-interactive-map" viewBox="0 0 800 440" role="img" aria-label="NPC 위치를 클릭하거나 드래그하여 조정하는 가상 광장 지도">
          <defs><pattern id="lab-npc-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#242c32" stroke-width="1"/></pattern></defs><rect x="1" y="1" width="798" height="438" rx="12" fill="#141b20" stroke="#343a41"/><rect x="1" y="1" width="798" height="438" rx="12" fill="url(#lab-npc-grid)"/>
          <path d="M100 350L280 240L510 240L700 100" stroke="#344039" stroke-width="64" fill="none"/><path d="M100 350L280 240L510 240L700 100" stroke="#d1f485" stroke-width="2" fill="none" stroke-dasharray="7 7"/>
          <rect x="70" y="60" width="155" height="90" rx="4" fill="#252e35" stroke="#55616a"/><text x="112" y="112" class="lab-svg-text">주점</text>
          <rect x="565" y="310" width="155" height="75" rx="4" fill="#252e35" stroke="#55616a"/><text x="611" y="352" class="lab-svg-text">상점</text>
          <circle cx="100" cy="350" r="8" fill="#d1f485"/><text x="56" y="392" class="lab-svg-text">입장 지점</text>
          <g id="lab-npc-baseline" opacity=".35"><circle cx="360" cy="120" r="14" fill="none" stroke="#a8adb4" stroke-dasharray="4 4"/><text x="382" y="122" class="lab-svg-text">기본 배치</text></g>
          <path id="lab-npc-distance" stroke="#e9ad79" stroke-width="2" stroke-dasharray="4 5"/>
          <g id="lab-npc-marker"><path d="M0 0L130 -66A146 146 0 0 1 130 66Z" fill="#e9ad79" fill-opacity=".12" stroke="#e9ad79" stroke-opacity=".4"/><path d="M0 0H100" stroke="#e9ad79"/><circle r="15" fill="#e9ad79" stroke="#161b20" stroke-width="4"/></g>
          <text id="lab-npc-caption" class="lab-svg-text">NPC</text>
        </svg><div class="lab-legend"><span><i class="lab-player-dot"></i>플레이어 경로</span><span><i class="lab-boss-dot"></i>NPC와 시야</span></div></div>
        <div class="lab-controls"><div class="lab-control-title">맥락을 보며 조정합니다.</div>
          <div class="lab-segment" role="group" aria-label="배치 비교"><button id="lab-npc-default" aria-pressed="true">기본 배치</button><button id="lab-npc-revised" aria-pressed="false">수정 예시</button></div>
          <label class="lab-label" for="lab-npc-x">가로 위치</label><input id="lab-npc-x" type="range" min="40" max="760" step="1" value="360">
          <label class="lab-label" for="lab-npc-y">세로 위치</label><input id="lab-npc-y" type="range" min="40" max="400" step="1" value="120">
          <label class="lab-label" for="lab-npc-angle">시선 각도 <output id="lab-angle-value">90°</output></label><input id="lab-npc-angle" type="range" min="0" max="359" value="90">
          <dl class="lab-metrics"><div><dt>좌표 (m)</dt><dd id="lab-npc-coords"></dd></div><div><dt>경로까지 최단 거리</dt><dd id="lab-npc-distance-value"></dd></div><div><dt>기본 위치에서 이동</dt><dd id="lab-npc-shift"></dd></div></dl>
          <p class="lab-note">시선은 오른쪽 0°, 아래쪽 90° 기준입니다. 거리는 경로 선분까지의 최단 거리이며, 충돌을 고려한 길찾기 결과는 아닙니다.</p><p class="lab-note">실제 게임의 배치 결과가 아닌 가상 예제입니다.</p>
        </div></div>
    </section>
    <section class="lab-panel" id="lab-panel-quest" role="tabpanel" aria-labelledby="lab-tab-quest" hidden>
      <div class="lab-intro"><span class="lab-tag">브라우저에서 실행되는 가상 예제</span><h3>데이터 연결의 실수를 먼저 찾습니다.</h3><p>퀘스트 연결을 수정하고 검사해 보세요. 중복·참조 누락·순환·도달 불가를 실제 데이터로 확인합니다.</p></div>
      <div class="lab-quest-layout"><div class="lab-editor-wrap"><div class="lab-map-heading"><label for="lab-quest-json">퀘스트 데이터 · JSON</label><span>시작: 배열의 첫 퀘스트</span></div><textarea id="lab-quest-json" spellcheck="false" aria-describedby="lab-quest-hint"></textarea><p class="lab-note" id="lab-quest-hint">사용 가능한 NPC: NPC01, NPC02, NPC03 · 마지막 nextId는 null입니다.</p><div class="lab-buttons"><button id="lab-quest-normal">정상 예제</button><button id="lab-quest-broken">오류 예제</button><button id="lab-quest-run" class="lab-primary">검사</button></div></div>
        <div class="lab-quest-output"><div class="lab-result-heading"><h4>검사 결과</h4><button id="lab-quest-copy">결과 복사</button></div><div id="lab-quest-results" role="status" aria-live="polite"></div><p id="lab-copy-status" class="lab-note" role="status"></p><textarea id="lab-copy-fallback" class="lab-copy-fallback" aria-label="수동 복사용 검사 결과" readonly hidden></textarea><p class="lab-note">입력은 현재 브라우저에서만 처리됩니다. 생성형 AI나 서버를 호출하지 않습니다.</p></div>
      </div>
    </section>
  </div>`;
  const $ = selector => root.querySelector(selector);
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  function activate(index) {
    tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; panels[i].hidden = i !== index; });
    if (index !== 0) stop();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(i));
    tab.addEventListener('keydown', event => {
      let index;
      if (event.key === 'ArrowRight') index = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') index = (i + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') index = 0;
      else if (event.key === 'End') index = tabs.length - 1;
      if (index !== undefined) { event.preventDefault(); activate(index); tabs[index].focus(); }
    });
  });

  let time = 0, detour = false, playing = false, frame = 0, last = 0;
  const steps = [...root.querySelectorAll('.lab-steps li')];
  const lerp = (a, b, progress) => a + (b - a) * Math.min(1, Math.max(0, progress));
  const mixPoint = (a, b, progress) => [lerp(a[0], b[0], progress), lerp(a[1], b[1], progress)];
  function drawBoss() {
    const effective = detour ? (time < 5 ? time * .6 : time < 9 ? 3 : time - 6) : time;
    const phase = effective < 3 ? 0 : effective < 6 ? 1 : effective < 9 ? 2 : effective < 13 ? 3 : 4;
    const waiting = detour && time >= 5 && time < 9;
    let player;
    if (detour && time < 5) player = time < 3 ? mixPoint([105, 266], [310, 266], time / 3) : mixPoint([310, 266], [350, 320], (time - 3) / 2);
    else if (waiting) player = [350, 320];
    else if (detour && time < 12) player = mixPoint([350, 320], [340, 170], (time - 9) / 3);
    else if (effective < 3) player = mixPoint([105, 266], [310, 266], effective / 3);
    else if (effective < 6) player = mixPoint([310, 266], [340, 170], (effective - 3) / 3);
    else player = mixPoint([340, 170], [455, 185], (effective - 9) / 4);
    const boss = mixPoint([625, 200], [505, 200], (effective - 9) / 4);
    $('#lab-player-marker').setAttribute('transform', `translate(${player[0]} ${player[1]})`);
    $('#lab-boss-marker').setAttribute('transform', `translate(${boss[0]} ${boss[1]})`);
    $('#lab-boss-marker').setAttribute('opacity', effective < 6 ? '.15' : '1');
    steps.forEach((step, i) => { step.classList.toggle('lab-step-active', i === phase); step.classList.toggle('lab-step-done', i < phase); if (i === phase) step.setAttribute('aria-current', 'step'); else step.removeAttribute('aria-current'); });
    $('#lab-boss-status').textContent = waiting ? '접근 조건 대기 · 우회 진입만으로는 보스가 등장하지 않습니다.' : ['정문 통과 · 입장 동선을 확인합니다.', '플레이어 접근 · 감지 영역 진입을 확인합니다.', '보스 등장 · 등장 스크립트를 실행합니다.', '지정 지점 이동 · 보스와 플레이어가 조우 지점으로 이동합니다.', '플레이어 조우 · 다음 전투 단계로 넘깁니다.'][phase];
    $('#lab-time-label').textContent = `${time.toFixed(1).padStart(4, '0')}초 / 20초`;
    $('#lab-timeline').value = String(time);
  }
  function stop() { playing = false; cancelAnimationFrame(frame); $('#lab-play').textContent = '재생'; }
  function tick(timestamp) {
    if (!playing) return;
    time = Math.min(20, time + Math.min((timestamp - last) / 1000, .15)); last = timestamp; drawBoss();
    if (time >= 20) stop(); else frame = requestAnimationFrame(tick);
  }
  $('#lab-play').addEventListener('click', () => {
    if (playing) { stop(); return; }
    if (time >= 20) time = 0;
    playing = true; last = performance.now(); $('#lab-play').textContent = '일시정지'; frame = requestAnimationFrame(tick);
  });
  $('#lab-reset').addEventListener('click', () => { stop(); time = 0; drawBoss(); });
  $('#lab-timeline').addEventListener('input', event => { stop(); time = Number(event.target.value); drawBoss(); });
  function changeRoute(value) { stop(); detour = value; time = 0; $('#lab-route-normal').setAttribute('aria-pressed', String(!value)); $('#lab-route-detour').setAttribute('aria-pressed', String(value)); $('#lab-route-line').setAttribute('d', value ? 'M105 266H310L350 320L340 170L455 185' : 'M105 266H310L340 170L455 185'); drawBoss(); }
  $('#lab-route-normal').addEventListener('click', () => changeRoute(false));
  $('#lab-route-detour').addEventListener('click', () => changeRoute(true));
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  drawBoss();

  let npc = { x: 360, y: 120, angle: 90 };
  const path = [[100, 350], [280, 240], [510, 240], [700, 100]];
  function nearestPoint(point, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = Math.max(0, Math.min(1, ((point.x - a[0]) * dx + (point.y - a[1]) * dy) / (dx * dx + dy * dy)));
    return { x: a[0] + t * dx, y: a[1] + t * dy };
  }
  function drawNpc() {
    const points = path.slice(1).map((b, i) => nearestPoint(npc, path[i], b));
    points.sort((a, b) => Math.hypot(npc.x - a.x, npc.y - a.y) - Math.hypot(npc.x - b.x, npc.y - b.y));
    const closest = points[0];
    $('#lab-npc-marker').setAttribute('transform', `translate(${npc.x} ${npc.y}) rotate(${npc.angle})`);
    $('#lab-npc-caption').setAttribute('x', String(npc.x + 22)); $('#lab-npc-caption').setAttribute('y', String(npc.y - 18));
    $('#lab-npc-distance').setAttribute('d', `M${npc.x} ${npc.y}L${closest.x} ${closest.y}`);
    $('#lab-npc-coords').textContent = `${(npc.x / 40).toFixed(1)}, ${(npc.y / 40).toFixed(1)}`;
    $('#lab-npc-distance-value').textContent = `${(Math.hypot(npc.x - closest.x, npc.y - closest.y) / 40).toFixed(2)} m`;
    $('#lab-npc-shift').textContent = `${(Math.hypot(npc.x - 360, npc.y - 120) / 40).toFixed(2)} m`;
    $('#lab-angle-value').textContent = `${npc.angle}°`;
    ['x', 'y', 'angle'].forEach(key => { $(`#lab-npc-${key}`).value = String(npc[key]); });
    $('#lab-npc-default').setAttribute('aria-pressed', String(npc.x === 360 && npc.y === 120 && npc.angle === 90));
    $('#lab-npc-revised').setAttribute('aria-pressed', String(npc.x === 400 && npc.y === 190 && npc.angle === 90));
  }
  ['x', 'y', 'angle'].forEach(key => $(`#lab-npc-${key}`).addEventListener('input', event => { npc[key] = Number(event.target.value); drawNpc(); }));
  $('#lab-npc-default').addEventListener('click', () => { npc = { x: 360, y: 120, angle: 90 }; drawNpc(); });
  $('#lab-npc-revised').addEventListener('click', () => { npc = { x: 400, y: 190, angle: 90 }; drawNpc(); });
  const npcMap = $('#lab-npc-map');
  let dragging = false;
  function placeNpc(event) {
    const point = npcMap.createSVGPoint(); point.x = event.clientX; point.y = event.clientY;
    const transform = npcMap.getScreenCTM(); if (!transform) return;
    const local = point.matrixTransform(transform.inverse());
    npc.x = Math.round(Math.max(40, Math.min(760, local.x))); npc.y = Math.round(Math.max(40, Math.min(400, local.y))); drawNpc();
  }
  npcMap.addEventListener('pointerdown', event => { if (event.button !== 0) return; dragging = true; npcMap.setPointerCapture(event.pointerId); placeNpc(event); });
  npcMap.addEventListener('pointermove', event => { if (dragging) placeNpc(event); });
  npcMap.addEventListener('pointerup', () => { dragging = false; }); npcMap.addEventListener('pointercancel', () => { dragging = false; });
  drawNpc();

  let resultText = '';
  function runCheck() {
    let results;
    try { results = validateQuests(JSON.parse($('#lab-quest-json').value)); }
    catch { results = ['JSON 형식 오류 · 쉼표, 따옴표, 괄호를 확인해 주세요.']; }
    resultText = results.join('\n');
    const output = $('#lab-quest-results'); output.replaceChildren();
    results.forEach(message => { const p = document.createElement('p'); p.className = message.startsWith('정상') || message.startsWith('시작') ? 'lab-result-ok' : 'lab-result-error'; p.textContent = message; output.appendChild(p); });
    $('#lab-copy-status').textContent = ''; $('#lab-copy-fallback').hidden = true;
  }
  function useExample(data) { $('#lab-quest-json').value = JSON.stringify(data, null, 2); runCheck(); }
  $('#lab-quest-run').addEventListener('click', runCheck);
  $('#lab-quest-json').addEventListener('input', () => { $('#lab-quest-results').textContent = '데이터가 변경되었습니다. 검사를 눌러 결과를 갱신해 주세요.'; resultText = ''; $('#lab-copy-status').textContent = ''; $('#lab-copy-fallback').hidden = true; });
  $('#lab-quest-normal').addEventListener('click', () => useExample(NORMAL)); $('#lab-quest-broken').addEventListener('click', () => useExample(BROKEN));
  $('#lab-quest-copy').addEventListener('click', async () => {
    if (!resultText) { $('#lab-copy-status').textContent = '먼저 검사를 실행해 주세요.'; return; }
    try { await navigator.clipboard.writeText(resultText); $('#lab-copy-status').textContent = '검사 결과를 복사했습니다.'; }
    catch { const fallback = $('#lab-copy-fallback'); fallback.value = resultText; fallback.hidden = false; fallback.focus(); fallback.select(); $('#lab-copy-status').textContent = '자동 복사를 사용할 수 없습니다. 아래 선택된 결과를 직접 복사해 주세요.'; }
  });
  useExample(NORMAL);
}
