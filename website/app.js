import { initLabs } from './lab.js';

const projects = [
  {id:'dokkaebi',name:'도깨비의세계',company:'슈퍼캣',period:'2025.12 — 2026.09',role:'레벨 파트장 · 퀘스트·시나리오 총괄',image:'dokkaebi.png',tags:['level','quest'],summary:'신규 맵 17개 설계와 퀘스트·시나리오 총괄, 오프닝·튜토리얼 제작을 맡았습니다.',items:['레벨 디자이너 1인으로 필드 7개, 콘텐츠 맵·길드 던전 6개, 업데이트 스펙 필드 4개를 설계했습니다.','세계관·시나리오와 지역 제작의 연결을 조율하고, NPC·몬스터·오브젝트 배치와 관련 데이터를 작업했습니다.','오프닝과 튜토리얼을 직접 제작하고, 보스 등장과 접근을 단계별 조건으로 구성했습니다.','AI의 대사 초안과 반복 배치 결과를 검토하고 IP 문체, 전후 문맥, NPC 위치·시선을 수정했습니다.'],gallery:[['dokkaebi-map.png','기존 포트폴리오 수록 지역 화면'],['dokkaebi-field.png','기존 포트폴리오 수록 필드 화면']],note:'맵 17개에는 업데이트 스펙 필드 4개가 포함됩니다. 전부 출시되었다는 의미는 아닙니다.'},
  {id:'archeage',name:'아키에이지 워',company:'엑스엘게임즈',period:'2021.08 — 2025.11',role:'레벨·콘텐츠 기획',image:'archeage.png',tags:['level','quest','content'],summary:'3개 랜드스케이프의 필드와 지역 퀘스트, 보스 전투·공성전 시스템을 기획했습니다.',items:['필드 콘셉트와 레벨을 설계하고, 몬스터·NPC·오브젝트 배치 및 동선을 구성했습니다.','에아나드의 환영의 시스템 기획, 레벨 설계와 콘텐츠 제작을 전담했습니다. 아드라스의 시종 처치를 보스 구역 진입 조건으로 연결했습니다.','보스 비헤이비어 트리와 스킬을 설계하고 전투 흐름을 조정했습니다.','공성전의 선포, 진행, 보상과 HUD 등 플레이 흐름을 기획했습니다.','지역별 퀘스트·NPC 대사와 인트로·튜토리얼을 작업했습니다.','콘텐츠 온·오프 제어와 레드닷 UX 시스템을 기획했습니다.'],gallery:[['archeage-map.png','에디터 작업 화면 · 기존 포트폴리오 수록']],video:['M_av6t5F1vg',0,'아키에이지 워 공개 영상'],note:'보스 AI는 게임의 행동 로직을 의미합니다. 생성형 AI 활용 경험과 별개의 업무입니다.'},
  {id:'stoneage',name:'스톤에이지 월드',company:'넷마블엔투',period:'2019.07 — 2021.05',role:'콘텐츠·퀘스트 기획',image:'stoneage.png',tags:['level','quest','content'],summary:'도적의 아지트, 보스 레이드와 UI·UX 리뉴얼, 라이브 콘텐츠를 담당했습니다.',items:['반복 파밍 던전인 도적의 아지트의 콘셉트, 레벨, 퀘스트 동선, NPC·몬스터 배치와 UI를 기획했습니다.','전체 UI·UX 리뉴얼과 신규·복귀 이용자 시스템을 기획했습니다.','고대 맹수왕 보스 레이드, 이벤트와 업적·보상 테이블을 작업했습니다.','퀘스트·시나리오·NPC 대사와 관련 데이터를 작성했습니다.'],gallery:[['stoneage-dungeon.png','도적의 아지트 레벨 자료'],['ui-before.png','UI 리뉴얼 이전 화면'],['ui-after.png','UI 리뉴얼 이후 화면']],note:'이미지는 기존 포트폴리오에서 가져왔습니다. 게임 전체가 아닌 위의 담당 업무를 소개합니다.'},
  {id:'eos',name:'에오스 레드',company:'블루포션게임즈',period:'2018.04 — 2019.06',role:'콘텐츠 파트장',image:'eos.png',tags:['level','quest','content'],summary:'초기 세계관·퀘스트와 지역 제작, 튜토리얼·프롤로그를 담당했습니다.',items:['초기 콘셉트와 세계관을 바탕으로 퀘스트·지역 제작을 진행하고 배경 부서와 협업했습니다.','스토리·NPC 대사·데이터를 작성하고 동선과 배치를 구성했습니다.','튜토리얼·프롤로그를 작업하고 영상 콘티·녹음 관련 업무를 진행했습니다.'],gallery:[['eos-story.png','퀘스트·지역 제작 자료 · 기존 포트폴리오 수록']],note:'초기 개발 단계에서 담당한 업무입니다. 상세 자료는 기존 포트폴리오에 수록했습니다.'},
  {id:'kuf',name:'킹덤언더파이어2',company:'블루사이드',period:'2014.10 — 2017.07',role:'레벨·콘텐츠 기획',image:'kuf.png',tags:['level','quest','content'],summary:'필드·도시와 레이드, Lua 미션 이벤트, 컷신을 제작했습니다.',items:['카펠렌 도시와 필드의 레이아웃·기획 문서·3D 지형을 작업했습니다.','Lua 스크립트로 미션 이벤트를 구성하고 레이드·파티 HUD와 이벤트 스케줄러를 기획했습니다.','자체 도구로 카메라, 스크립트, 대사를 연결해 컷신을 제작했습니다.'],gallery:[['kuf-process.png','도시 설계 과정'],['kuf-level.png','레벨 에디터 화면'],['kuf-script.png','Lua 스크립트 작업 자료'],['kuf-progression.png','콘텐츠 배치 도식과 성장·경험치 산정 자료']],note:'스크립트와 지형 이미지는 기존 공개용 포트폴리오 수록 자료입니다.'},
  {id:'three',name:'삼국지를 품다',company:'엔도어즈',period:'2012.06 — 2014.09',role:'콘텐츠·퀘스트 기획',image:'three-kingdoms.png',tags:['quest','content'],summary:'퀘스트·대사와 Unity NPC 배치, PVE 콘텐츠·라이브 이벤트를 담당했습니다.',items:['퀘스트와 NPC 대사를 작성하고 Unity에서 NPC 배치와 데이터를 작업했습니다.','영웅 스킬과 탑 형태의 PVE 콘텐츠를 기획했습니다.','라이브 이벤트, UI·UX 개선, 패치와 일본 퍼블리셔 대응 업무를 진행했습니다.'],gallery:[['three-scene.png','대사·데이터 작업 자료'],['three-dialogue.png','NPC 설정 및 게임 화면']],note:'각 프로젝트의 세부 담당 범위는 경력기술서 PDF에서도 확인할 수 있습니다.'}
];

