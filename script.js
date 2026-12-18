'use strict';
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
  }), { threshold: .06 });
  $$('.reveal').forEach(el => { el.style.setProperty('--delay', `${el.dataset.delay || 0}ms`); revealObserver.observe(el); });
  document.documentElement.classList.add('js');
  // Headline masks clip their translated children, so reveal the opening on load.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $$('.hero .reveal').forEach(el => { el.classList.add('is-visible'); revealObserver.unobserve(el); });
  }));

  // Accessible tab groups: click, Arrow keys, Home and End all select the same panel.
  function wireTabs(selector, attribute, select) {
    const tabs = $$(selector);
    function activate(index, focus = false) {
      tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
      const panel = document.getElementById(tabs[index].getAttribute('aria-controls'));
      panel.setAttribute('aria-labelledby', tabs[index].id);
      select(index);
      if (focus) tabs[index].focus();
    }
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(Number(tab.dataset[attribute])));
      tab.addEventListener('keydown', event => {
        let next = i;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault(); activate(next, true);
      });
    });
  }
  const setup = [
    { kicker:'SET UP BEFORE THE DEMO', title:'Open a test project.', body:'Install FilmCraft, open a test project and play your sample clips. Use copies of your footage. Get this working before the workshop starts.', link:'https://www.getartcraft.com/apps/filmcraft', label:'Official downloads' },
    { kicker:'ONE-TIME SETUP', title:'Let the assistant use FilmCraft.', body:'Connect your AI assistant using the official setup guide. In FilmCraft, turn on “Let AI agents use this window” in Settings › AI Integrations. Now the assistant can send editing commands to the open editor.', link:'https://github.com/storytold/filmcraft/blob/main/docs/agents.md', label:'Official connection guide' },
    { kicker:'CHECK BEFORE MAKING CHANGES', title:'Are we in the right project?', body:'Ask the assistant to name the open project and list the editing actions it can use. Tell it not to change anything yet. Check its answer against the project on screen.', link:'#walkthrough', label:'Try the example prompts' }
  ];
  wireTabs('[data-setup]', 'setup', index => {
    const data = setup[index];
    const panel = $('#setup-panel');
    panel.replaceChildren();
    const kicker = document.createElement('span'); kicker.className='tool-kicker'; kicker.textContent=data.kicker;
    const title=document.createElement('h3');title.textContent=data.title;
    const body=document.createElement('p');body.textContent=data.body;
    const link=document.createElement('a');link.className='text-link';link.href=data.link;link.textContent=data.label+' +';
    if(data.link.startsWith('https:')){link.target='_blank';link.rel='noopener noreferrer';}
    panel.append(kicker,title,body,link);
  });

  const prompts = [
    'Check the open FilmCraft project. Tell me its name and which editing actions you can use. Do not change anything yet.',
    'Create a 1920×1080, 30 fps sequence named Film A. Import A_01.mp4, A_02.mp4 and A_03.mp4 from the demo folder. Use the first five seconds of each, in that order, with straight cuts. Total: 15 seconds. Save the project.',
    'Add the title “TAKE A BREATH” centered over the final three seconds of Film A. Use white text. Keep the clip order and duration unchanged. Save the project.',
    'Change the title in Film A to “STEP OUTSIDE.” Keep the timing and all other edits unchanged. Save the project.',
    'Create Film B as a new sequence with the same settings as Film A. Use the first five seconds of B_01.mp4, B_02.mp4 and B_03.mp4, in that order, with straight cuts. Copy the title style and timing. Use “FIND YOUR QUIET.” Keep Film A unchanged. Save.'
  ];
  const promptLabels = ['01 / CHECK THE PROJECT', '02 / BUILD THE ROUGH CUT', '03 / ADD THE TITLE', '04 / CLIENT REVISION', '05 / NEW FOOTAGE, SAME FORMAT'];
  const checks = [
    'Is the assistant looking at the right project?',
    'Play all three clips. Check their order, cut points and total duration.',
    'Check the title spelling, position, readability and three-second duration.',
    'Compare before and after. Only the requested title should change.',
    'Check Film B and confirm that Film A remains unchanged.'
  ];
  wireTabs('[data-demo]', 'demo', index => {
    $('#demo-prompt').textContent=prompts[index];
    $('#prompt-label').textContent=promptLabels[index];
    $('#review-cue').textContent='CHECK / '+checks[index];
    $('#sequence-name').textContent=index===0?'PROJECT CHECK':index===4?'FILM B / FILM A PRESERVED':'FILM A';
    $('#timeline-empty').hidden=index>0;
    $$('.clip').forEach((clip,i)=>{clip.hidden=index===0;clip.firstChild.textContent=`${index===4?'B':'A'}_0${i+1}.mp4`;});
    $('#title-clip').hidden=index<2;
    $('#title-clip').textContent=index===4?'FIND YOUR QUIET':index===3?'STEP OUTSIDE':'TAKE A BREATH';
    $('.timeline').classList.toggle('has-clips',index>0);
    $('#copy-status').textContent='';
  });
  $('#copy-prompt').addEventListener('click',async()=>{
    try {await navigator.clipboard.writeText($('#demo-prompt').textContent);$('#copy-status').textContent='Prompt copied. Try it in your rehearsed FilmCraft setup.';}
    catch {const range=document.createRange();range.selectNodeContents($('#demo-prompt'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);$('#copy-status').textContent='Prompt selected. Press Ctrl+C (or Command+C) to copy.';}
  });
  $$('.step h3 button').forEach(button=>button.addEventListener('click',()=>{
    const expanded=button.getAttribute('aria-expanded')==='true';
    // Keep one detail open so the desktop chapter remains a single screen.
    $$('.step h3 button').forEach(other=>{
      if(other===button)return;
      other.setAttribute('aria-expanded','false');
      document.getElementById(other.getAttribute('aria-controls')).hidden=true;
      $('.step-toggle',other).textContent='+';
    });
    button.setAttribute('aria-expanded',String(!expanded));
    document.getElementById(button.getAttribute('aria-controls')).hidden=expanded;
    $('.step-toggle',button).textContent=expanded?'+':'−';
  }));
  $$('.review-list input').forEach(input=>input.addEventListener('change',()=>{
    const count=$$('.review-list input:checked').length;
    $('#review-count').textContent=`${count} of 4 review areas checked${count===4?' — ready for your final review.':''}`;
  }));

  const dialog=$('#idea-dialog');
  $('#idea-open').addEventListener('click',()=>dialog.showModal());
  $('.dialog-close',dialog).addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  $('#idea-form').addEventListener('submit',event=>{
    event.preventDefault();
    const task=$('#idea-name').value.trim(), notes=$('#idea-notes').value.trim();
    if(!task||!notes){$('#download-status').textContent='Add a task and how you will judge the result.';return;}
    const text=`WORKSHOP / FILMCRAFT TEST PLAN\n\nTASK\n${task}\n\nSTARTING POINT\n${$('#idea-type').value}\n\nWHAT A GOOD RESULT LOOKS LIKE\n${notes}\n\nTEST PLAN\n- Use copied clips and a connection you have tested.\n- Check the project name before editing.\n- Run one small task and check every change.\n- Repeat with a second set of clips. Keep the first edit unchanged.\n- Compare total time with your usual workflow: setup, AI edits, fixes and review.\n- Record actual AI charges in pesos from your bill.\n- Decide whether the result is useful enough to try again.\n\nOfficial setup: https://github.com/storytold/filmcraft/blob/main/docs/agents.md\n`;
    const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='workshop-editing-test-plan.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);
    $('#download-status').textContent='Your test plan is ready. Check your downloads.';
  });

  // Desktop chapters occupy one viewport; mobile retains natural scrolling.
  const chapters=$$('.chapter');let presenting=false,currentChapter=0,notesOpen=false,lockedUntil=0;
  function updateChapter(){
    $('#chapter-label').textContent=chapters[currentChapter].dataset.chapter;
    $('#speaker-note-text').textContent=chapters[currentChapter].dataset.note;
    $('#previous-chapter').disabled=currentChapter===0;$('#next-chapter').disabled=currentChapter===chapters.length-1;
  }
  function goTo(index){currentChapter=Math.max(0,Math.min(chapters.length-1,index));lockedUntil=performance.now()+900;updateChapter();chapters[currentChapter].scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}
  function setPresentation(value){
    presenting=value;document.documentElement.classList.toggle('is-presenting',value);
    $('.presentation-controls').hidden=!value;$('#present').setAttribute('aria-pressed',String(value));
    $('#speaker-notes').hidden=!value||!notesOpen;
    if(value){updateChapter();$('#next-chapter').focus({preventScroll:true});}
    else $('#present').focus({preventScroll:true});
  }
  function toggleNotes(){notesOpen=!notesOpen;$('#speaker-notes').hidden=!notesOpen;$('#toggle-notes').setAttribute('aria-expanded',String(notesOpen));}
  $('#present').addEventListener('click',()=>setPresentation(!presenting));
  $('#exit-presentation').addEventListener('click',()=>setPresentation(false));
  $('#previous-chapter').addEventListener('click',()=>goTo(currentChapter-1));
  $('#next-chapter').addEventListener('click',()=>goTo(currentChapter+1));
  $('#toggle-notes').addEventListener('click',toggleNotes);
  document.addEventListener('keydown',event=>{
    if(dialog.open||event.ctrlKey||event.metaKey||event.altKey||event.target.closest('input,textarea,select,[role="tablist"],video'))return;
    if(event.key.toLowerCase()==='p'){event.preventDefault();setPresentation(!presenting);return;}
    if(!presenting)return;
    if(event.key==='Escape'){event.preventDefault();setPresentation(false);}
    else if(event.key==='ArrowRight'){event.preventDefault();goTo(currentChapter+1);}
    else if(event.key==='ArrowLeft'){event.preventDefault();goTo(currentChapter-1);}
    else if(event.key.toLowerCase()==='n'){event.preventDefault();toggleNotes();}
  });
  let scrollQueued=false;
  function onScroll(){
    scrollQueued=false;const max=document.documentElement.scrollHeight-innerHeight;
    $('.scroll-progress').style.transform=`scaleX(${max>0?scrollY/max:0})`;
    if(performance.now()>lockedUntil){
      let index=0;chapters.forEach((chapter,i)=>{if(chapter.getBoundingClientRect().top<innerHeight*.4)index=i;});
      if(currentChapter!==index){currentChapter=index;updateChapter();}
    }
  }
  addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(onScroll);}},{passive:true});
  addEventListener('resize',onScroll);onScroll();updateChapter();
  const video=$('video');if(video)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)video.pause();},{threshold:.05}).observe(video);

  // Locally rendered metallic ribbon. No external libraries, tracking or network assets.
  const canvas=$('#sculpture'),ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return;
  let width=0,height=0,angle=.4,visible=true,paused=reduced.matches,raf=0,last=0,pointerX=0,pointerY=0,rx=0,ry=0;
  const TAU=Math.PI*2,segments=160,sides=24,mesh=[],faces=[];
  const add=(a,b)=>a.map((v,i)=>v+b[i]);
  const mul=(a,b)=>a.map(v=>v*b);
  const sub=(a,b)=>a.map((v,i)=>v-b[i]);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const norm=a=>mul(a,1/(Math.hypot(...a)||1));
  const center=t=>[(1.65+.48*Math.cos(3*t))*Math.cos(2*t),(1.65+.48*Math.cos(3*t))*Math.sin(2*t),.72*Math.sin(3*t)];
  for(let i=0;i<segments;i++){
    const t=i/segments*TAU,c=center(t),tangent=norm(sub(center(t+.001),center(t-.001))),normal=norm(cross(tangent,[0,0,1])),binormal=norm(cross(tangent,normal));
    for(let j=0;j<sides;j++){const v=j/sides*TAU;mesh.push(add(c,add(mul(normal,.23*Math.cos(v)),mul(binormal,.37*Math.sin(v)))));}
  }
  for(let i=0;i<segments;i++)for(let j=0;j<sides;j++)faces.push([i*sides+j,((i+1)%segments)*sides+j,((i+1)%segments)*sides+(j+1)%sides,i*sides+(j+1)%sides]);
  function transform(p){
    const ax=.7+ry,ay=angle+rx,az=-.45;
    let [x,y,z]=p;[y,z]=[y*Math.cos(ax)-z*Math.sin(ax),y*Math.sin(ax)+z*Math.cos(ax)];
    [x,z]=[x*Math.cos(ay)+z*Math.sin(ay),-x*Math.sin(ay)+z*Math.cos(ay)];
    return [x*Math.cos(az)-y*Math.sin(az),x*Math.sin(az)+y*Math.cos(az),z];
  }
  function draw(){
    ctx.clearRect(0,0,width,height);
    const scale=Math.min(width,height)*.19,cx=width*.52,cy=height*.46;
    const glow=ctx.createRadialGradient(cx,cy,0,cx,cy,scale*3);glow.addColorStop(0,'rgba(155,164,157,.075)');glow.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
    const vertices=mesh.map(transform);
    const projected=vertices.map(([x,y,z])=>[cx+x*scale*7/(7-z),cy+y*scale*7/(7-z)]);
    const sorted=faces.map(ids=>({ids,z:ids.reduce((sum,id)=>sum+vertices[id][2],0)/4})).sort((a,b)=>a.z-b.z);
    for(const face of sorted){
      const [a,b,c]=face.ids.map(id=>vertices[id]);const n=norm(cross(sub(b,a),sub(c,a)));
      const diffuse=Math.abs(n[0]*-.35+n[1]*-.7+n[2]*.6);
      const strip=Math.pow(Math.abs(n[0]*.2+n[1]*-.6+n[2]*.78),20);
      const shade=Math.min(250,16+95*diffuse+185*strip);
      const p=face.ids.map(id=>projected[id]);ctx.beginPath();ctx.moveTo(...p[0]);for(let i=1;i<4;i++)ctx.lineTo(...p[i]);ctx.closePath();
      ctx.fillStyle=`rgb(${shade*.97} ${shade*.99} ${shade})`;ctx.fill();ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.55;ctx.stroke();
    }
    // Fine frame markers echo a film monitor, outside the sculpture silhouette.
    ctx.strokeStyle='#ffffff22';ctx.lineWidth=1;
    for(const [x,y] of [[width*.15,height*.12],[width*.85,height*.12],[width*.15,height*.82],[width*.85,height*.82]]){ctx.beginPath();ctx.moveTo(x-4,y);ctx.lineTo(x+4,y);ctx.moveTo(x,y-4);ctx.lineTo(x,y+4);ctx.stroke();}
  }
  function frame(now){raf=0;if(!visible||document.hidden||paused)return;if(now-last>40){angle+=Math.min(now-last,80)*.00011;rx+=(pointerX-rx)*.055;ry+=(pointerY-ry)*.055;last=now;draw();}raf=requestAnimationFrame(frame);}
  function start(){if(!raf&&visible&&!document.hidden&&!paused){last=performance.now();raf=requestAnimationFrame(frame);}}
  function size(){const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.7);width=r.width;height=r.height;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw();start();}
  new ResizeObserver(size).observe(canvas);
  canvas.addEventListener('pointermove',e=>{if(reduced.matches||paused)return;const r=canvas.getBoundingClientRect();pointerX=((e.clientX-r.left)/r.width-.5)*.7;pointerY=((e.clientY-r.top)/r.height-.5)*.4;});
  canvas.addEventListener('pointerleave',()=>{pointerX=pointerY=0;});
  function motionLabel(){$('#motion-toggle').setAttribute('aria-pressed',String(paused));$('#motion-toggle').textContent=paused?'Resume motion +':'Pause motion Ⅱ';}
  $('#motion-toggle').addEventListener('click',()=>{paused=!paused;motionLabel();start();});
  reduced.addEventListener('change',()=>{paused=reduced.matches;motionLabel();draw();start();});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible&&raf){cancelAnimationFrame(raf);raf=0;}start();}).observe(canvas);
  document.addEventListener('visibilitychange',start);motionLabel();
})();
