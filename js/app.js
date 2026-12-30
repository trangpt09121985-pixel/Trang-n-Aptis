/* Lộ trình, các dạng bài và ôn tập giãn cách */
(function(){
'use strict';
var N=window.NOI,esc=N.esc,LS=N.LS,app=document.getElementById('app');
var ALL=APTIS.lessons,ID={};ALL.forEach(function(l){ID[l.id]=l});
var STAGE=['','Chặng 1: Khởi động','Chặng 2: Nền tảng','Chặng 3: Hiểu ý và so sánh','Chặng 4: Kể chuyện và viết email','Chặng 5: Tổng ôn'];
var SDESC=['','Nghe từ khoá, điền từ, trả lời ngắn, nói về bản thân. Mức A1–A2.','Sắp xếp câu, tả một bức tranh, viết 20–30 từ. Mức A2.','Ghép ý với người nói, so sánh hai tranh, viết 30–40 từ. Mức B1.','Chủ đề dài, nói 2 phút, viết email 120–150 từ. Mức B1–B2.','Tự viết theo đề từng câu lạc bộ, rồi thi thử.'];
var SK={L:'Nghe',R:'Đọc',W:'Viết',S:'Nói',V:'Từ vựng'};
var BATCH={1:'Đợt 1 (trang chính + Nghe)',2:'Đợt 2 (Đọc + Viết)',3:'Đợt 3 (Nói Part 1, 2)',4:'Đợt 4 (Nói Part 3)',5:'Đợt 5 (Nói Part 4)'};
// Trộn đều các kỹ năng trong mỗi chặng
var PATH=[];for(var s=1;s<=5;s++){var g={};ALL.filter(function(l){return l.stage===s&&!l.bank}).forEach(function(l){(g[l.skill]=g[l.skill]||[]).push(l)});
  var m=[];['L','R','W','S','V'].forEach(function(k,ki){(g[k]||[]).forEach(function(l,i){m.push([(i+.5)/g[k].length+ki*.0001,l])})});m.sort(function(a,b){return a[0]-b[0]});m.forEach(function(x){PATH.push(x[1])})}
var done=LS.get('aptis.done',{}),srs=LS.get('aptis.srs',{}),days=LS.get('aptis.days',{});
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function dayN(){var d=new Date();return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)}
var GAP=[1,1,2,4,8,16,32];
function mark(key,ok){var c=srs[key]||{b:0};c.b=ok?Math.min(6,c.b+1):0;c.d=dayN()+GAP[c.b];srs[key]=c;LS.set('aptis.srs',srs)}
function finish(l,score){done[l.id]={t:Date.now(),s:score==null?(done[l.id]||{}).s:score};LS.set('aptis.done',done);days[today()]=days[today()]||[];if(days[today()].indexOf(l.id)<0)days[today()].push(l.id);LS.set('aptis.days',days)}
function nextL(after){var i=after?PATH.indexOf(after):-1;for(var k=1;k<=PATH.length;k++){var l=PATH[(i+k)%PATH.length];if(l&&!done[l.id])return l}return null}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function $(q,e){return(e||app).querySelector(q)}function $$(q,e){return[].slice.call((e||app).querySelectorAll(q))}
function set(h,w){app.className=w?'wide':'';app.innerHTML=h;window.scrollTo(0,0)}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-say]');if(b)N.say(b.getAttribute('data-say'),{rate:+b.getAttribute('data-rate')||undefined})});

/* ---------- Câu hỏi trắc nghiệm dùng chung ---------- */
var MWB={M:'Nam (Man)',W:'Nữ (Woman)',B:'Cả hai (Both)'};
function plainVi(s){return s.replace(/\(.*?\)/g,'').replace(/[?.\s]+$/,'').replace(/hẹn |2 người /g,'').replace('hẹn nhau','gặp nhau').trim().toLowerCase()}
function pool(l){return l.type==='gap'?[].concat.apply([],l.texts.map(function(t){return t.words})):l.items}
function count(l){return{cards:1,gap:1,people:1,topics:1}[l.type]?pool(l).length:0}
function makeQ(l,i,mode){
  var P=pool(l),it=P[i],k=l.id+':'+i,o,h;
  if(!it)return null;
  if(l.type==='people')return{key:k,p:esc(it[0])+'<small>'+esc(it[1])+'</small>',top:l.title+': ai nói câu này?',opts:[MWB.M,MWB.W,MWB.B],ans:MWB[it[2]],fixed:1,say:it[0]};
  if(l.type==='topics'){var a=it.ans[mode?1:0],w=[];P.forEach(function(x){if(x!==it)x.ans.forEach(function(y){w.push(y[0])})});
    return{key:k,p:esc(it.en)+'<small>'+esc(it.vi)+'</small>',top:'Ý nào thuộc chủ đề này?',opts:[a[0]].concat(shuf(w).slice(0,3)),ans:a[0],why:a[0]+' = '+a[1],say:a[0]}}
  o=shuf(P.filter(function(x){return x[0].toLowerCase()!==it[0].toLowerCase()&&x[1]!==it[1]&&plainVi(x[1])!==plainVi(it[1])}));
  if(mode==='ear'&&l.mode!=='qa'){
    var seen={};h=o.filter(function(x){return!seen[x[1]]&&(seen[x[1]]=1)}).slice(0,3).map(function(x){return x[1]});
    return{key:k,p:'<button class="pri" data-say="'+esc(it[0])+'">🔊 Nghe</button>',top:l.mode==='key'?'Nghe đáp án, chọn câu hỏi phù hợp':'Nghe và chọn nghĩa',opts:[it[1]].concat(h),ans:it[1],why:it[0],say:it[0],auto:1,
      also:P.filter(function(x){return x[0].toLowerCase()===it[0].toLowerCase()}).map(function(x){return x[1]})}}
  var se={};h=o.filter(function(x){var z=x[0].toLowerCase();return!se[z]&&(se[z]=1)}).slice(0,3).map(function(x){return x[0]});
  return{key:k,p:esc(it[1]),top:l.mode==='key'?'Từ khoá trả lời là gì?':l.mode==='qa'?'Chọn câu trả lời phù hợp':'Tiếng Anh nói thế nào?',opts:[it[0]].concat(h),ans:it[0],say:it[0]};
}
// qs:[{p,top,opts,ans,why,say,key,lines}] ; câu sai được hỏi lại ở cuối
function quiz(el,qs,fin){
  var q=qs.map(function(x){return{x:x,first:1}}),n=qs.length,ok=0,i=0,bad={};
  function show(){
    if(i>=q.length){N.hush();return fin(n?Math.round(ok/n*100):100)}
    var c=q[i],x=c.x,op=x.fixed?x.opts:shuf(x.opts);
    el.innerHTML='<div class="bar"><i style="width:'+i/q.length*100+'%"></i></div><div class="card"><p class="small muted">'+esc(x.top||'')+(c.first?'':' · làm lại câu sai')+'</p>'+
      (x.lines?'<div class="row" style="margin-bottom:14px"><button class="pri" data-pl>🔊 Nghe</button><button data-sl>Nghe chậm</button></div>':'')+
      '<div class="prompt">'+x.p+'</div><div class="opts">'+op.map(function(o,j){return '<button data-o="'+j+'">'+esc(o)+'</button>'}).join('')+'</div><div data-fb aria-live="polite"></div></div>';
    if(x.lines){$('[data-pl]',el).onclick=function(){N.sayLines(x.lines)};$('[data-sl]',el).onclick=function(){N.sayLines(x.lines,.7)};N.sayLines(x.lines)}
    else if(x.auto)N.say(x.say);
    $$('[data-o]',el).forEach(function(b){b.onclick=function(){
      var v=op[+b.getAttribute('data-o')],good=v===x.ans||(x.also||[]).indexOf(v)>=0;
      $$('[data-o]',el).forEach(function(z){z.disabled=true;if(op[+z.getAttribute('data-o')]===x.ans)z.classList.add('good')});
      b.classList.add(good?'good':'wrong');
      if(c.first){if(good)ok++;if(x.key&&!bad[x.key]){if(!good)bad[x.key]=1;mark(x.key,good)}}
      if(!good)q.push({x:x,first:0});
      if(!x.lines&&x.say)N.say(x.say);
      $('[data-fb]',el).innerHTML='<div class="fb"><b>'+(good?'Đúng':'Chưa đúng')+'.</b> '+(x.why?esc(x.why):good?'':'Đáp án: '+esc(x.ans))+(x.lines?'<p class="small" style="margin:8px 0 0">'+x.lines.map(function(l){return '<b>'+l[0]+':</b> '+esc(l[1])}).join('<br>')+'</p>':'')+'</div><div class="row end"><button class="pri" data-n>Tiếp tục</button></div>';
      i++;$('[data-n]',el).onclick=show;$('[data-n]',el).focus();
    }});
  }
  show();
}
function complete(l,score,msg){
  finish(l,score);var n=nextL(l),c=(days[today()]||[]).length;
  set('<div class="card flash"><p class="muted">Đã xong</p><h1>'+esc(l.title)+'</h1>'+(score!=null?'<div class="en">Đúng ngay lần đầu: '+score+'%</div>':'')+'<p>'+(msg||(score!=null&&score<70?'Bài này còn hơi khó. Nên học lại một lần nữa trước khi sang bài mới.':count(l)?'Các mục vừa học sẽ quay lại trong phần Ôn tập từ ngày mai.':'Hôm nay bạn đã học '+c+' bài.'))+'</p><div class="row" style="justify-content:center"><button data-re>Học lại</button>'+(n?'<a class="btn pri" href="#/bai/'+n.id+'">Bài tiếp: '+esc(n.title)+'</a>':'<a class="btn pri" href="#/thi">Thi thử</a>')+'</div>'+(c>=2?'<p class="small muted" style="margin-top:18px">Bạn đã học '+c+' bài hôm nay, đủ mục tiêu ngày. Nghỉ ở đây cũng tốt: học ít mà đều sẽ nhớ lâu hơn.</p>':'')+'</div>');
  $('[data-re]').onclick=function(){lesson(l)};
}