// 공개 자료는 콘텐츠를 보여 주는 참고 기록이며 영상의 저작자는 각 게시자입니다.
const publicMedia = [
 {project:'stoneage',kind:'이용자 플레이 영상',title:'도적의 아지트 · 전투와 보상',image:'stoneage-dungeon.png',video:'2uDkPn5lYvg',start:0,source:'깨비야 · 2020.07.23',url:'https://www.youtube.com/watch?v=2uDkPn5lYvg',role:'담당: 콘텐츠 콘셉트·맵·퀘스트 동선·NPC/몬스터 배치·UI',description:'깨비야의 던전 공략·보상 영상입니다. 횃불과 층 이동의 근거는 도적의 아지트 사례에 별도로 연결했습니다.',related:'https://ch.netmarble.com/Newsroom/PressRelease/Detail?bbs_code=1014&post_seq=1537',relatedLabel:'넷마블 공식 소개'},
 {project:'archeage',kind:'이용자 공성전 중계',title:'렐름 공성전 · 실제 플레이',image:'archeage-map.png',video:'mijd2-owmzA',start:5174,source:'윤이TV · 2024.06.09',url:'https://www.youtube.com/watch?v=mijd2-owmzA&t=5174s',role:'담당: 렐름 공성전 선포·진행·보상·HUD 기획',description:'첫 렐름 공성전 공개 중계입니다. 링크는 1:26:14 탐색 지점으로 연결됩니다.',related:'https://www.kakaogamescorp.com/news/press/detail/1757',relatedLabel:'카카오게임즈 공식 소개'}
];
function mediaMarkup(items,compact=false){
 return `<div class="public-media-grid${compact?' compact':''}">${items.map(m=>`<article class="public-media-card"><button class="public-media-image" data-video="${m.video}" data-start="${m.start}" data-title="${m.title} · ${m.source}" aria-label="${m.title} 영상 보기"><img src="assets/${m.image}" alt="${m.title} 관련 기존 포트폴리오 작업 자료" loading="lazy"><span class="media-play"><i class="play-icon" aria-hidden="true"></i>플레이 영상 보기</span></button><div class="public-media-copy"><p class="media-kind">${m.kind}</p><h3>${m.title}</h3><p>${m.description}</p><p class="media-role">${m.role}</p><p class="media-source">출처: ${m.source}</p><div class="media-links"><a class="text-link" href="${m.url}" target="_blank" rel="noopener">YouTube에서 보기</a><a class="text-link" href="${m.related}" target="_blank" rel="noopener">${m.relatedLabel}</a></div></div></article>`).join('')}</div>`;
}
const dungeonCases = `
  <article class="case-feature" id="bandit-hideout">
    <div class="case-image">
      <a href="assets/stoneage-dungeon.png" target="_blank" rel="noopener" aria-label="도적의 아지트 1층 맵 확대">
        <img src="assets/stoneage-dungeon.png" alt="도적의 아지트 1층 맵. 카탄 마을 외곽 출구와 1층 경비가 왼쪽 아래, 2층 입구가 오른쪽 위에 표시되어 있습니다." loading="lazy" style="display:block;width:100%;height:auto">
      </a>
      <span class="image-caption">스톤에이지 월드 · 도적의 아지트 1층 맵</span>
    </div>
    <div class="case-story">
      <p class="case-kicker">던전 진행 설계</p>
      <h3>도적의 아지트</h3>
      <p>반복 파밍 던전의 콘셉트부터 맵, 퀘스트 동선, NPC·몬스터 배치와 UI까지 기획했습니다.</p>
      <dl class="decision-list">
        <div><dt>1층 구성</dt><dd>카탄 마을 외곽 출구, 아지트 1층 경비, 2층 입구를 맵에서 볼 수 있습니다.</dd></div>
        <div><dt>층 이동 조건</dt><dd>각 층에서 횃불을 얻어 다음 층으로 진행합니다.</dd></div>
        <div><dt>플레이 화면</dt><dd>공략 본문의 ‘횃불 모양’ 아래 두 번째 이미지에서 빨간 원으로 표시된 횃불을 볼 수 있습니다. 촬영 층과 이동 전후는 미확인입니다.</dd></div>
      </dl>
      <div class="media-links">
        <a class="text-link" href="https://ch.netmarble.com/Newsroom/PressRelease/Detail?bbs_code=1014&amp;post_seq=1537" target="_blank" rel="noopener">넷마블 출시 자료</a>
        <a class="text-link" href="https://gall.dcinside.com/mgallery/board/view/?id=stoneageworld&amp;no=59675#:~:text=횃불%20모양" target="_blank" rel="noopener">공략 원문에서 횃불 보기</a>
      </div>
    </div>
  </article>
  <article class="case-ai" id="ayanad-mirage">
    <div class="case-ai-copy">
      <p class="case-kicker">아키에이지 워 · 매칭 던전</p>
      <h3>에아나드의 환영</h3>
      <p>담당 던전의 시스템 기획, 레벨 설계와 콘텐츠 제작을 전담했습니다. 중간 전투의 결과가 맵을 바꾸고 최종 보스 구역으로 이어지도록 설계했습니다.</p>
      <p>다리 생성 전후의 플레이 화면은 미확인입니다.</p>
      <div class="media-links">
        <a class="text-link" href="https://www.kakaogamescorp.com/news/press/detail/1942?page=7" target="_blank" rel="noopener">카카오게임즈 출시 자료</a>
        <a class="text-link" href="https://m-aw.kakaogames.com/en/news/updates/view/?id=5172" target="_blank" rel="noopener">해외 패치 노트 · 통로 표시 수정</a>
      </div>
    </div>
    <div class="workflow" role="group" aria-label="공식 출시 규칙을 바탕으로 재구성한 설계 도해">
      <p class="caption">설계 도해 · 공식 출시 규칙을 바탕으로 재구성</p>
      <div class="workflow-row"><span class="workflow-tag">조건</span><h4>아드라스의 시종 처치</h4><p>중간 전투를 완료합니다.</p></div>
      <div class="workflow-row"><span class="workflow-tag">공간 변화</span><h4>다리 생성</h4><p>건너갈 수 있는 통로가 열립니다.</p></div>
      <div class="workflow-row"><span class="workflow-tag">목적지</span><h4>오만의 아드라스</h4><p>열린 다리를 건너 보스 구역에 진입합니다.</p></div>
    </div>
  </article>`;
