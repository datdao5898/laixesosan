/* ---------- Âm thanh ---------- */
const snd={ac:null,
  init(){if(this.ac){if(this.ac.state==='suspended')this.ac.resume();return}
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    try{const a=this.ac=new AC();
      this.master=a.createGain();this.master.gain.value=.55;this.master.connect(a.destination);
      this.eg=a.createGain();this.eg.gain.value=0;this.flt=a.createBiquadFilter();this.flt.type='lowpass';this.flt.frequency.value=300;
      this.o1=a.createOscillator();this.o1.type='sawtooth';this.o2=a.createOscillator();this.o2.type='square';
      const g2=a.createGain();g2.gain.value=.55;
      this.o1.connect(this.flt);this.o2.connect(g2);g2.connect(this.flt);this.flt.connect(this.eg);this.eg.connect(this.master);
      this.o1.start();this.o2.start();
      const len=a.sampleRate*.5,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;this.noise=buf;
      /* Tiếng nền khi xe lăn bánh: lốp lăn trên đường, gió, và lốp rít khi trượt. Đoạn ồn dài 3 giây để không nghe thấy nhịp lặp */
      const nb=a.createBuffer(1,a.sampleRate*3,a.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
      const src=a.createBufferSource();src.buffer=nb;src.loop=true;
      const chan=(type,f,q)=>{const b=a.createBiquadFilter(),g=a.createGain();b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;src.connect(b);b.connect(g);g.connect(this.master);return{b,g}};
      this.road=chan('lowpass',200,.5);this.wind=chan('bandpass',650,.6);this.squeal=chan('bandpass',1050,5);this.xe=chan('bandpass',380,.55);src.start();
    }catch(e){this.ac=null}},
  tone(f,t,v=.12,type='sine',f2){if(!this.ac||!opt.sound)return;const a=this.ac,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;if(f2)o.frequency.exponentialRampToValueAtTime(f2,a.currentTime+t);g.gain.setValueAtTime(v,a.currentTime);g.gain.exponentialRampToValueAtTime(.0008,a.currentTime+t);o.connect(g);g.connect(this.master);o.start();o.stop(a.currentTime+t)},
  nz(t,f,q,v){if(!this.ac||!opt.sound)return;const a=this.ac,n=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();n.buffer=this.noise;n.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t);n.connect(b);b.connect(g);g.connect(this.master);n.start();n.stop(a.currentTime+t)},
  tick(f=700){this.tone(f,.05,.1,'square')},
  clunk(){this.tone(130,.09,.28,'triangle',60);this.nz(.05,1200,1,.1)},
  grind(){this.nz(.32,2600,6,.5);this.tone(420,.3,.08,'sawtooth',280)},
  starter(){for(let i=0;i<6;i++)setTimeout(()=>this.tone(95,.075,.2,'sawtooth',70),i*85)},
  thud(){this.tone(75,.3,.45,'sine',32);this.nz(.15,300,1,.25)},
  done(){this.tone(660,.14,.14);setTimeout(()=>this.tone(990,.24,.14),130)},
  update(){if(!this.ac)return;const rpm=s.we*RPM,t=this.ac.currentTime,on=s.engine&&opt.sound;
    const f=Math.max(18,rpm/30);this.o1.frequency.setTargetAtTime(f,t,.02);this.o2.frequency.setTargetAtTime(f/2,t,.02);
    this.flt.frequency.setTargetAtTime(170+rpm*.22+s.gas*500,t,.04);
    this.eg.gain.setTargetAtTime(on?.1+s.gas*.14+Math.min(rpm/6500,1)*.07:0,t,.04);
    if(!this.road)return;
    /* Ngồi trong xe đóng kính nên tiếng lốp và gió nhỏ, đục hơn; ra khỏi đường thì lốp lạo xạo to hơn */
    const v=opt.sound&&!paused()?Math.abs(s.v):0,ins=opt.view==='cab'?.7:1,rough=s.offroad?1.8:1;
    this.road.b.frequency.setTargetAtTime((300+v*60)*ins*(s.offroad?1.5:1),t,.08);
    this.road.g.gain.setTargetAtTime(Math.pow(Math.min(v/17,1),.9)*.75*ins*rough,t,.08);
    this.wind.g.gain.setTargetAtTime(Math.pow(clamp((v-5)/17,0,1),2)*.2*ins,t,.15);
    if(this.xe)this.xe.g.gain.setTargetAtTime(opt.sound&&!paused()&&curMap==='pho'?Math.min(XC.on*.42,.55)*ins:0,t,.12);
    this.squeal.g.gain.setTargetAtTime(v>.1&&s.skid?.75*ins:0,t,.03);}
};
document.addEventListener('visibilitychange',()=>{if(snd.ac){document.hidden?snd.ac.suspend():snd.ac.resume()}});
