/* Background scenes for the five mockup options.
   Each scene is drawn at the element's real pixel size, so nothing stretches
   between phone and desktop. Redrawn on resize and when a Bible study opens. */
(function(){
  var OPT = document.body.getAttribute('data-opt');

  function rng(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function f(n){ return Math.round(n*10)/10; }

  /* ---------- shared pieces ---------- */
  function rain(R,w,h,n,color,op,lmin,lmax,slant,sw){
    var s = '<g stroke="'+color+'" stroke-opacity="'+op+'" stroke-width="'+(sw||1)+'" stroke-linecap="round">';
    for (var i=0;i<n;i++){ var x=R()*w*1.2-w*0.1, y=R()*h, l=lmin+R()*(lmax-lmin);
      s += '<line x1="'+f(x)+'" y1="'+f(y)+'" x2="'+f(x-l*slant)+'" y2="'+f(y+l)+'"/>'; }
    return s+'</g>';
  }
  function drops(R,w,h,n,rmin,rmax,rim,fill,hi){
    var s='';
    for (var i=0;i<n;i++){ var x=R()*w, y=R()*h, r=rmin+Math.pow(R(),2.2)*(rmax-rmin);
      s += '<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(r)+'" ry="'+f(r*1.12)+'" fill="'+fill+'" stroke="'+rim+'" stroke-width="0.7"/>';
      s += '<circle cx="'+f(x-r*0.35)+'" cy="'+f(y-r*0.4)+'" r="'+f(Math.max(0.6,r*0.28))+'" fill="'+hi+'"/>'; }
    return s;
  }
  function drips(R,w,h,n,color,op,sw){
    var s='';
    for (var i=0;i<n;i++){ var x=R()*w, y=R()*h*0.8, L=40+R()*h*0.25, d='M'+f(x)+','+f(y), yy=y, xx=x;
      while (yy < y+L){ yy += 8+R()*10; xx += (R()-0.5)*3; d += ' L'+f(xx)+','+f(yy); }
      s += '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-opacity="'+op+'" stroke-width="'+sw+'" stroke-linecap="round"/>';
      s += '<ellipse cx="'+f(xx)+'" cy="'+f(yy+2)+'" rx="'+f(sw*1.6)+'" ry="'+f(sw*2)+'" fill="'+color+'" fill-opacity="'+op+'"/>'; }
    return s;
  }
  // bumpy skyline (trees / hills) as a closed path along y=base
  function bumps(R,w,h,base,hmin,hmax,wmin,wmax){
    var d='M0,'+h+' L0,'+f(base), x=0;
    while (x < w){ var bw=wmin+R()*(wmax-wmin), bh=hmin+R()*(hmax-hmin);
      d += ' Q'+f(x+bw/2)+','+f(base-bh*2)+' '+f(x+bw)+','+f(base+(R()-0.5)*8); x+=bw; }
    return d+' L'+w+','+h+' Z';
  }
  function wave(w,h,base,amp,freq,phase){
    var d='M0,'+h+' L0,'+f(base+amp*Math.sin(phase));
    for (var x=0;x<=w;x+=8) d+=' L'+x+','+f(base+amp*Math.sin(phase+x/w*Math.PI*freq));
    return d+' L'+w+','+h+' Z';
  }
  // ribbon path: centre cx(t), width wd(t), t 0 (top) .. 1 (bottom)
  function ribbon(cx,wd,y0,y1){
    var L=[],Rt=[];
    for (var i=0;i<=60;i++){ var t=i/60, y=y0+(y1-y0)*t, c=cx(t), hw=wd(t)/2; L.push(f(c-hw)+','+f(y)); Rt.unshift(f(c+hw)+','+f(y)); }
    return 'M'+L.join(' L')+' L'+Rt.join(' L')+' Z';
  }
  function line(pts){ return 'M'+pts.map(function(p){return f(p[0])+','+f(p[1]);}).join(' L'); }

  /* ================= A · Misty watercolor ================= */
  function A_win(w,h){ var R=rng(11), s='';
    s+='<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b4c3"/><stop offset=".55" stop-color="#c4cbd5"/><stop offset="1" stop-color="#d3d7da"/></linearGradient>'+
       '<filter id="b20" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="20"/></filter><filter id="b6"><feGaussianBlur stdDeviation="6"/></filter>'+
       '<linearGradient id="inSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4558" stop-opacity=".28"/><stop offset="1" stop-color="#3a4558" stop-opacity="0"/></linearGradient></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#sky)"/>';
    for (var i=0;i<7;i++) s+='<ellipse cx="'+f(R()*w)+'" cy="'+f(R()*h*0.3)+'" rx="'+f(80+R()*120)+'" ry="'+f(30+R()*40)+'" fill="#fff" opacity=".35" filter="url(#b20)"/>';
    s+='<path d="'+bumps(R,w,h,h*0.70,10,34,26,60)+'" fill="#8692a4" opacity=".42" filter="url(#b6)"/>';
    s+='<path d="'+bumps(R,w,h,h*0.84,12,30,40,80)+'" fill="#74819a" opacity=".38" filter="url(#b6)"/>';
    s+=rain(R,w,h,Math.round(w*h/2200),'#fff',.32,14,34,.2,1);
    s+=drops(R,w,h,Math.round(w*h/4500),1.4,4.6,'rgba(255,255,255,.55)','rgba(255,255,255,.14)','rgba(255,255,255,.8)');
    s+=drips(R,w,h,8,'#ffffff',.42,1.5);
    // frame, rail, sill
    var fc='#e9e0c8', fe='#cdbf9c';
    s+='<rect x="0" y="0" width="'+w+'" height="30" fill="url(#inSh)"/>';
    s+='<rect x="0" y="'+f(h*0.5)+'" width="'+w+'" height="10" fill="'+fc+'"/><rect x="0" y="'+f(h*0.5+10)+'" width="'+w+'" height="6" fill="url(#inSh)"/>';
    var T=w<500?10:14; s+='<rect x="'+T/2+'" y="'+T/2+'" width="'+(w-T)+'" height="'+(h-T)+'" fill="none" stroke="'+fc+'" stroke-width="'+T+'"/>';
    s+='<rect x="'+(T+.5)+'" y="'+(T+.5)+'" width="'+(w-2*T-1)+'" height="'+(h-2*T-1)+'" fill="none" stroke="'+fe+'" stroke-width="1"/>';
    s+='<rect x="0" y="'+(h-22)+'" width="'+w+'" height="22" fill="'+fc+'"/><rect x="0" y="'+(h-22)+'" width="'+w+'" height="2" fill="#fff" opacity=".6"/>';
    return s; }
  function A_path(w,h){ var R=rng(12), s='';
    s+='<defs><linearGradient id="mead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e8e2"/><stop offset=".5" stop-color="#e3e2c4"/><stop offset="1" stop-color="#efd9a6"/></linearGradient>'+
       '<radialGradient id="glow" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".8"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient>'+
       '<linearGradient id="topfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f2e6"/><stop offset="1" stop-color="#f7f2e6" stop-opacity="0"/></linearGradient>'+
       '<filter id="b10"><feGaussianBlur stdDeviation="10"/></filter><filter id="b1"><feGaussianBlur stdDeviation="1.2"/></filter></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#mead)"/><rect width="'+w+'" height="'+h+'" fill="url(#glow)"/>';
    s+='<path d="'+wave(w,h,h*0.22,14,1.3,.4)+'" fill="#d2d8bd" opacity=".7" filter="url(#b10)"/>';
    s+='<path d="'+wave(w,h,h*0.45,20,1.7,2.1)+'" fill="#cbd2a6" opacity=".55" filter="url(#b10)"/>';
    s+='<path d="'+wave(w,h,h*0.68,24,1.1,4)+'" fill="#c4c793" opacity=".45" filter="url(#b10)"/>';
    var cx=function(t){return w/2+w*0.22*Math.sin(t*Math.PI*2.1+0.6)*(1-t*0.25);}, wd=function(t){return 6+w*0.48*Math.pow(t,1.5);};
    s+='<path d="'+ribbon(cx,wd,0,h)+'" fill="#f8f0dc" stroke="#d3bd8c" stroke-opacity=".5" stroke-width="1.5" filter="url(#b1)"/>';
    s+='<g stroke="#8f9a62" stroke-opacity=".45" stroke-width="1.2" stroke-linecap="round">';
    for (var i=0;i<90;i++){ var t=0.15+R()*0.85, side=R()<.5?-1:1, x=cx(t)+side*(wd(t)/2+4+R()*20), y=t*h, l=4+t*9;
      s+='<line x1="'+f(x)+'" y1="'+f(y)+'" x2="'+f(x-2)+'" y2="'+f(y-l)+'"/><line x1="'+f(x)+'" y1="'+f(y)+'" x2="'+f(x+3)+'" y2="'+f(y-l*0.8)+'"/>'; }
    s+='</g><rect width="'+w+'" height="40" fill="url(#topfade)"/>';
    return s; }

  /* ================= B · Ink line drawing ================= */
  function B_win(w,h){ var R=rng(21), s='', c='#a89d82';
    s+='<g fill="none" stroke="'+c+'">';
    s+='<rect x="10" y="10" width="'+(w-20)+'" height="'+(h-44)+'" stroke-width="1.4"/>';
    s+='<rect x="17" y="17" width="'+(w-34)+'" height="'+(h-58)+'" stroke-width=".8"/>';
    s+='<line x1="'+f(w/2-2)+'" y1="17" x2="'+f(w/2-2)+'" y2="'+(h-41)+'" stroke-width=".8"/><line x1="'+f(w/2+2)+'" y1="17" x2="'+f(w/2+2)+'" y2="'+(h-41)+'" stroke-width=".8"/>';
    [1/3,2/3].forEach(function(k){ var y=17+(h-58)*k; s+='<line x1="17" y1="'+f(y-2)+'" x2="'+(w-17)+'" y2="'+f(y-2)+'" stroke-width=".8"/><line x1="17" y1="'+f(y+2)+'" x2="'+(w-17)+'" y2="'+f(y+2)+'" stroke-width=".8"/>'; });
    s+='<line x1="2" y1="'+(h-30)+'" x2="'+(w-2)+'" y2="'+(h-30)+'" stroke-width="1.4"/><line x1="6" y1="'+(h-22)+'" x2="'+(w-6)+'" y2="'+(h-22)+'" stroke-width=".8"/>';
    for (var x=10;x<w-10;x+=7) s+='<line x1="'+x+'" y1="'+(h-21)+'" x2="'+(x-5)+'" y2="'+(h-14)+'" stroke-width=".6" stroke-opacity=".7"/>';
    s+='</g>';
    s+='<svg x="17" y="17" width="'+(w-34)+'" height="'+(h-58)+'">'+rain(R,w-34,h-58,Math.round(w*h/2600),'#8796ae',.5,7,15,.28,1)+drips(R,w-34,h-58,6,'#8796ae',.55,.9)+'</svg>';
    return s; }
  function B_path(w,h){ var R=rng(22), s='', amp=Math.min(w*0.3,180);
    s+='<defs><linearGradient id="pg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="'+h+'"><stop offset="0" stop-color="#8898ab"/><stop offset=".35" stop-color="#949d84"/><stop offset=".7" stop-color="#c4a867"/><stop offset="1" stop-color="#cb9647"/></linearGradient></defs>';
    var pts=[]; for (var y=0;y<=h-46;y+=6) pts.push([w/2+amp*Math.sin(y/h*Math.PI*2.6+0.15)*(0.35+0.65*Math.min(1,y/(h*0.35))),y]);
    var d=line(pts), end=pts[pts.length-1];
    s+='<path d="'+d+'" fill="none" stroke="url(#pg)" stroke-width="46" stroke-opacity=".75" stroke-linecap="round"/>';
    s+='<path d="'+d+'" fill="none" stroke="#f7f2e6" stroke-width="43" stroke-linecap="round"/>';
    s+='<path d="'+d+'" fill="none" stroke="url(#pg)" stroke-width="2.4" stroke-dasharray="1 13" stroke-linecap="round" stroke-opacity=".7"/>';
    s+='<g fill="none" stroke="url(#pg)" stroke-width=".9" stroke-opacity=".8">';
    for (var i=0;i<46;i++){ var p=pts[Math.floor(R()*pts.length)], side=R()<.5?-1:1, x=p[0]+side*(28+R()*22), y=p[1];
      if (R()<.5) s+='<path d="M'+f(x-4)+','+f(y)+' l2,-7 M'+f(x)+','+f(y)+' l0,-9 M'+f(x+4)+','+f(y)+' l-2,-7"/>';
      else s+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(2+R()*3)+'" ry="'+f(1.5+R()*2)+'"/>'; }
    s+='</g>';
    s+='<g stroke="#cb9647" stroke-width="1.2" fill="none"><circle cx="'+f(end[0])+'" cy="'+f(end[1]+6)+'" r="12"/>';
    for (var k=0;k<12;k++){ var a=k/12*Math.PI*2; s+='<line x1="'+f(end[0]+Math.cos(a)*17)+'" y1="'+f(end[1]+6+Math.sin(a)*17)+'" x2="'+f(end[0]+Math.cos(a)*24)+'" y2="'+f(end[1]+6+Math.sin(a)*24)+'"/>'; }
    s+='</g>';
    return s; }

  /* ================= C · Dark storm → dawn ================= */
  function C_win(w,h){ var R=rng(31), s='';
    s+='<defs><linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121826"/><stop offset=".6" stop-color="#222c43"/><stop offset="1" stop-color="#2d3954"/></linearGradient>'+
       '<filter id="b8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter><filter id="b3"><feGaussianBlur stdDeviation="3"/></filter>'+
       '<radialGradient id="dg"><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#cfd9ee" stop-opacity=".45"/></radialGradient></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#nt)"/>';
    var cols=['#e2a957','#7d93c4','#c9d3e6','#e2a957'];
    for (var i=0;i<26;i++) s+='<circle cx="'+f(R()*w)+'" cy="'+f(h*0.35+R()*h*0.6)+'" r="'+f(10+R()*32)+'" fill="'+cols[i%4]+'" opacity="'+f(0.06+R()*0.14)+'" filter="url(#b8)"/>';
    var g='<g filter="url(#b3)">', x=-10;
    while (x<w){ var bw=30+R()*60, bh=h*(0.08+R()*0.2); g+='<rect x="'+f(x)+'" y="'+f(h-bh)+'" width="'+f(bw)+'" height="'+f(bh)+'" fill="#0d121c" opacity=".75"/>';
      for (var j=0;j<5;j++) if (R()<.5) g+='<rect x="'+f(x+5+R()*(bw-12))+'" y="'+f(h-bh+6+R()*(bh-14))+'" width="4" height="5" fill="#e2a957" opacity=".55"/>';
      x+=bw+4; }
    s+=g+'</g>';
    s+=rain(R,w,h,Math.round(w*h/2500),'#c9d3e6',.12,16,40,.12,1);
    var n=Math.round(w*h/2300), d='';
    for (var i=0;i<n;i++){ var cx=R()*w, cy=R()*h, r=1.2+Math.pow(R(),2.4)*5.5;
      d+='<ellipse cx="'+f(cx)+'" cy="'+f(cy)+'" rx="'+f(r)+'" ry="'+f(r*1.1)+'" fill="url(#dg)"/><circle cx="'+f(cx-r*.35)+'" cy="'+f(cy-r*.4)+'" r="'+f(Math.max(.5,r*.25))+'" fill="#fff" opacity=".6"/>'; }
    s+=d+drips(R,w,h,10,'#cfd9ee',.35,1.6);
    var fc='#0b0f18';
    s+='<rect x="'+f(w/2-4)+'" y="0" width="8" height="'+h+'" fill="'+fc+'"/><rect x="0" y="'+f(h*0.5-4)+'" width="'+w+'" height="8" fill="'+fc+'"/>';
    s+='<rect x="8" y="8" width="'+(w-16)+'" height="'+(h-16)+'" fill="none" stroke="'+fc+'" stroke-width="16"/>';
    s+='<rect x="16.5" y="16.5" width="'+(w-33)+'" height="'+(h-33)+'" fill="none" stroke="#3a4766" stroke-width="1"/>';
    return s; }
  function C_path(w,h){ var R=rng(32), s='';
    s+='<defs><linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3c6d6"/><stop offset=".3" stop-color="#e6d4cf"/><stop offset=".55" stop-color="#f3e0c0"/><stop offset="1" stop-color="#f6e8c8"/></linearGradient>'+
       '<radialGradient id="sun"><stop offset="0" stop-color="#fff6dc"/><stop offset=".25" stop-color="#fdeabb" stop-opacity=".9"/><stop offset="1" stop-color="#fdeabb" stop-opacity="0"/></radialGradient></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#dawn)"/>';
    var sx=w*0.68, sy=h*0.44;
    s+='<circle cx="'+f(sx)+'" cy="'+f(sy)+'" r="'+f(Math.min(w,h)*0.45)+'" fill="url(#sun)"/>';
    s+='<path d="'+wave(w,h,h*0.46,10,1.4,1)+'" fill="#d9cad0"/>';
    s+='<path d="'+wave(w,h,h*0.56,16,1.8,2.5)+'" fill="#cdd1b3"/>';
    s+='<path d="'+wave(w,h,h*0.72,18,1.2,4.2)+'" fill="#bcc69d"/>';
    s+='<path d="'+wave(w,h,h*0.88,14,1.6,0.5)+'" fill="#adbb8d"/>';
    var cx=function(t){return sx+(w*0.42-sx)*t+w*0.12*Math.sin(t*Math.PI*1.6);}, y0=h*0.5;
    var wd=function(t){return 3+w*0.55*Math.pow(t,1.7);};
    s+='<path d="'+ribbon(cx,wd,y0,h)+'" fill="#f5ecd4" stroke="#d8c59c" stroke-width="1"/>';
    return s; }

  /* ================= D · Window frame + stepping stones ================= */
  function D_win(w,h){ var R=rng(41), s='';
    s+='<defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfc8d4"/><stop offset=".6" stop-color="#d2d8df"/><stop offset="1" stop-color="#dde0e2"/></linearGradient>'+
       '<filter id="b6"><feGaussianBlur stdDeviation="6"/></filter>'+
       '<linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2533" stop-opacity=".3"/><stop offset="1" stop-color="#1e2533" stop-opacity="0"/></linearGradient></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#gl)"/>';
    s+='<path d="'+bumps(R,w,h,h*0.78,14,36,30,70)+'" fill="#909bab" opacity=".35" filter="url(#b6)"/>';
    s+=rain(R,w,h,Math.round(w*h/3200),'#fff',.3,12,26,.15,1);
    s+=drops(R,w,h,Math.round(w*h/3000),1.2,5,'rgba(255,255,255,.6)','rgba(255,255,255,.12)','rgba(255,255,255,.85)');
    s+=drips(R,w,h,9,'#ffffff',.45,1.5);
    var fc='#66738a', T=w<500?12:18;
    s+='<rect x="0" y="0" width="'+w+'" height="34" fill="url(#sh)"/>';
    s+='<rect x="'+T/2+'" y="'+T/2+'" width="'+(w-T)+'" height="'+(h-T)+'" fill="none" stroke="'+fc+'" stroke-width="'+T+'"/>';
    s+='<rect x="'+(T+.5)+'" y="'+(T+.5)+'" width="'+(w-2*T-1)+'" height="'+(h-2*T-1)+'" fill="none" stroke="#8b97ab" stroke-width="1"/>';
    s+='<rect x="0" y="'+(h-28)+'" width="'+w+'" height="28" fill="#5c687e"/><rect x="0" y="'+(h-28)+'" width="'+w+'" height="3" fill="#8794a9"/>';
    return s; }
  var STONES=['#e2e5e9','#e5e6dc','#eee4ca','#f3dfb8'], STONE_EDGE=['#b9c0ca','#bdc0ab','#cfbf96','#d6b47a'];
  function blob(R,cx,cy,rx,ry){ var pts=[]; for (var i=0;i<14;i++){ var a=i/14*Math.PI*2, k=0.93+R()*0.12; pts.push([cx+Math.cos(a)*rx*k, cy+Math.sin(a)*ry*k]); }
    var d='M'+f((pts[0][0]+pts[13][0])/2)+','+f((pts[0][1]+pts[13][1])/2);
    for (var i=0;i<14;i++){ var p=pts[i], q=pts[(i+1)%14]; d+=' Q'+f(p[0])+','+f(p[1])+' '+f((p[0]+q[0])/2)+','+f((p[1]+q[1])/2); }
    return d+' Z'; }
  function D_path(w,h,el){ var R=rng(42), s='';
    s+='<defs><filter id="b3"><feGaussianBlur stdDeviation="3"/></filter></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="#e2e7cf"/>';
    s+='<g stroke="#a9b583" stroke-opacity=".4" stroke-width="1" stroke-linecap="round">';
    for (var i=0;i<Math.round(w*h/260);i++){ var x=R()*w, y=R()*h, l=3+R()*6; s+='<line x1="'+f(x)+'" y1="'+f(y)+'" x2="'+f(x+(R()-.5)*3)+'" y2="'+f(y-l)+'"/>'; }
    s+='</g>';
    var box=el.getBoundingClientRect();
    el.parentNode.querySelectorAll('.verse').forEach(function(v,i){
      var b=v.querySelector('.verse-head').getBoundingClientRect();
      var sh=Math.max(0,Math.min(14,(w-b.width)/4)), cx=b.left-box.left+b.width/2+(i%2?sh:-sh), cy=b.top-box.top+b.height/2, rx=Math.min(b.width/2+26,w/2-4-sh), ry=b.height/2+20;
      var d=blob(R,cx,cy,rx,ry);
      s+='<path d="'+d+'" fill="#4d4a33" opacity=".22" filter="url(#b3)" transform="translate(0,5)"/>';
      s+='<path d="'+d+'" fill="'+STONES[i]+'" stroke="'+STONE_EDGE[i]+'" stroke-width="1.2"/>';
      for (var k=0;k<40;k++){ var a=R()*Math.PI*2, rr=Math.sqrt(R())*0.85; s+='<circle cx="'+f(cx+Math.cos(a)*rx*rr)+'" cy="'+f(cy+Math.sin(a)*ry*rr)+'" r="'+f(.6+R()*1.2)+'" fill="'+STONE_EDGE[i]+'" opacity=".35"/>'; }
    });
    return s; }

  /* ================= E · Cut paper ================= */
  var PAPER='<filter id="ps" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#2b2a24" flood-opacity=".28"/></filter>';
  function clouds(R,w,base,r0,r1){ var d='M-20,-20 L-20,'+f(base), x=-20;
    while (x<w+20){ var r=r0+R()*(r1-r0); d+=' A'+f(r)+','+f(r)+' 0 0 0 '+f(x+r*1.6)+','+f(base+(R()-.5)*10); x+=r*1.6; }
    return d+' L'+(w+20)+',-20 Z'; }
  function E_win(w,h){ var R=rng(51), s='', ah=Math.min(w*0.32,150);
    var win='M18,'+f(18+ah)+' Q18,18 '+f(w/2)+',18 Q'+f(w-18)+',18 '+f(w-18)+','+f(18+ah)+' L'+(w-18)+','+(h-30)+' L18,'+(h-30)+' Z';
    s+='<defs>'+PAPER+'<clipPath id="wc"><path d="'+win+'"/></clipPath></defs>';
    s+='<g clip-path="url(#wc)"><rect width="'+w+'" height="'+h+'" fill="#dde2ea"/>';
    s+='<path d="'+wave(w,h,h*0.80,10,2.2,.3)+'" fill="#bfc8d5" filter="url(#ps)"/>';
    s+='<path d="'+bumps(R,w,h,h*0.90,8,20,40,90)+'" fill="#aab4c4" filter="url(#ps)"/>';
    var dr='';
    for (var i=0;i<Math.round(w*h/2600);i++){ var x=R()*w, y=40+R()*h*0.78, r=2.5+R()*3.5;
      dr+='<path d="M'+f(x)+','+f(y-r*2.4)+' Q'+f(x+r)+','+f(y-r*.4)+' '+f(x+r)+','+f(y)+' A'+f(r)+','+f(r)+' 0 0 1 '+f(x-r)+','+f(y)+' Q'+f(x-r)+','+f(y-r*.4)+' '+f(x)+','+f(y-r*2.4)+' Z" fill="'+(R()<.5?'#9fb1ca':'#b6c4d8')+'"/>'; }
    s+='<g filter="url(#ps)">'+dr+'</g>';
    s+='<path d="'+clouds(R,w,h*0.24,34,58)+'" fill="#c4ccd9" filter="url(#ps)"/>';
    s+='<path d="'+clouds(R,w,h*0.16,30,50)+'" fill="#b2bccc" filter="url(#ps)"/>';
    s+='<path d="'+clouds(R,w,h*0.08,26,44)+'" fill="#a2adbf" filter="url(#ps)"/></g>';
    s+='<path d="'+win+'" fill="none" stroke="#f1e9d4" stroke-width="12" filter="url(#ps)"/>';
    s+='<rect x="4" y="'+(h-34)+'" width="'+(w-8)+'" height="20" fill="#efe6cf" filter="url(#ps)"/>';
    return s; }
  function E_path(w,h,el){ var R=rng(52), s='';
    s+='<defs>'+PAPER+'</defs><rect width="'+w+'" height="'+h+'" fill="#f4ecd6"/>';
    var sx=w*0.82, sy=h*0.07, rays='';
    for (var k=0;k<14;k++){ var a=k/14*Math.PI*2, a1=a-.1, a2=a+.1; rays+='<path d="M'+f(sx+Math.cos(a1)*30)+','+f(sy+Math.sin(a1)*30)+' L'+f(sx+Math.cos(a)*48)+','+f(sy+Math.sin(a)*48)+' L'+f(sx+Math.cos(a2)*30)+','+f(sy+Math.sin(a2)*30)+' Z"/>'; }
    s+='<g fill="#f3d38b" filter="url(#ps)">'+rays+'</g><circle cx="'+f(sx)+'" cy="'+f(sy)+'" r="26" fill="#f0c063" filter="url(#ps)"/>';
    var cx=function(t){return w/2+w*0.24*Math.sin(t*Math.PI*2.2+0.9)*(1-t*.2);}, wd=function(t){return 4+w*0.42*Math.pow(t,1.4);};
    var bands=[[.14,'#dfe4c6'],[.32,'#d2dab3'],[.52,'#c5d0a0'],[.7,'#b9c690'],[.86,'#adbc82']];
    var path=ribbon(cx,wd,h*0.12,h);
    bands.forEach(function(b,i){ s+='<path d="'+wave(w,h,h*b[0],12,1.4+i*.3,i*1.7)+'" fill="'+b[1]+'" filter="url(#ps)"/>'; });
    s+='<path d="'+path+'" fill="#fbf5e6" filter="url(#ps)"/>';
    var fl=['#f0c063','#ffffff','#e9a27c'];
    var col=el.parentNode.querySelector('.verse').getBoundingClientRect(), bx=el.getBoundingClientRect(), mL=col.left-bx.left, mR=bx.right-col.right;
    for (var i=0;i<16;i++){ var t=.3+R()*.7, left=i%2==0, mg=left?mL:mR; if (mg<26) mg=26; var x=left?6+R()*(mg-14):w-6-R()*(mg-14), y=h*0.12+(h*0.88)*t, c=fl[i%3], p='';
      for (var k=0;k<5;k++){ var a=k/5*Math.PI*2; p+='<circle cx="'+f(x+Math.cos(a)*3.4)+'" cy="'+f(y+Math.sin(a)*3.4)+'" r="2.6"/>'; }
      s+='<g fill="'+c+'" filter="url(#ps)">'+p+'</g><circle cx="'+f(x)+'" cy="'+f(y)+'" r="1.6" fill="#cb9647"/>'; }
    return s; }

  /* ================= C variants: rain without beads, dark → bright path ================= */
  // water running down the glass: meandering trails, no round beads
  function rivulets(R,w,h,n,op){
    var s='';
    for (var i=0;i<n;i++){ var x=R()*w, y=-10+R()*h*0.5, L=h*(0.25+R()*0.6), sw=0.8+R()*1.6, d='M'+f(x)+','+f(y), yy=y, xx=x;
      while (yy<y+L){ yy+=6+R()*14; xx+=(R()-0.5)*(R()<.15?9:3); d+=' L'+f(xx)+','+f(yy); }
      s+='<path d="'+d+'" fill="none" stroke="#cfd9ee" stroke-opacity="'+f(op)+'" stroke-width="'+f(sw)+'" stroke-linecap="round" stroke-linejoin="round"/>';
      s+='<path d="'+d+'" fill="none" stroke="#ffffff" stroke-opacity="'+f(op*0.9)+'" stroke-width="'+f(sw*0.35)+'" transform="translate('+f(-sw*0.3)+',0)"/>'; }
    return s;
  }
  function nightBase(R,w,h,lights){
    var s='<defs><linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121826"/><stop offset=".6" stop-color="#222c43"/><stop offset="1" stop-color="#2d3954"/></linearGradient>'+
      '<filter id="b3"><feGaussianBlur stdDeviation="3"/></filter><filter id="b14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>'+
      '<filter id="mb"><feGaussianBlur stdDeviation="0 3"/></filter></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#nt)"/>';
    var g='<g filter="url(#b3)">', x=-10;
    while (x<w){ var bw=30+R()*60, bh=h*(0.08+R()*0.2); g+='<rect x="'+f(x)+'" y="'+f(h-bh)+'" width="'+f(bw)+'" height="'+f(bh)+'" fill="#0d121c" opacity=".8"/>';
      for (var j=0;j<lights;j++) if (R()<.5) g+='<rect x="'+f(x+5+R()*(bw-12))+'" y="'+f(h-bh+6+R()*(bh-14))+'" width="4" height="5" fill="#e2a957" opacity=".6"/>';
      x+=bw+4; }
    return s+g+'</g>';
  }
  function nightFrame(w,h,cross){
    var fc='#0b0f18', s='';
    if (cross) s+='<rect x="'+f(w/2-4)+'" y="0" width="8" height="'+h+'" fill="'+fc+'"/>';
    s+='<rect x="0" y="'+f(h*0.5-4)+'" width="'+w+'" height="8" fill="'+fc+'"/>';
    s+='<rect x="8" y="8" width="'+(w-16)+'" height="'+(h-16)+'" fill="none" stroke="'+fc+'" stroke-width="16"/>';
    s+='<rect x="16.5" y="16.5" width="'+(w-33)+'" height="'+(h-33)+'" fill="none" stroke="#3a4766" stroke-width="1"/>';
    return s;
  }
  // C1: slanting rain streaks + a few trails on the glass
  function C1_win(w,h){ var R=rng(61), s=nightBase(R,w,h,5);
    s+='<g filter="url(#mb)">'+rain(R,w,h,Math.round(w*h/900),'#c9d3e6',.16,18,46,.16,1)+'</g>';
    s+=rain(R,w,h,Math.round(w*h/3000),'#e3e9f5',.28,22,50,.16,1.1);
    s+=rivulets(R,w,h,7,.35);
    return s+nightFrame(w,h,true); }
  // C2: heavy storm — sheets of rain, gusts of mist, a lightning-lit cloud
  function C2_win(w,h){ var R=rng(62), s=nightBase(R,w,h,3);
    s+='<ellipse cx="'+f(w*0.7)+'" cy="'+f(h*0.1)+'" rx="'+f(w*0.5)+'" ry="'+f(h*0.12)+'" fill="#8e9cc0" opacity=".28" filter="url(#b14)"/>';
    for (var i=0;i<4;i++) s+='<rect x="-40" y="'+f(h*(0.15+i*0.2)+R()*40)+'" width="'+(w+80)+'" height="'+f(30+R()*50)+'" fill="#9aa8c4" opacity=".09" filter="url(#b14)" transform="rotate(-8 '+f(w/2)+' '+f(h/2)+')"/>';
    s+='<g filter="url(#mb)">'+rain(R,w,h,Math.round(w*h/450),'#c9d3e6',.14,26,60,.32,1)+'</g>';
    s+=rain(R,w,h,Math.round(w*h/1800),'#e3e9f5',.3,30,64,.32,1.1);
    s+=rivulets(R,w,h,12,.32);
    return s+nightFrame(w,h,true); }
  // C3: quiet — mostly water running down the glass, fine straight rain behind
  function C3_win(w,h){ var R=rng(63), s=nightBase(R,w,h,6);
    s+=rain(R,w,h,Math.round(w*h/2200),'#c9d3e6',.13,20,44,.04,.8);
    s+=rivulets(R,w,h,18,.42);
    return s+nightFrame(w,h,false); }

  // verse centres inside the scene, so the light changes behind each stanza
  function anchors(el){ var box=el.getBoundingClientRect();
    return Array.prototype.map.call(el.parentNode.querySelectorAll('.verse-head'),function(v){ var b=v.getBoundingClientRect(); return {top:b.top-box.top, bot:b.bottom-box.top, mid:(b.top+b.bottom)/2-box.top}; }); }
  function grad(id,h,stops){ // stops: [[y,color],...]
    return '<linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="'+h+'">'+stops.map(function(s){return '<stop offset="'+f(Math.max(0,Math.min(1,s[0]/h))*100)+'%" stop-color="'+s[1]+'"/>';}).join('')+'</linearGradient>'; }

  // C1: continuous night → dawn meadow with a path that brightens as it nears
  function C1_path(w,h,el){ var R=rng(64), a=anchors(el), s='';
    var sky=[[0,'#2d3954'],[a[0].mid,'#38425f'],[a[1].mid,'#6a6a85'],[a[2].mid,'#c9aea3'],[a[3].mid,'#f4e1b8'],[h,'#f9eed4']];
    var pth=[[0,'#465172'],[a[1].mid,'#9a93a3'],[a[2].mid,'#efd8bb'],[h,'#fff8e6']];
    s+='<defs>'+grad('sky',h,sky)+grad('pth',h,pth)+'</defs><rect width="'+w+'" height="'+h+'" fill="url(#sky)"/>';
    var rg=[[a[0].bot+10,'#1a2033',.22],[a[1].bot+10,'#2a2440',.14],[a[2].bot+10,'#c9a467',.16],[h+20]];
    rg.slice(0,3).forEach(function(b,i){ s+='<path d="'+wave(w,rg[i+1][0],b[0],12,1.3+i*.4,i*2)+'" fill="'+b[1]+'" opacity="'+b[2]+'"/>'; });
    var cx=function(t){return w/2+w*0.24*Math.sin(t*Math.PI*2.1+0.7)*(1-t*0.25);}, wd=function(t){return 4+w*0.46*Math.pow(t,1.5);};
    s+='<path d="'+ribbon(cx,wd,0,h)+'" fill="url(#pth)" opacity=".9"/>';
    return s; }
  // C2: four layers of hillside, one per stanza, each lighter than the last
  function C2_path(w,h,el){ var R=rng(65), a=anchors(el), s='';
    var cols=['#2f3a50','#566577','#a9b48a','#e9dea6'], edge=['#3f4c66','#6c7c8c','#bcc59c','#f3e9b8'];
    var pth=[[0,'#353f58'],[a[0].bot,'#45506a'],[a[1].mid,'#6b778c'],[a[2].top,'#c9c6a8'],[a[2].mid,'#efe4c6'],[h,'#fffaea']];
    s+='<defs>'+grad('pth',h,pth)+'<filter id="hs" x="-5%" y="-20%" width="110%" height="140%"><feDropShadow dx="0" dy="-3" stdDeviation="4" flood-color="#000" flood-opacity=".25"/></filter></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="#2d3954"/>';
    var cx=function(t){return w/2+w*0.24*Math.sin(t*Math.PI*2.1+0.7)*(1-t*0.25);}, wd=function(t){return 4+w*0.46*Math.pow(t,1.5);};
    a.forEach(function(v,i){ var top=v.top-(i?26:40); s+='<path d="'+wave(w,h,top,10,1.2+i*.35,i*1.9)+'" fill="'+cols[i]+'" filter="url(#hs)"/><path d="'+wave(w,top+10+12,top,10,1.2+i*.35,i*1.9)+'" fill="'+edge[i]+'" opacity=".6"/>'; });
    s+='<path d="'+ribbon(cx,wd,a[0].top-40,h)+'" fill="url(#pth)" opacity=".75"/>';
    return s; }
  // C3: no landscape — the dark gives way to the page's own parchment, and a trail of stones lights up
  function C3_path(w,h,el){ var R=rng(66), a=anchors(el), s='';
    var sky=[[0,'#2d3954'],[a[0].mid,'#363f5c'],[a[1].mid,'#6e6f88'],[a[2].mid,'#d8c3a8'],[a[3].mid,'#f3e6cb'],[h,'#f7f2e6']];
    var st=[[0,'#3a4563'],[a[0].bot,'#4a5472'],[a[1].mid,'#8b8698'],[a[2].mid,'#e2c48e'],[h,'#d99b40']];
    s+='<defs>'+grad('sky',h,sky)+grad('st',h,st)+'<filter id="gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5"/></filter></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#sky)"/>';
    var cx=function(t){return w/2+w*0.3*Math.sin(t*Math.PI*2.4+0.4);}, stones='', glow='';
    for (var y=14, i=0; y<h-10; y+=16+y/h*10, i++){ var t=y/h, x=cx(t)+(i%2?-1:1)*(5+t*7), rx=5+t*9, ry=2.6+t*4.2;
      rx*=1.25; ry*=0.85; var pts=[], m=6; for (var q=0;q<m;q++){ var an=q/m*Math.PI*2+R()*0.5; pts.push([x+Math.cos(an)*rx*(0.8+R()*0.3), y+Math.sin(an)*ry*(0.8+R()*0.3)]); }
      stones+='<path d="'+line(pts)+' Z" stroke-linejoin="round"/>';
      if (t>0.45) glow+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(rx*1.6)+'" ry="'+f(ry*1.8)+'" opacity="'+f((t-0.45)*0.9)+'"/>'; }
    s+='<g fill="#ffe7a8" filter="url(#gl)">'+glow+'</g><g fill="url(#st)" opacity=".9">'+stones+'</g>';
    return s; }

  /* ================= F · C1's window (backyard, rain kept off the words) + C3's path (big glowing stones) ================= */
  // rectangles around every line of text in the window, so rain can be masked out there
  function textHoles(el){ var box=el.getBoundingClientRect(), out=[];
    el.parentNode.querySelectorAll('.stanza p').forEach(function(p){ var r=document.createRange(); r.selectNodeContents(p);
      Array.prototype.forEach.call(r.getClientRects(),function(c){ if (c.width>2) out.push([c.left-box.left,c.top-box.top,c.width,c.height]); }); });
    return out; }
  function backyard(R,w,h){
    var s='<g filter="url(#b1)">', hz=h*0.70;
    // neighbour's roofline beyond the fence, one warm window
    var nx=w*0.08, nw=Math.min(w*0.42,260);
    s+='<path d="M'+f(nx)+','+f(hz-h*0.06)+' L'+f(nx+nw*0.5)+','+f(hz-h*0.06-nw*0.28)+' L'+f(nx+nw)+','+f(hz-h*0.06)+' Z" fill="#161c2a"/>';
    s+='<rect x="'+f(nx+nw*0.08)+'" y="'+f(hz-h*0.06)+'" width="'+f(nw*0.84)+'" height="'+f(h*0.06+4)+'" fill="#161c2a"/>';
    s+='<rect x="'+f(nx+nw*0.6)+'" y="'+f(hz-h*0.06-nw*0.1)+'" width="14" height="12" fill="#e2a957" opacity=".55"/>';
    // tree on the right
    var tx=w*0.8, tb=hz+6;
    s+='<rect x="'+f(tx-5)+'" y="'+f(tb-h*0.16)+'" width="10" height="'+f(h*0.16)+'" fill="#121722"/>';
    var cr=Math.min(w*0.11,70); for (var i=0;i<16;i++){ var an=R()*Math.PI*2, dd=Math.sqrt(R())*cr; s+='<circle cx="'+f(tx+Math.cos(an)*dd*1.1)+'" cy="'+f(tb-h*0.16-cr*0.6+Math.sin(an)*dd*0.9)+'" r="'+f(cr*(0.35+R()*0.25))+'" fill="#151b28"/>'; }
    // lawn
    s+='<rect x="0" y="'+f(hz)+'" width="'+w+'" height="'+f(h-hz)+'" fill="url(#lawn)"/>';
    // picket fence
    var fy=hz-h*0.045, fh=h*0.06, fs='';
    fs+='<rect x="0" y="'+f(fy+fh*0.25)+'" width="'+w+'" height="4" fill="#2f3a50"/><rect x="0" y="'+f(fy+fh*0.7)+'" width="'+w+'" height="4" fill="#2f3a50"/>';
    for (var x=4;x<w;x+=15) fs+='<path d="M'+x+','+f(fy+fh)+' L'+x+','+f(fy+5)+' L'+(x+4)+','+f(fy)+' L'+(x+8)+','+f(fy+5)+' L'+(x+8)+','+f(fy+fh)+' Z" fill="#38445c"/>';
    s+=fs;
    // small shed on the left of the lawn
    var sx=w*0.06, sw=Math.min(w*0.22,120), sy=hz+h*0.02;
    s+='<path d="M'+f(sx-6)+','+f(sy)+' L'+f(sx+sw/2)+','+f(sy-sw*0.32)+' L'+f(sx+sw+6)+','+f(sy)+' Z" fill="#141a26"/><rect x="'+f(sx)+'" y="'+f(sy)+'" width="'+f(sw)+'" height="'+f(sw*0.55)+'" fill="#1b2231"/>';
    s+='<rect x="'+f(sx+sw*0.38)+'" y="'+f(sy+sw*0.18)+'" width="'+f(sw*0.24)+'" height="'+f(sw*0.37)+'" fill="#111620"/>';
    return s+'</g>';
  }
  function F_win(w,h,el){ var R=rng(71), s='';
    s+='<defs><linearGradient id="nt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121826"/><stop offset=".65" stop-color="#232d45"/><stop offset="1" stop-color="#2d3954"/></linearGradient>'+
      '<linearGradient id="lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a2c"/><stop offset="1" stop-color="#121a1e"/></linearGradient>'+
      '<filter id="b1"><feGaussianBlur stdDeviation="1.3"/></filter><filter id="mb"><feGaussianBlur stdDeviation="0 3"/></filter><filter id="mk"><feGaussianBlur stdDeviation="5"/></filter>'+
      '<mask id="words" maskUnits="userSpaceOnUse" x="0" y="0" width="'+w+'" height="'+h+'"><rect width="'+w+'" height="'+h+'" fill="#fff"/><g fill="#000" filter="url(#mk)">'+
      textHoles(el).map(function(r){return '<rect x="'+f(r[0]-8)+'" y="'+f(r[1]-3)+'" width="'+f(r[2]+16)+'" height="'+f(r[3]+6)+'"/>';}).join('')+'</g></mask></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#nt)"/>'+backyard(R,w,h);
    s+='<g mask="url(#words)"><g filter="url(#mb)">'+rain(R,w,h,Math.round(w*h/900),'#c9d3e6',.16,18,46,.16,1)+'</g>';
    s+=rain(R,w,h,Math.round(w*h/3000),'#e3e9f5',.28,22,50,.16,1.1)+rivulets(R,w,h,7,.35)+'</g>';
    return s+nightFrame(w,h,true); }
  function F_path(w,h,el){ var R=rng(72), a=anchors(el), s='';
    // light blue → light green → light yellow, all about equally light, blending gradually stanza to stanza
    var sky=[[0,'#d3dbe7'],[a[0].mid,'#d6dde8'],[a[1].mid,'#d8e2cf'],[a[2].mid,'#e8dfc5'],[a[3].top,'#ecdfc0'],[a[3].mid,'#f1dfae'],[a[3].bot,'#f3e1b0'],[h,'#f4e6c0']];
    var st=[[0,'#a9b5ca'],[a[0].mid,'#a7b4c8'],[a[1].mid,'#a9bb9c'],[a[2].mid,'#d4b984'],[h,'#d2a965']];
    var box=el.getBoundingClientRect(), holes=[], maxR=w/2;
    el.parentNode.querySelectorAll('.verse-text p').forEach(function(p){ var r=document.createRange(); r.selectNodeContents(p);
      Array.prototype.forEach.call(r.getClientRects(),function(c){ if (c.width>2){ holes.push('<rect x="'+f(c.left-box.left-10)+'" y="'+f(c.top-box.top-2)+'" width="'+f(c.width+20)+'" height="'+f(c.height+4)+'"/>'); maxR=Math.max(maxR,c.right-box.left); } }); });
    s+='<defs>'+grad('sky',h,sky)+grad('st',h,st)+'<filter id="gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter><filter id="mk2"><feGaussianBlur stdDeviation="6"/></filter>'+
      '<mask id="pw" maskUnits="userSpaceOnUse" x="0" y="0" width="'+w+'" height="'+h+'"><rect width="'+w+'" height="'+h+'" fill="#fff"/><g fill="#000" filter="url(#mk2)">'+holes.join('')+'</g></mask></defs>';
    s+='<rect width="'+w+'" height="'+h+'" fill="url(#sky)"/>';
    // the trail leaves the window near the centre, sweeps out to the right of the words, runs down that side, and swings back in at the end
    var margin=w-maxR, rmax=Math.max(30,Math.min(70,margin*0.55+20)), xr=Math.min(w-rmax*0.55, maxR+rmax+14);
    function ease(u){ u=Math.max(0,Math.min(1,u)); return u*u*(3-2*u); }
    var cx=function(t){ var out=0.62+0.38*ease(t/0.2), back=ease((t-0.78)/0.22); return w/2+(xr-w/2)*(out-back*0.55); };
    var stones='', glow='';
    for (var y=24, i=0; y<h+20; i++){ var t=Math.min(1,y/h), k=0.75+0.25*t, rx=rmax*k, ry=rx*0.42, step=ry*2+46;
      var x=cx(t)+(i%2?-1:1)*rx*0.18, pts=[], m=9;
      for (var q=0;q<m;q++){ var an=q/m*Math.PI*2+(R()-.5)*0.3; pts.push([x+Math.cos(an)*rx*(0.84+R()*0.2), y+Math.sin(an)*ry*(0.84+R()*0.2)]); }
      var d='M'+f((pts[0][0]+pts[m-1][0])/2)+','+f((pts[0][1]+pts[m-1][1])/2);
      for (var q=0;q<m;q++){ var p=pts[q], n=pts[(q+1)%m]; d+=' Q'+f(p[0])+','+f(p[1])+' '+f((p[0]+n[0])/2)+','+f((p[1]+n[1])/2); }
      stones+='<path d="'+d+' Z" transform="rotate('+f((R()-.5)*14)+' '+f(x)+' '+f(y)+')"/>';
      if (t>0.4) glow+='<ellipse cx="'+f(x)+'" cy="'+f(y)+'" rx="'+f(rx*1.35)+'" ry="'+f(ry*1.6)+'" opacity="'+f(Math.min(1,(t-0.4)*1.3)*0.45)+'"/>';
      y+=step; }
    s+='<g mask="url(#pw)"><g fill="#f6e4b2" filter="url(#gl)">'+glow+'</g><g fill="url(#st)" opacity=".85">'+stones+'</g></g>';
    return s; }

  var SCENES={a:[A_win,A_path],b:[B_win,B_path],c:[C_win,C_path],d:[D_win,D_path],e:[E_win,E_path],c1:[C1_win,C1_path],c2:[C2_win,C2_path],c3:[C3_win,C3_path],f:[F_win,F_path]};

  function draw(){
    document.querySelectorAll('.scene').forEach(function(el){
      var w=Math.round(el.clientWidth), h=Math.round(el.clientHeight), fn=SCENES[OPT][el.parentNode.classList.contains('win')?0:1];
      el.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+fn(w,h,el)+'</svg>';
    });
  }
  var t; function later(){ clearTimeout(t); t=setTimeout(draw,60); }
  draw();
  if (document.fonts) document.fonts.ready.then(draw);
  window.addEventListener('resize', later);
  if (window.ResizeObserver) document.querySelectorAll('.win,.verses').forEach(function(s){ new ResizeObserver(later).observe(s); });
})();