/* ---------- Các dạng bài ---------- */
function head(l,sub){return '<p class="small"><a href="#/lotrinh">← Lộ trình</a></p><h1>'+esc(l.title)+'</h1><p class="muted">'+esc(l.sub||SK[l.skill])+(sub?' · '+sub:'')+'</p>'}
function steps(n,i){for(var h='<div class="steps">',k=0;k<n;k++)h+='<i class="'+(k<=i?'d':'')+'"></i>';return h+'</div>'}
function learn(el,cards,fin){ // [{a,b,say}]
  var i=0;(function show(){var c=cards[i];
    el.innerHTML=steps(cards.length,i)+'<div class="card flash"><div class="vi">'+esc(c.b)+'</div><div class="en">'+esc(c.a)+'</div>'+(c.c?'<p>'+c.c+'</p>':'')+'<button data-say="'+esc(c.say||c.a)+'">🔊 Nghe lại</button></div><p class="small muted">Nghe và đọc to theo 2 lần trước khi sang thẻ mới.</p><div class="row end">'+(i?'<button data-b>Thẻ trước</button>':'')+'<button class="pri" data-n>'+(i<cards.length-1?'Thẻ tiếp':'Làm bài tập')+'</button></div>';
    N.say(c.say||c.a);
    if(i)$('[data-b]',el).onclick=function(){i--;show()};
    $('[data-n]',el).onclick=function(){N.hush();if(++i<cards.length)show();else fin()};
  })()}