const publicMediaSection = document.querySelector('#public-media');
publicMediaSection.insertAdjacentHTML('beforebegin', dungeonCases);
document.querySelector('#case-title').innerHTML = '어떻게 만들었는지<br>제작 사례로 설명합니다.';
document.querySelector('#public-media-grid').innerHTML = mediaMarkup(publicMedia);

const labels={level:'레벨 디자인',quest:'퀘스트·시나리오',content:'콘텐츠·시스템'};
const grid=document.querySelector('#project-grid');
function renderProjects(filter='all'){
 const visible=projects.filter(p=>filter==='all'||p.tags.includes(filter));
 grid.innerHTML=visible.map(p=>`<button class="project-card" data-project="${p.id}" aria-label="${p.name} 담당 업무 상세 보기"><div class="project-image"><img src="assets/${p.image}" alt="${p.name} 프로젝트 대표 이미지" loading="lazy"><span class="project-open">담당 업무 보기</span></div><div class="project-meta"><span>${p.company}</span><span>${p.period}</span></div><h3>${p.name}</h3><p>${p.summary}</p><div class="project-tags">${p.tags.map(t=>`<span>${labels[t]}</span>`).join('')}</div></button>`).join('');
 document.querySelector('#filter-status').textContent=`${visible.length}개의 프로젝트를 표시했습니다.`;
}
renderProjects();
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 renderProjects(button.dataset.filter);
}));
document.querySelector('#career-list').innerHTML=projects.map(p=>`<article class="career-item"><span class="career-period">${p.period}</span><div><h3>${p.name}</h3><small>${p.company} · ${p.role}</small></div><p>${p.summary}</p><button data-project="${p.id}" aria-label="${p.name} 상세 보기">상세</button></article>`).join('');