var T={};
T.info=function(l){set(head(l)+l.body.map(function(b){return '<div class="card"><h3 style="margin-top:0">'+esc(b[0])+'</h3><ul>'+b[1].map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'}).join('')+'<button class="pri" data-ok>Tôi đã hiểu</button>');$('[data-ok]').onclick=function(){complete(l)}};
T.cards=function(l){
  set(head(l,l.items.length+' mục')+'<div data-x></div>');var x=$('[data-x]');
  learn(x,l.items.map(function(i){return{a:i[0],b:i[1]}}),function(){
    var q=shuf(l.items.map(function(_,i){return makeQ(l,i)}));
    if(l.mode!=='qa')q=q.concat(shuf(l.items.map(function(_,i){return makeQ(l,i,'ear')})));
    quiz(x,q,function(s){complete(l,s)});
  });
};
T.people=function(l){
  set(head(l)+'<div class="note">Mã của chủ đề này: <b>'+l.items.map(function(i){return i[2]}).join(' ')+'</b> (M = nam, W = nữ, B = cả hai). Đề thi có thể tráo giọng nam và nữ, nên vẫn phải nghe kỹ.</div><div data-x></div>');var x=$('[data-x]');
  learn(x,l.items.map(function(i){return{a:i[0],b:i[1],c:'<span class="tag">'+MWB[i[2]]+'</span>'}}),function(){quiz(x,shuf(l.items.map(function(_,i){return makeQ(l,i)})),function(s){complete(l,s)})});
};
T.topics=function(l){
  set(head(l)+'<div data-x></div>');var x=$('[data-x]');
  learn(x,l.items.map(function(i){return{a:i.en,b:i.vi,say:i.en+'. '+i.ans[0][0]+'. '+i.ans[1][0]+'.',c:i.ans.map(function(a){return '<b>'+esc(a[0])+'</b><br><span class="muted">'+esc(a[1])+'</span>'}).join('<br>')}}),function(){
    var q=[];l.items.forEach(function(_,i){q.push(makeQ(l,i,0),makeQ(l,i,1))});quiz(x,shuf(q),function(s){complete(l,s)})});
};
T.listen=function(l){
  set(head(l,l.items.length+' câu')+'<div class="note small">Mỗi đoạn có thông tin gây nhiễu. Nghe 2 lần rồi mới chọn, giống phòng thi.</div><div data-x></div>');
  quiz($('[data-x]'),l.items.map(function(i){return{p:esc(i.q),opts:i.opts,ans:i.opts[i.ans],fixed:1,why:i.why,lines:i.lines}}),function(s){complete(l,s)});
};
T.match4=function(l){
  set(head(l)+'<div data-x></div>');var x=$('[data-x]');
  learn(x,l.items.map(function(i){return{a:i[0],b:i[1]}}),function(){
    var op=l.items.map(function(i){return i[0]});
    quiz(x,l.talks.map(function(t,j){return{top:'Người '+'ABCD'[j]+' · đoạn nghe tự soạn để luyện',p:'Người này nói về ý nào?',opts:op,ans:op[t.ans],fixed:1,why:l.items[t.ans][0]+' = '+l.items[t.ans][1],lines:[[t.v,t.t]]}}),function(s){complete(l,s)});
  });
};
T.gap=function(l){
  var ti=0,round=1,right=0,total=0;
  function show(){
    var t=l.texts[ti],w=t.words.map(function(x){return x[0]}),k=0;
    var html=esc(t.t).replace(/\[(.+?)\]/g,function(){var i=k++;return round===1?'<span class="gap" role="button" tabindex="0" data-i="'+i+'">'+(i+1)+'</span>':'<input class="gap" data-i="'+i+'" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="Chỗ trống '+(i+1)+'">'});
    set(head(l,'Đoạn '+(ti+1)+'/'+l.texts.length+', vòng '+round+'/2')+'<div class="card"><p class="fade">'+html+'</p>'+(round===1?'<p class="small muted">Chọn từ theo thứ tự chỗ trống. Bấm vào chỗ trống để bỏ từ đã điền.</p><div class="chips" data-b></div>':'<p class="small muted">Gõ lại từ trí nhớ. Gợi ý nghĩa: '+t.words.map(function(x,i){return(i+1)+'. '+esc(x[1])}).join(' · ')+'</p>')+'<div data-fb aria-live="polite"></div></div><div class="row end"><button class="pri" data-c>Kiểm tra</button></div>');
    var fill={};
    if(round===1){var bank=shuf(w),bx=$('[data-b]');
      var draw=function(){bx.innerHTML=bank.map(function(z,j){var u=Object.keys(fill).some(function(f){return fill[f]===j});return '<button data-j="'+j+'" '+(u?'disabled':'')+'>'+esc(z)+'</button>'}).join('');
        $$('.gap').forEach(function(g){var i=g.getAttribute('data-i');g.textContent=fill[i]!=null?bank[fill[i]]:(+i+1)});
        $$('[data-j]').forEach(function(b){b.onclick=function(){for(var i=0;i<w.length;i++)if(fill[i]==null){fill[i]=+b.getAttribute('data-j');break}draw()}})};
      $$('.gap').forEach(function(g){g.onclick=function(){delete fill[g.getAttribute('data-i')];draw()}});draw();
      var val=function(i){return fill[i]!=null?bank[fill[i]]:''};
    }else val=function(i){return $('.gap[data-i="'+i+'"]').value};
    $('[data-c]').onclick=function(){
      var base=l.texts.slice(0,ti).reduce(function(a,x){return a+x.words.length},0),ok=0;
      w.forEach(function(z,i){var g=val(i).trim().toLowerCase()===z.toLowerCase();total++;if(g){right++;ok++}if(round===2)mark(l.id+':'+(base+i),g);$('.gap[data-i="'+i+'"]').classList.add(g?'good':'wrong')});
      var full=t.t.replace(/[\[\]]/g,'');
      $('[data-fb]').innerHTML='<div class="fb"><b>Đúng '+ok+'/'+w.length+'.</b><p>'+esc(t.t).replace(/\[(.+?)\]/g,'<mark>$1</mark>')+'</p><button data-say="'+esc(full)+'">🔊 Nghe cả đoạn</button></div>';
      this.textContent='Tiếp tục';this.onclick=function(){N.hush();if(round===1)round=2;else{round=1;ti++}if(ti<l.texts.length)show();else complete(l,Math.round(right/total*100))};
    };
  }show();
};
T.order=function(l){
  var ti=0,sc=0,n=0;
  function show(){
    var t=l.texts[ti],mix=shuf(t.s.map(function(_,i){return i})),got=[],miss=0;
    if(mix.every(function(v,i){return v===i}))mix.reverse();
    set(head(l,l.texts.length>1?'Đoạn '+(ti+1)+'/'+l.texts.length:'')+'<h2 style="margin-top:0">'+esc(t.vi)+' <span class="muted small">'+esc(t.en)+'</span></h2>'+(l.heads?'<div class="note small">Tài liệu chỉ có thứ tự tiêu đề, không có bài đọc. Học để quen mạch ý; khi thi phải đọc đoạn văn để kiểm tra.</div>':'')+'<p>Bấm các '+(l.heads?'tiêu đề':'câu')+' theo đúng thứ tự.</p><ol data-g></ol><div class="opts" data-o></div><div data-fb aria-live="polite"></div>');
    function draw(){
      $('[data-g]').innerHTML=got.map(function(i){return '<li style="margin-bottom:8px">'+esc(t.s[i])+'</li>'}).join('');
      $('[data-o]').innerHTML=mix.filter(function(i){return got.indexOf(i)<0}).map(function(i){return '<button data-i="'+i+'">'+esc(t.s[i])+'</button>'}).join('');
      $$('[data-i]').forEach(function(b){b.onclick=function(){var i=+b.getAttribute('data-i');if(i===got.length){got.push(i);n++;if(!miss)sc++;miss=0;draw()}else{miss=1;b.classList.add('wrong');$('[data-fb]').innerHTML='<div class="note small">Chưa phải câu này. '+(l.heads?'Thử tiêu đề khác.':'Tìm từ nối hoặc từ thay thế (this, he, then…) xem câu nào phải đứng trước.')+'</div>'}}});
      if(got.length===t.s.length){$('[data-fb]').innerHTML='<div class="fb"><b>Đúng thứ tự rồi.</b> Đọc to lại cả đoạn một lần.</div><div class="row end"><button data-say="'+esc(t.s.join(' '))+'">🔊 Nghe cả đoạn</button><button data-r>Xếp lại từ đầu</button><button class="pri" data-n>Tiếp tục</button></div>';
        $('[data-r]').onclick=show;$('[data-n]').onclick=function(){N.hush();if(++ti<l.texts.length)show();else complete(l,Math.round(sc/n*100))}}
      else if(got.length)$('[data-fb]').innerHTML='';
    }draw();
  }show();
};
T.people3=function(l){
  var st=shuf(l.st),pick={};
  set(head(l)+'<details open><summary>Bước 1: Đọc 4 đoạn văn</summary><div>'+l.tx.map(function(t,i){return '<h3>'+('ABCD'[i]===t[0]?'Người '+t[0]:'ABCD'[i]+'. '+esc(t[0]))+' <button class="ico" data-say="'+esc(t[1])+'" aria-label="Nghe đoạn '+'ABCD'[i]+'">🔊</button></h3><p>'+esc(t[1])+'</p>'}).join('')+'</div></details><h2>Bước 2: Ai có ý kiến này?</h2><p class="muted small">Một người có thể được chọn nhiều lần.</p>'+st.map(function(s,i){return '<div class="card" data-q="'+i+'"><b>'+(i+1)+'. '+esc(s[0])+'</b><div class="who">'+l.tx.map(function(t,j){return '<button data-j="'+j+'" aria-pressed="false">'+esc(t[0])+'</button>'}).join('')+'</div></div>'}).join('')+'<div data-fb aria-live="polite"></div><button class="pri" data-c>Kiểm tra</button>',1);
  $$('[data-q]').forEach(function(c,i){$$('[data-j]',c).forEach(function(b){b.onclick=function(){$$('[data-j]',c).forEach(function(z){z.classList.remove('sel');z.setAttribute('aria-pressed','false')});b.classList.add('sel');b.setAttribute('aria-pressed','true');pick[i]=+b.getAttribute('data-j')}})});
  $('[data-c]').onclick=function(){
    var left=st.length-Object.keys(pick).length;if(left){$('[data-fb]').innerHTML='<p class="note">Còn '+left+' câu chưa chọn.</p>';return}
    var ok=0;$$('[data-q]').forEach(function(c,i){var a=st[i][1];if(pick[i]===a)ok++;$$('[data-j]',c).forEach(function(b,j){b.disabled=true;b.classList.remove('sel');if(j===a)b.classList.add('good');else if(j===pick[i])b.classList.add('wrong')})});
    $('[data-fb]').innerHTML='<div class="fb"><b>Đúng '+ok+'/'+st.length+'.</b> Với câu sai, tìm lại trong đoạn văn câu nào nói ý đó bằng từ khác.</div><br>';
    this.textContent='Hoàn thành';this.onclick=function(){complete(l,Math.round(ok/st.length*100))};
  };
};

/* ---------- Viết ---------- */
function wc(t){return(t.trim().match(/\S+/g)||[]).length}
T.write=function(l){
  var i=0;
  function show(){
    var t=l.tasks[i],lab={2:'Part 2',3:'Part 3',4:'Part 4: email cho bạn',5:'Part 4: email trang trọng'}[t.part],k='aptis.w.'+l.id+'.'+i;
    set(head(l)+'<div class="chips">'+l.tasks.map(function(_,j){return '<button data-t="'+j+'" class="'+(j===i?'on':'')+'">Câu '+(j+1)+'</button>'}).join('')+'</div><div class="card"><p class="small muted">'+lab+' · '+t.min+'–'+t.max+' từ</p>'+(t.ctx?'<p class="pre note">'+esc(t.ctx)+'</p>':'')+'<div class="prompt" style="margin:0">'+esc(t.q)+'</div></div>'+
    '<div class="note pre"><b>Khung:</b> '+esc(l.frame)+'</div>'+
    (l.vocab.length?'<details><summary>Từ và cấu trúc nên dùng</summary><div>'+vt(l.vocab)+'</div></details>':'')+
    (t.a?'<details><summary>1. Đọc bài mẫu ('+wc(t.a)+' từ)</summary><div><p class="pre">'+hl(t.a,l.vocab)+'</p><button data-say="'+esc(t.a)+'">🔊 Nghe</button></div></details><details><summary>2. Tập nhớ bài mẫu</summary><div data-f></div></details>':'')+
    '<h2>'+(t.a?'3. ':'')+'Viết bài của bạn</h2><textarea aria-label="Bài viết của bạn" spellcheck="false">'+esc(LS.get(k,''))+'</textarea><p class="small muted" data-w></p><div class="row"><button class="pri" data-g>AI chấm bài viết</button><button data-cp>Chép để gửi app AI</button></div><div data-m aria-live="polite"></div><div class="row end"><button data-n>'+(i<l.tasks.length-1?'Câu tiếp theo':'Hoàn thành bài')+'</button></div>');
    $$('[data-t]').forEach(function(b){b.onclick=function(){i=+b.getAttribute('data-t');show()}});
    if(t.a)fade($('[data-f]'),t.a);
    var ta=$('textarea'),w=$('[data-w]'),m=$('[data-m]'),o={part:t.part>4?4:t.part,title:l.title,ctx:t.ctx,q:t.q,min:t.min,max:t.max};
    function cnt(){var c=wc(ta.value);w.textContent=c+' từ'+(c&&c<t.min?', cần thêm '+(t.min-c):c>t.max?', dài hơn yêu cầu '+(c-t.max):c?', đủ số từ':'')}
    ta.oninput=function(){LS.set(k,ta.value);cnt()};cnt();
    $('[data-cp]').onclick=function(){var b=this;if(!wc(ta.value)){m.innerHTML='<p class="note">Hãy viết bài trước.</p>';return}N.copy(N.promptWrite(o,ta.value,false)).then(function(ok){b.textContent=ok?'Đã chép, dán vào app AI':'Không chép được'})};
    $('[data-g]').onclick=function(){var b=this;if(wc(ta.value)<5){m.innerHTML='<p class="note">Hãy viết ít nhất vài câu trước khi chấm.</p>';return}
      if(!N.cfg().key){m.innerHTML='<div class="note"><p>Chưa cài khoá AI. Bạn có thể bấm “Chép để gửi app AI” rồi dán vào Gemini, ChatGPT hoặc Claude, hoặc cài khoá một lần để chấm ngay tại đây.</p><a class="btn" href="#/ai">Xem cách cài khoá</a></div>';return}
      b.disabled=true;m.innerHTML='<p class="note">AI đang chấm…</p>';N.gradeWrite(o,ta.value).then(function(r){m.innerHTML=N.result(r,1);b.disabled=false},function(e){m.innerHTML='<p class="note">'+esc(e.message)+'</p>';b.disabled=false})};
    $('[data-n]').onclick=function(){N.hush();if(i<l.tasks.length-1){i++;show()}else complete(l,null,'Mai thử viết lại một câu mà không nhìn bài mẫu.')};
  }show();
};

/* ---------- Nói ---------- */
var GL=[['let my hair down','thư giãn, xả hơi'],['on cloud nine','cực kỳ hạnh phúc'],['over the moon','sướng rơn'],['expands my horizons','mở mang hiểu biết'],['expand my horizons','mở mang hiểu biết'],['From my perspective','theo quan điểm của tôi'],['In my opinion','theo tôi'],['As far as I remember','theo tôi nhớ'],['Looking at the background','nhìn vào phía sau bức tranh'],['Both pictures','cả hai bức tranh'],['Both of the pictures','cả hai bức tranh'],['On the other hand','mặt khác'],['On the contrary','ngược lại'],['Meanwhile','trong khi đó'],['First of all','trước hết'],['Moreover','hơn nữa'],['Furthermore','hơn nữa'],['Besides','bên cạnh đó'],['In addition','thêm vào đó'],['Therefore','vì vậy'],['As a result','kết quả là'],['However','tuy nhiên'],['Although','mặc dù'],['For example','ví dụ'],['Overall','nhìn chung'],['Luckily','may mắn thay'],['Fortunately','may mắn thay'],['Unfortunately','không may'],['To be honest','thật lòng mà nói'],['Looking back on','khi nhìn lại'],['keen on','rất thích'],['hang out with','đi chơi với'],['hanging out with','đi chơi với'],['full of energy','tràn đầy năng lượng'],['kill time','giết thời gian'],['spend time with','dành thời gian với'],['spending time with','dành thời gian với'],['traffic congestion','tắc đường'],['at my own pace','theo tốc độ của mình'],['keep fit','giữ dáng, khoẻ mạnh'],['reduces stress','giảm căng thẳng'],['time was running out','sắp hết thời gian'],['broke the ice','phá tan ngại ngùng'],['break the ice','phá tan ngại ngùng'],['burst out laughing','phá lên cười'],['aiming for','nhắm tới'],['get used to','làm quen với'],['fed up with','chán ngán với'],['bite the bullet','cắn răng mà làm'],['raining cats and dogs','mưa như trút nước'],['a breath of fresh air','một làn gió mới'],['financial situation','tình hình tài chính'],['pros and cons','ưu và nhược điểm'],['picturesque','đẹp như tranh'],['stand out from','nổi bật so với'],['well-known for','nổi tiếng về'],['It appears to be','có vẻ là'],['dream come true','giấc mơ thành hiện thực']];
function rx(p){return new RegExp('(^|[^A-Za-z])('+p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![A-Za-z])','i')}
function vocab(t,own){var v=(own||[]).slice();GL.forEach(function(g){if(v.length<9&&rx(g[0]).test(t)&&!v.some(function(x){return x[1]===g[1]}))v.push(g)});return v}
function hl(t,v){t=esc(t);v.forEach(function(g){t=t.replace(rx(esc(g[0])),'$1<mark>$2</mark>')});return t}
function vt(v){return '<table>'+v.map(function(x){return '<tr><td><b>'+esc(x[0])+'</b></td><td>'+esc(x[1])+'</td></tr>'}).join('')+'</table>'}
function sents(t){return t.replace(/\b(Mr|Mrs|Ms|Dr|a\.m|p\.m)\.\s/g,'$1.\u00a0').match(/[^.!?]+(?:[.!?](?=[\d”"])[^.!?]*)*[.!?]*["”]?\s*/g).map(function(x){return x.trim()}).filter(Boolean)}
function fade(el,t){
  var lv=1,names=['Xem đủ','Che ít','Che nhiều','Chỉ chữ đầu'];
  function draw(){
    var n=0;el.innerHTML='<div class="chips">'+names.map(function(x,i){return '<button data-l="'+i+'" class="'+(i===lv?'on':'')+'">'+x+'</button>'}).join('')+'</div><p class="fade pre">'+t.split(/(\s+)/).map(function(w){
      if(!/[A-Za-z]{2,}/.test(w))return esc(w);n++;
      if(lv===1&&n%4===0||lv===2&&n%2===0)return '<span class="h" data-h>'+esc(w)+'</span>';
      if(lv===3)return '<span class="f" data-h="'+esc(w)+'">'+esc(w.replace(/([A-Za-z])[A-Za-z’']+/g,'$1_'))+'</span>';return esc(w)}).join('')+'</p><p class="small muted">Đọc to cả đoạn. Quên từ nào thì bấm vào từ đó. Nói trôi chảy rồi mới tăng mức che.</p>';
    $$('[data-l]',el).forEach(function(b){b.onclick=function(){lv=+b.getAttribute('data-l');draw()}});
    $$('[data-h]',el).forEach(function(b){b.onclick=function(){if(b.className==='f')b.textContent=b.getAttribute('data-h');b.className=''}});
  }draw();
}
function pics(l){return l.imgs.length?'<div class="pics '+(l.imgs.length<2?'one':'')+'">'+l.imgs.map(function(i,k){return '<img src="img/'+i+'.jpg" alt="'+(l.imgs.length>1?'Tranh '+(k+1)+': ':'')+esc(l.title)+'">'}).join('')+'</div>':''}
var FR={1:['Ý chính','Khi nào / ở đâu / với ai','Vì sao, cảm thấy thế nào'],
 d2:['In this picture, I can see …','He / She / They is/are … -ing. … is wearing …','Looking at the background, I can tell that …','I guess they are … because …'],
 d3:['Both pictures show …','In the first picture, I can see …','On the other hand, in the second picture, there is …','The first one looks …, whereas the second one looks …'],
 a:['Personally, I … / In my opinion, …','First of all, … because …','Besides, … For example, …',"That's why …"],
 4:["I'd like to talk about a time when …",'It happened … (when) in … (where). I was with …','First, … Then, … Finally, …','At first, I felt …, but then …','In my opinion, … because … For example, …','Overall, it was an unforgettable experience.']};
function frame(l,i){var f=l.part===4?FR[4]:l.part===1?FR[1]:i===0?FR['d'+l.part]:FR.a;return '<div class="note"><b>Khung nói</b><ul style="margin:6px 0 0">'+f.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>'}
T.speak=function(l){
  var qi=0,st=null,four=l.part===4,said={};
  function show(){
    var q=l.qs[qi],a=four?(l.a?l.a+(l.add?' '+l.add:''):''):q.a;if(st===null)st=a?0:2;if(!a)st=2;
    var v=a?vocab(a,(l.vocab||[]).filter(function(x){return l.part<4?rx(x[0]).test(a):true})):[];
    set((l.bank?'<p class="small"><a href="#/noi">← Luyện nói</a></p><h1>'+esc(l.title)+'</h1><p class="muted">'+esc(l.sub)+'</p>':head(l))+pics(l)+
      (four?'<div class="card"><ol style="margin:0;padding-left:22px">'+l.qs.map(function(x){return '<li><b>'+esc(x.q)+'</b></li>'}).join('')+'</ol></div>':
      '<div class="chips">'+l.qs.map(function(_,i){return '<button data-q="'+i+'" class="'+(i===qi?'on':'')+'">Câu '+(i+1)+(said[i]?' ✓':'')+'</button>'}).join('')+'</div><div class="prompt">'+esc(q.q)+' <button class="ico" data-say="'+esc(q.q)+'" aria-label="Nghe câu hỏi">🔊</button></div>')+
      (a?'<div class="chips" role="group" aria-label="Các bước">'+['1. Nghe và nhắc lại','2. Tập nhớ','3. Ghi âm, AI chấm'].map(function(x,i){return '<button data-s="'+i+'" class="'+(i===st?'on':'')+'">'+x+'</button>'}).join('')+'</div>':'')+'<div data-x></div>');
    $$('[data-q]').forEach(function(b){b.onclick=function(){N.stopAll();qi=+b.getAttribute('data-q');st=null;show()}});
    $$('[data-s]').forEach(function(b){b.onclick=function(){N.stopAll();st=+b.getAttribute('data-s');show()}});
    var x=$('[data-x]');
    if(st===0){
      var main=four?l.a:a;
      x.innerHTML='<div class="card"><p class="small muted">Bấm nghe từng câu, dừng lại và nói theo ngay.</p>'+sents(main).map(sn).join('')+(four&&l.add?'<p class="small muted" style="margin-top:14px">Phần trả lời câu hỏi 3, soạn thêm vì bài mẫu gốc chưa có:</p>'+sents(l.add).map(sn).join(''):'')+'<div class="row end"><button data-say="'+esc(a)+'">🔊 Nghe cả bài</button><button data-say="'+esc(a)+'" data-rate="0.7">Nghe chậm</button></div></div>'+
        (v.length?'<div class="card"><h3 style="margin-top:0">Cụm từ cần nhớ</h3>'+vt(v)+'</div>':'')+
        (l.alt&&four?l.alt.map(function(z,i){return '<details><summary>Bài mẫu khác '+(l.alt.length>1?i+1:'')+'</summary><div><p>'+esc(z)+'</p><button data-say="'+esc(z)+'">🔊 Nghe</button></div></details>'}).join(''):'')+'<button class="pri" data-go="1">Sang bước 2</button>';
    }else if(st===1){x.innerHTML='<div class="card" data-f></div><button class="pri" data-go="2">Sang bước 3</button>';fade($('[data-f]'),a)}
    else{
      x.innerHTML=frame(l,qi)+(v.length?'<details><summary>Cụm từ gợi ý</summary><div>'+vt(v)+'</div></details>':'')+'<div class="card" data-r></div><div class="row end"><button data-end>'+(!four&&qi<l.qs.length-1?'Câu tiếp theo':'Hoàn thành bài')+'</button></div>';
      N.recorder($('[data-r]'),{part:l.part,title:l.title,qs:four?l.qs.map(function(z){return z.q}):[q.q],imgs:l.imgs});
      $('[data-end]').onclick=function(){N.stopAll();said[qi]=1;if(!four&&qi<l.qs.length-1){qi++;st=null;show()}else complete(l,null,'Mai thử nói lại chủ đề này bằng chuyện thật của bạn.')};
    }
    var g=$('[data-go]');if(g)g.onclick=function(){N.stopAll();st=+g.getAttribute('data-go');show()};
    function sn(s){return '<div class="sent"><button data-say="'+esc(s)+'" aria-label="Nghe câu này">🔊</button><div>'+hl(s,v)+'</div></div>'}
  }show();
};
function lesson(l){N.stopAll();(T[l.type]||T.info)(l)}

/* ---------- Các trang ---------- */
function due(){var d=dayN();return Object.keys(srs).filter(function(k){var l=ID[k.slice(0,k.lastIndexOf(':'))];return l&&srs[k].d<=d})}
function li(l){return '<li><a href="#/bai/'+l.id+'"><span class="tick '+(done[l.id]?'y':'')+'">'+(done[l.id]?'✓':'')+'</span><span><b>'+esc(l.title)+'</b><span class="small muted">'+esc(l.sub||'Hướng dẫn cách làm')+'</span></span><span class="tag">'+SK[l.skill]+'</span></a></li>'}
function missing(){var m=APTIS.missing.filter(function(x,i,a){return a.indexOf(x)===i});return m.length?'<div class="note small">Chưa có trên trang: '+m.map(function(b){return BATCH[b]}).join(', ')+'. Tải các đợt này lên GitHub thì bài sẽ tự hiện ra.</div>':''}
function home(){
  var n=nextL(),d=due().length,t=(days[today()]||[]).length,c=PATH.filter(function(l){return done[l.id]}).length,str=0,dt=new Date();
  if(!t)dt.setDate(dt.getDate()-1);
  for(;;){var k=dt.getFullYear()+'-'+('0'+(dt.getMonth()+1)).slice(-2)+'-'+('0'+dt.getDate()).slice(-2);if(!days[k])break;str++;dt.setDate(dt.getDate()-1)}
  set('<h1>'+(c?'Học tiếp nhé':'Bắt đầu từ bài dễ nhất')+'</h1><p class="muted">Mỗi ngày 2 bài mới và một lượt ôn tập. Mỗi bài khoảng 10 phút.</p>'+missing()+
  (n?'<div class="card next"><p class="muted small" style="margin:0">'+STAGE[n.stage]+' · '+SK[n.skill]+'</p><h2>'+esc(n.title)+'</h2><p class="muted">'+esc(n.sub||'Hướng dẫn cách làm')+'</p><a class="btn pri" href="#/bai/'+n.id+'">'+(c?'Học bài này':'Bắt đầu')+'</a></div>':'<div class="card next"><h2>Bạn đã học hết lộ trình</h2><p class="muted">Bây giờ là lúc thi thử nhiều lần.</p><a class="btn pri" href="#/thi">Thi thử</a></div>')+
  '<div class="stat"><div><b>'+t+'/2</b><span>bài hôm nay</span></div><div><b>'+d+'</b><span>mục cần ôn</span></div><div><b>'+str+'</b><span>ngày liên tiếp</span></div></div>'+
  (d?'<p><a class="btn" href="#/on">Ôn tập '+Math.min(d,15)+' mục đến hạn</a></p>':Object.keys(srs).length?'<p class="muted">Hôm nay không còn mục nào cần ôn.</p>':'')+
  '<h2>Tiến độ</h2>'+[1,2,3,4,5].map(function(s){var a=PATH.filter(function(l){return l.stage===s}),b=a.filter(function(l){return done[l.id]}).length;return a.length?'<div style="margin-bottom:14px"><div class="row" style="justify-content:space-between"><b>'+STAGE[s]+'</b><span class="muted small">'+b+'/'+a.length+' bài</span></div><div class="bar"><i style="width:'+b/a.length*100+'%"></i></div></div>':''}).join('')+
  (N.hasVoice()||!window.speechSynthesis?'':'<p class="small muted" data-v></p>'));
  setTimeout(function(){var v=$('[data-v]');if(v&&!N.hasVoice())v.textContent='Máy này chưa có giọng đọc tiếng Anh. Vào Cài đặt của máy, mục Chuyển văn bản thành giọng nói, và tải giọng English (UK) để phần Nghe hoạt động.'},2500);
}
var fil='';
function path(){
  var cur=nextL();
  set('<h1>Lộ trình từ dễ đến khó</h1><p class="muted">'+PATH.length+' bài ngắn, chia 5 chặng. Nên học theo thứ tự; muốn luyện riêng một kỹ năng thì lọc ở đây.</p>'+missing()+'<div class="chips">'+[['','Tất cả'],['L','Nghe'],['R','Đọc'],['W','Viết'],['S','Nói'],['V','Từ vựng']].map(function(x){return '<button data-f="'+x[0]+'" class="'+(fil===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+
  [1,2,3,4,5].map(function(s){var a=PATH.filter(function(l){return l.stage===s&&(!fil||l.skill===fil)});return a.length?'<details '+(cur&&cur.stage===s||!cur&&s===1?'open':'')+'><summary>'+STAGE[s]+' <span class="muted small">('+a.filter(function(l){return done[l.id]}).length+'/'+a.length+')</span></summary><div><p class="small muted">'+SDESC[s]+'</p><ul class="list">'+a.map(li).join('')+'</ul></div></details>':''}).join(''));
  $$('[data-f]').forEach(function(b){b.onclick=function(){fil=b.getAttribute('data-f');path()}});
}
var sp=0;
function speakPage(){
  var a=ALL.filter(function(l){return l.type==='speak'&&(!sp||l.part===sp)});
  set('<h1>Luyện nói theo đề</h1><p class="muted">Chọn một đề, ghi âm rồi nhờ AI chấm. Đề “tự nói” chưa có bài mẫu, chỉ có khung gợi ý.</p>'+missing()+'<div class="chips">'+[0,1,2,3,4].map(function(p){return '<button data-p="'+p+'" class="'+(sp===p?'on':'')+'">'+(p?'Part '+p:'Tất cả')+'</button>'}).join('')+'</div><ul class="list card">'+a.map(function(l){return li(l).replace(/<span class="tag">.*?<\/span>/,'<span class="tag">'+(l.bank||l.id==='S1-fav'?'Tự nói':'Có mẫu')+'</span>')}).join('')+'</ul>'+(a.length?'':'<p>Chưa có đề nào.</p>'));
  $$('[data-p]').forEach(function(b){b.onclick=function(){sp=+b.getAttribute('data-p');speakPage()}});
}
function review(){
  var k=shuf(due()).slice(0,15);
  if(!k.length)return set('<h1>Ôn tập</h1><p>Hôm nay không còn mục nào cần ôn. Học xong một bài từ khoá thì ngày mai bài đó sẽ xuất hiện ở đây.</p><a class="btn pri" href="#/">Về trang chính</a>');
  set('<h1>Ôn tập</h1><p class="muted">Mục trả lời đúng sẽ quay lại sau 1, 2, 4, 8, 16 ngày. Mục sai quay lại vào ngày mai.</p><div data-x></div>');
  quiz($('[data-x]'),k.map(function(x,n){var c=x.lastIndexOf(':'),l=ID[x.slice(0,c)];return makeQ(l,+x.slice(c+1),l.type==='topics'?n%2:n%2?'ear':0)}).filter(Boolean),function(s){
    set('<div class="card flash"><h1>Ôn xong '+k.length+' mục</h1><div class="en">Đúng ngay lần đầu: '+s+'%</div>'+(due().length?'<a class="btn" href="#/" data-m>Còn '+due().length+' mục, ôn tiếp</a> ':'')+'<a class="btn pri" href="#/">Về trang chính</a></div>');var m=$('[data-m]');if(m)m.onclick=function(e){e.preventDefault();review()}});
}
function aiPage(){
  var c=N.cfg(),h=LS.get('aptis.hist',[]);
  set('<h1>AI chấm điểm</h1><h2>Cách 1: Gửi sang app AI</h2><div class="card"><p>Không cần cài đặt. Sau khi ghi âm, bấm <b>“Gửi sang app AI”</b>, chọn app Gemini (hoặc app AI khác nhận file âm thanh), dán lời nhắc đã chép sẵn rồi gửi.</p></div>'+
  '<h2>Cách 2: Chấm ngay trên trang</h2><div class="card"><ol style="padding-left:22px;margin-top:0"><li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> và đăng nhập tài khoản Google.</li><li>Bấm tạo API key (có gói miễn phí), rồi chép khoá.</li><li>Dán khoá vào ô dưới đây và bấm Lưu.</li></ol><label>Khoá AI (API key)<input type="password" data-k autocomplete="off" value="'+esc(c.key)+'" placeholder="Dán khoá ở đây"></label><details style="margin-top:14px"><summary>Tuỳ chọn nâng cao</summary><div><label>Mô hình<input type="text" data-md value="'+esc(c.model)+'"></label><p class="small muted">Chỉ đổi khi AI báo không tìm thấy mô hình. Mặc định: gemini-flash-latest</p></div></details><div class="row"><button class="pri" data-sv>Lưu</button><button data-del>Xoá khoá khỏi máy này</button></div><p data-m aria-live="polite" style="margin:10px 0 0"></p></div>'+
  '<div class="note small"><b>Giữ an toàn:</b> khoá chỉ lưu trong trình duyệt của máy này. Đừng ghi khoá vào file trên GitHub và đừng nhập khoá trên máy dùng chung. Khi bấm chấm, bản ghi âm hoặc bài viết được gửi tới Google; với gói miễn phí, Google có thể dùng nội dung để cải thiện sản phẩm. Vì vậy đừng nói thông tin riêng tư hoặc thông tin công việc trong bài.</div>'+
  '<h2>Điểm đã chấm</h2>'+(h.length?'<div class="card"><table><tr><th>Ngày</th><th>Bài</th><th>Điểm</th></tr>'+h.slice(0,20).map(function(x){return '<tr><td>'+new Date(x.d).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit'})+'</td><td>'+x.k+' Part '+x.p+': '+esc(x.t)+'</td><td><b>'+x.s+'</b>/50 ('+esc(x.l)+')</td></tr>'}).join('')+'</table></div>':'<p class="muted">Chưa có bài nào. Điểm chấm trên trang sẽ hiện ở đây để bạn theo dõi tiến bộ.</p>'));
  $('[data-sv]').onclick=function(){var k=$('[data-k]').value.trim();LS.set('aptis.ai',{key:k,model:$('[data-md]').value.trim()||'gemini-flash-latest'});$('[data-m]').textContent=k?'Đã lưu. Bây giờ bạn có thể bấm “AI chấm điểm” sau khi ghi âm.':'Ô khoá đang trống.'};
  $('[data-del]').onclick=function(){LS.set('aptis.ai',{});$('[data-k]').value='';$('[data-m]').textContent='Đã xoá khoá.'};
}

/* ---------- Thi thử Speaking ---------- */
function build(p){
  function one(a){return a[Math.floor(Math.random()*a.length)]}
  var by=function(n){return ALL.filter(function(l){return l.type==='speak'&&l.part===n})},out=[];
  p.forEach(function(n){var a=by(n);if(!a.length)return;
    if(n===1){var seen={},q=[];shuf([].concat.apply([],a.map(function(l){return l.qs}))).forEach(function(x){if(q.length<3&&!seen[x.q]){seen[x.q]=1;q.push(x.q)}});out.push({part:1,title:'Thông tin cá nhân',qs:q,imgs:[]})}
    else{var l=one(a);out.push({part:n,title:l.title,qs:l.qs.map(function(x){return x.q}),imgs:l.imgs,id:l.id})}});
  return out;
}
function examPage(){
  var has=[1,2,3,4].filter(function(p){return ALL.some(function(l){return l.type==='speak'&&l.part===p})});
  set('<h1>Thi thử Speaking</h1><p class="muted">Đề được chọn ngẫu nhiên từ tài liệu của bạn. Máy đọc câu hỏi, có tiếng “bíp” thì bạn nói; hết giờ máy tự chuyển câu.</p>'+missing()+
  (has.length?'<div class="card"><table><tr><th>Phần</th><th>Nội dung</th><th>Thời gian nói</th></tr><tr><td>1</td><td>3 câu về bản thân</td><td>30 giây/câu</td></tr><tr><td>2</td><td>Tả 1 tranh + 2 câu hỏi</td><td>45 giây/câu</td></tr><tr><td>3</td><td>So sánh 2 tranh + 2 câu hỏi</td><td>45 giây/câu</td></tr><tr><td>4</td><td>Kể chuyện theo 3 câu hỏi</td><td>1 phút chuẩn bị, 2 phút nói</td></tr></table><div class="row end"><button class="pri" data-e="'+has.join('')+'">Thi '+(has.length===4?'cả bài (khoảng 12 phút)':'các phần đã có')+'</button></div><h3>Hoặc thi từng phần</h3><div class="row">'+has.map(function(p){return '<button data-e="'+p+'">Part '+p+'</button>'}).join('')+'</div></div><p class="small muted">Nên ngồi nơi yên tĩnh. Lần đầu, trình duyệt sẽ hỏi quyền dùng micro: chọn Cho phép.</p><div data-m aria-live="polite"></div>':'<p>Chưa có đề nói. Hãy tải Đợt 3 trở đi lên GitHub.</p>'));
  $$('[data-e]').forEach(function(b){b.onclick=function(){N.ctx();var ps=b.getAttribute('data-e').split('').map(Number);$$('[data-e]').forEach(function(z){z.disabled=true});
    N.mic().then(function(){run(build(ps))},function(e){$('[data-m]').innerHTML='<p class="note">'+esc(e.message)+'</p>';$$('[data-e]').forEach(function(z){z.disabled=false})})}});
}
var runId=0;
function run(parts){
  var id=++runId,res=parts.map(function(){return[]}),total=0,k=0;parts.forEach(function(p){total+=p.part===4?1:p.qs.length});
  function live(){return id===runId}
  function scr(p,q,note){set('<div class="row" style="justify-content:space-between"><b>Part '+p.part+'</b><span class="muted small">Câu '+(k+1)+'/'+total+'</span></div><div class="bar"><i style="width:'+k/total*100+'%"></i></div>'+pics({imgs:p.imgs,title:'đề Part '+p.part})+(p.part===4?'<ol>'+p.qs.map(function(x){return '<li><b>'+esc(x)+'</b></li>'}).join('')+'</ol>':'<div class="prompt">'+esc(q)+'</div>')+'<div class="clock" role="timer"></div><p data-n>'+note+'</p><div class="row"><button data-nx hidden>Xong câu này</button><button data-q>Thoát bài thi</button></div>');
    $('[data-q]').onclick=function(){runId++;N.stopAll();examPage()}}
  function count(sec,cls){return new Promise(function(r){var c=$('.clock'),b=$('[data-nx]'),t0=Date.now(),off=false;c.className='clock '+(cls||'');c.textContent=N.fmt(sec);b.hidden=false;
    function end(){if(!off){off=true;clearInterval(t);r()}}b.onclick=end;var t=N.every(function(){if(!live())return end();var l=sec-(Date.now()-t0)/1000;c.textContent=N.fmt(l);if(l<=0)end()},200)})}
  function ask(p,pi,q){
    if(!live())return Promise.resolve();
    scr(p,q,'Nghe câu hỏi…');
    return N.say(p.part===4?p.qs.join(' '):q).then(function(){
      if(!live()||p.part!==4)return;$('[data-n]').textContent='1 phút chuẩn bị. Ghi nhanh từ khoá ra giấy.';$('[data-nx]').textContent='Bắt đầu nói luôn';return count(60)
    }).then(function(){if(!live())return;$('[data-nx]').hidden=true;$('[data-n]').textContent='Chuẩn bị nói…';return N.beep()}).then(function(){if(live())return N.record()}).then(function(r){
      if(!r)return;if(!live()){r.stop();N.release();return}
      $('[data-n]').textContent='Đang ghi âm. Hãy nói.';$('[data-nx]').textContent='Xong câu này';
      return count(N.SEC[p.part],'live').then(function(){return r.stop()}).then(function(b){if(live())return N.clip(b,p.part===4?'':q)}).then(function(c){if(c)res[pi].push(c);k++});
    });
  }
  parts.reduce(function(pr,p,pi){return pr.then(function(){return(p.part===4?['']:p.qs).reduce(function(a,q){return a.then(function(){return ask(p,pi,q)})},Promise.resolve())})},Promise.resolve()).then(function(){if(live()){N.release();done_()}},function(e){if(live()){N.stopAll();set('<h1>Bài thi bị dừng</h1><p class="note">'+esc(e&&e.message||'Có lỗi khi ghi âm.')+'</p><a class="btn pri" href="#/thi" data-b>Thi lại</a>');$('[data-b]').onclick=function(e){e.preventDefault();examPage()}}});
  function done_(){
    set('<h1>Đã xong bài thi</h1><p class="muted">Nghe lại bài của bạn, rồi nhờ AI chấm từng phần. Bản ghi chỉ giữ tới khi bạn rời trang này.</p>'+(parts.length>1&&N.cfg().key?'<button class="pri" data-all>AI chấm tất cả các phần</button><div data-t aria-live="polite"></div>':'')+parts.map(function(p,i){return '<h2>Part '+p.part+': '+esc(p.title)+'</h2><div class="card">'+res[i].map(function(c){return '<p style="margin:0"><b>'+esc(c.q||p.qs.join(' '))+'</b></p><audio controls src="'+URL.createObjectURL(c.wav)+'"></audio>'+(c.quiet?'<p class="note small">Bản ghi này gần như không có tiếng.</p>':'')}).join('')+'<div data-a="'+i+'"></div>'+(p.id&&!ID[p.id].bank?'<p class="small" style="margin-top:12px"><a href="#/bai/'+p.id+'">Xem bài mẫu của đề này</a></p>':'')+'</div>'}).join('')+'<button data-b>Thi đề khác</button>');
    var sc={};
    function tot(){var v=Object.keys(sc);if(v.length===parts.length&&parts.length>1&&$('[data-t]'))$('[data-t]').innerHTML='<div class="card score"><div class="big">'+Math.round(v.reduce(function(a,x){return a+sc[x]},0)/v.length)+'<span class="muted" style="font-size:20px">/50</span></div><b>Điểm trung bình '+v.length+' phần (AI ước lượng)</b></div>'}
    parts.forEach(function(p,i){N.actions($('[data-a="'+i+'"]'),p,res[i],function(o){sc[i]=o.total;tot()})});
    if($('[data-all]'))$('[data-all]').onclick=function(){this.disabled=true;$$('[data-a] [data-g]').forEach(function(b,i){setTimeout(function(){b.click()},i*1500)})};
    $('[data-b]').onclick=examPage;
  }
}

/* ---------- Điều hướng ---------- */
function route(){
  runId++;N.stopAll();var h=location.hash.replace(/^#\/?/,'').split('/'),r=h[0];
  [].forEach.call(document.querySelectorAll('#nav a'),function(a){var on=a.getAttribute('data-r')===(r==='bai'?'lotrinh':r==='on'?'':r);a.className=on?'on':'';if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(r==='bai'&&ID[h[1]])lesson(ID[h[1]]);else if(r==='lotrinh')path();else if(r==='noi')speakPage();else if(r==='thi')examPage();else if(r==='ai')aiPage();else if(r==='on')review();else home();
}
window.addEventListener('hashchange',route);route();
})();