const projectDialog=document.querySelector('#project-dialog');
function openProject(id){
 const p=projects.find(p=>p.id===id);if(!p)return;
 document.querySelector('#project-dialog-content').innerHTML=`<img class="detail-hero" src="assets/${p.image}" alt="${p.name} 대표 이미지"><p class="eyebrow">PROJECT / ${p.company}</p><h2 id="project-dialog-title" class="detail-title">${p.name}</h2><p class="detail-meta">${p.period} · ${p.role}</p><p class="detail-summary">${p.summary}</p><div class="detail-layout"><h3>직접 담당한 업무</h3><ul>${p.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>${p.video?`<button class="button quiet" data-video="${p.video[0]}" data-start="${p.video[1]}" data-title="${p.video[2]}">공개 영상 보기</button>`:''}${mediaMarkup(publicMedia.filter(m=>m.project===p.id),true)}<div class="detail-gallery">${p.gallery.map(([image,caption])=>`<figure><img src="assets/${image}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('')}</div><p class="detail-footnote">${p.note}</p>`;
 projectDialog.showModal();projectDialog.scrollTop=0;
}
document.addEventListener('click',e=>{
 const project=e.target.closest('[data-project]');if(project){e.preventDefault();openProject(project.dataset.project);}
 const video=e.target.closest('[data-video]');if(video)openVideo(video.dataset.video,video.dataset.start,video.dataset.title);
});
document.querySelectorAll('dialog').forEach(dialog=>{
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
});
const videoDialog=document.querySelector('#video-dialog');
function openVideo(id,start=0,title='공개 플레이 영상'){
 if(!/^[\w-]{11}$/.test(id))return;
 const seconds=Math.max(0,Number(start)||0);
 document.querySelector('#video-title').textContent=title;
 const externalOnly=id==='GLjkjyrjMDE'||location.protocol==='file:';
 const frame=document.createElement(externalOnly?'a':'iframe');
 if(externalOnly){
  const boss=id==='GLjkjyrjMDE';
  const poster=id==='2uDkPn5lYvg'?'stoneage-dungeon.png':boss?'tutorial.png':'archeage.png';
  frame.className='video-poster';frame.href=`https://www.youtube.com/watch?v=${id}&t=${seconds}s`;frame.target='_blank';frame.rel='noopener';frame.innerHTML=`<img src="assets/${poster}" alt="공개 영상 관련 포트폴리오 화면"><span><b>${boss?'17분 30초부터 YouTube에서 보기':'YouTube에서 영상 보기'}</b><small>공개 플레이 영상을 새 창에서 엽니다.</small></span>`;
 }else{frame.title=title;frame.src=`https://www.youtube-nocookie.com/embed/${id}?start=${seconds}&rel=0`;frame.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';}
 videoDialog.querySelector('.video-frame').replaceChildren(frame);
 document.querySelector('#video-original').href=`https://www.youtube.com/watch?v=${id}&t=${seconds}s`;
 videoDialog.showModal();
}
videoDialog.addEventListener('close',()=>videoDialog.querySelector('.video-frame').replaceChildren());
const range=document.querySelector('#compare-range');range.addEventListener('input',()=>{document.querySelector('.compare').style.setProperty('--split',`${range.value}%`);document.querySelector('#compare-value').textContent=`${range.value}%`;});
const menu=document.querySelector('.menu-toggle'),mobile=document.querySelector('#mobile-nav');
function closeMenu(){mobile.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 열기');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';mobile.hidden=!open;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');});
mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.matchMedia('(min-width:801px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
document.querySelector('#copy-email').addEventListener('click',async()=>{
 const status=document.querySelector('#copy-feedback');try{await navigator.clipboard.writeText('leeoppaoppa@naver.com');status.textContent='이메일 주소를 복사했습니다.';}catch{status.textContent='위의 이메일 주소를 길게 누르거나 선택해서 복사해 주세요.';}
});
const progress=document.querySelector('.reading-progress');let scheduled=false;
window.addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${total>0?Math.min(100,scrollY/total*100):0}%`;scheduled=false;});},{passive:true});
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){document.querySelectorAll('.site-header nav a').forEach(a=>{if(a.hash===`#${entry.target.id}`)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}});},{rootMargin:'-20% 0px -55% 0px'});
['work','cases','lab','about'].forEach(id=>observer.observe(document.getElementById(id)));
initLabs();
document.querySelectorAll('[data-open-lab]').forEach(a=>a.addEventListener('click',()=>{const tabs=document.querySelectorAll('#lab-root [role=tab]');tabs[Number(a.dataset.openLab)]?.click();}));
