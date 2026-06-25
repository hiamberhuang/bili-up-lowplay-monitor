// ==UserScript==
// @name         B站签约UP低播稿件监控
// @namespace    https://github.com/hiamberhuang
// @version      1.0.0
// @description  输入UID，拉取该UP近N条稿件播放量，自动标记低于均值的低播稿件，一键输出「投流申请」表格行（TSV，可直接粘到飞书多维表格）。借当前登录态+wbi签名，纯本地运行不上传。
// @author       Amber Huang
// @match        https://*.bilibili.com/*
// @grant        none
// @license      MIT
// ==/UserScript==
(function () {
  'use strict';

  /* ---------- md5 (Paul Johnston, 紧凑版) ---------- */
  const md5 = (function () {
    function sa(x, y){var l=(x&0xFFFF)+(y&0xFFFF);return((x>>16)+(y>>16)+(l>>16)<<16)|(l&0xFFFF);}
    function rl(n,c){return(n<<c)|(n>>>(32-c));}
    function cm(q,a,b,x,s,t){return sa(rl(sa(sa(a,q),sa(x,t)),s),b);}
    function ff(a,b,c,d,x,s,t){return cm((b&c)|((~b)&d),a,b,x,s,t);}
    function gg(a,b,c,d,x,s,t){return cm((b&d)|(c&(~d)),a,b,x,s,t);}
    function hh(a,b,c,d,x,s,t){return cm(b^c^d,a,b,x,s,t);}
    function ii(a,b,c,d,x,s,t){return cm(c^(b|(~d)),a,b,x,s,t);}
    function co(x,len){x[len>>5]|=0x80<<(len%32);x[(((len+64)>>>9)<<4)+14]=len;var a=1732584193,b=-271733879,c=-1732584194,d=271733878;for(var i=0;i<x.length;i+=16){var oa=a,ob=b,oc=c,od=d;
      a=ff(a,b,c,d,x[i],7,-680876936);d=ff(d,a,b,c,x[i+1],12,-389564586);c=ff(c,d,a,b,x[i+2],17,606105819);b=ff(b,c,d,a,x[i+3],22,-1044525330);
      a=ff(a,b,c,d,x[i+4],7,-176418897);d=ff(d,a,b,c,x[i+5],12,1200080426);c=ff(c,d,a,b,x[i+6],17,-1473231341);b=ff(b,c,d,a,x[i+7],22,-45705983);
      a=ff(a,b,c,d,x[i+8],7,1770035416);d=ff(d,a,b,c,x[i+9],12,-1958414417);c=ff(c,d,a,b,x[i+10],17,-42063);b=ff(b,c,d,a,x[i+11],22,-1990404162);
      a=ff(a,b,c,d,x[i+12],7,1804603682);d=ff(d,a,b,c,x[i+13],12,-40341101);c=ff(c,d,a,b,x[i+14],17,-1502002290);b=ff(b,c,d,a,x[i+15],22,1236535329);
      a=gg(a,b,c,d,x[i+1],5,-165796510);d=gg(d,a,b,c,x[i+6],9,-1069501632);c=gg(c,d,a,b,x[i+11],14,643717713);b=gg(b,c,d,a,x[i],20,-373897302);
      a=gg(a,b,c,d,x[i+5],5,-701558691);d=gg(d,a,b,c,x[i+10],9,38016083);c=gg(c,d,a,b,x[i+15],14,-660478335);b=gg(b,c,d,a,x[i+4],20,-405537848);
      a=gg(a,b,c,d,x[i+9],5,568446438);d=gg(d,a,b,c,x[i+14],9,-1019803690);c=gg(c,d,a,b,x[i+3],14,-187363961);b=gg(b,c,d,a,x[i+8],20,1163531501);
      a=gg(a,b,c,d,x[i+13],5,-1444681467);d=gg(d,a,b,c,x[i+2],9,-51403784);c=gg(c,d,a,b,x[i+7],14,1735328473);b=gg(b,c,d,a,x[i+12],20,-1926607734);
      a=hh(a,b,c,d,x[i+5],4,-378558);d=hh(d,a,b,c,x[i+8],11,-2022574463);c=hh(c,d,a,b,x[i+11],16,1839030562);b=hh(b,c,d,a,x[i+14],23,-35309556);
      a=hh(a,b,c,d,x[i+1],4,-1530992060);d=hh(d,a,b,c,x[i+4],11,1272893353);c=hh(c,d,a,b,x[i+7],16,-155497632);b=hh(b,c,d,a,x[i+10],23,-1094730640);
      a=hh(a,b,c,d,x[i+13],4,681279174);d=hh(d,a,b,c,x[i],11,-358537222);c=hh(c,d,a,b,x[i+3],16,-722521979);b=hh(b,c,d,a,x[i+6],23,76029189);
      a=hh(a,b,c,d,x[i+9],4,-640364487);d=hh(d,a,b,c,x[i+12],11,-421815835);c=hh(c,d,a,b,x[i+15],16,530742520);b=hh(b,c,d,a,x[i+2],23,-995338651);
      a=ii(a,b,c,d,x[i],6,-198630844);d=ii(d,a,b,c,x[i+7],10,1126891415);c=ii(c,d,a,b,x[i+14],15,-1416354905);b=ii(b,c,d,a,x[i+5],21,-57434055);
      a=ii(a,b,c,d,x[i+12],6,1700485571);d=ii(d,a,b,c,x[i+3],10,-1894986606);c=ii(c,d,a,b,x[i+10],15,-1051523);b=ii(b,c,d,a,x[i+1],21,-2054922799);
      a=ii(a,b,c,d,x[i+8],6,1873313359);d=ii(d,a,b,c,x[i+15],10,-30611744);c=ii(c,d,a,b,x[i+6],15,-1560198380);b=ii(b,c,d,a,x[i+13],21,1309151649);
      a=ii(a,b,c,d,x[i+4],6,-145523070);d=ii(d,a,b,c,x[i+11],10,-1120210379);c=ii(c,d,a,b,x[i+2],15,718787259);b=ii(b,c,d,a,x[i+9],21,-343485551);
      a=sa(a,oa);b=sa(b,ob);c=sa(c,oc);d=sa(d,od);}return[a,b,c,d];}
    function s2b(s){var b=[],i;for(i=0;i<s.length*8;i+=8)b[i>>5]|=(s.charCodeAt(i/8)&255)<<(i%32);return b;}
    function b2h(a){var h="0123456789abcdef",s="",i;for(i=0;i<a.length*4;i++)s+=h.charAt((a[i>>2]>>((i%4)*8+4))&0xF)+h.charAt((a[i>>2]>>((i%4)*8))&0xF);return s;}
    return function(s){return b2h(co(s2b(s),s.length*8));};
  })();

  /* ---------- wbi 签名 ---------- */
  const TAB=[46,47,18,2,53,8,23,32,15,50,10,31,58,3,45,35,27,43,5,49,33,9,42,19,29,28,14,39,12,38,41,13,37,48,7,16,24,55,40,61,26,17,0,1,60,51,30,4,22,25,54,21,56,59,6,63,57,62,11,36,20,34,44,52];
  function getKeys(){return fetch('https://api.bilibili.com/x/web-interface/nav',{credentials:'include'}).then(r=>r.json()).then(d=>({img:d.data.wbi_img.img_url.split('/').pop().split('.')[0],sub:d.data.wbi_img.sub_url.split('/').pop().split('.')[0]}));}
  function sign(p,img,sub){var o=img+sub;var mk=TAB.map(n=>o[n]).join('').slice(0,32);p.wts=Math.round(Date.now()/1000);var q=Object.keys(p).sort().map(k=>encodeURIComponent(k)+'='+encodeURIComponent((''+p[k]).replace(/[!'()*]/g,''))).join('&');return q+'&w_rid='+md5(q+mk);}
  async function fetchVids(mid,n){const k=await getKeys();const qs=sign({mid:mid,pn:1,ps:n,order:'pubdate',platform:'web',web_location:1550101},k.img,k.sub);const s=await fetch('https://api.bilibili.com/x/space/wbi/arc/search?'+qs,{credentials:'include',headers:{Referer:'https://space.bilibili.com/'+mid+'/video'}}).then(r=>r.json());if(s.code!==0)throw new Error('接口返回 '+s.code+'：'+s.message);return s.data.list.vlist;}
  const today=()=>{const d=new Date();return d.getFullYear()+'/'+(d.getMonth()+1)+'/'+d.getDate();};
  const wan=v=>(v/10000).toFixed(2)+'万';

  /* ---------- UI ---------- */
  const css=`
  #lpm-fab{position:fixed;right:18px;bottom:18px;z-index:99999;background:#fb7299;color:#fff;border:none;border-radius:22px;padding:9px 16px;font-size:13px;font-weight:600;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.18)}
  #lpm-panel{position:fixed;right:18px;bottom:64px;z-index:99999;width:440px;max-height:72vh;overflow:auto;background:#fff;border:1px solid #e3e5e7;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.18);padding:14px;font-size:13px;color:#18191c;display:none}
  #lpm-panel h3{margin:0 0 10px;font-size:15px}
  #lpm-panel .row{display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap}
  #lpm-panel input{border:1px solid #e3e5e7;border-radius:6px;padding:6px 8px;font-size:13px}
  #lpm-panel button.go{background:#00aeec;color:#fff;border:none;border-radius:6px;padding:7px 14px;cursor:pointer;font-weight:600}
  #lpm-panel button.copy{background:#fb7299;color:#fff;border:none;border-radius:6px;padding:6px 12px;cursor:pointer}
  #lpm-panel .stat{color:#61666d;margin:6px 0}
  #lpm-panel table{width:100%;border-collapse:collapse;font-size:12px}
  #lpm-panel th,#lpm-panel td{border:1px solid #eee;padding:4px 6px;text-align:left}
  #lpm-panel tr.low{background:#fff3f0}
  #lpm-panel .err{color:#e54545;margin:6px 0}
  #lpm-close{float:right;cursor:pointer;color:#999}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  const fab=document.createElement('button');fab.id='lpm-fab';fab.textContent='📉 低播监控';document.body.appendChild(fab);
  const panel=document.createElement('div');panel.id='lpm-panel';panel.innerHTML=`
    <span id="lpm-close">✕</span>
    <h3>📉 签约UP低播稿件监控</h3>
    <div class="row">
      UID <input id="lpm-uid" style="width:130px" placeholder="如 1202350411">
      近 <input id="lpm-n" style="width:48px" value="10"> 条
      <button class="go" id="lpm-go">拉取</button>
    </div>
    <div class="stat" id="lpm-stat"></div>
    <div id="lpm-result"></div>`;
  document.body.appendChild(panel);

  fab.onclick=()=>{panel.style.display=panel.style.display==='none'?'block':'none';};
  panel.querySelector('#lpm-close').onclick=()=>panel.style.display='none';

  let lastTSV='';
  panel.querySelector('#lpm-go').onclick=async()=>{
    const mid=panel.querySelector('#lpm-uid').value.trim().replace(/\D/g,'');
    const n=Math.max(1,Math.min(50,parseInt(panel.querySelector('#lpm-n').value)||10));
    const stat=panel.querySelector('#lpm-stat'),res=panel.querySelector('#lpm-result');
    res.innerHTML='';stat.innerHTML='';
    if(!mid){stat.innerHTML='<span class="err">请输入 UID</span>';return;}
    stat.textContent='拉取中…';
    try{
      const vl=await fetchVids(mid,n);
      if(!vl.length){stat.innerHTML='<span class="err">该 UP 没有公开稿件</span>';return;}
      const name=vl[0].author;
      const avg=Math.round(vl.reduce((a,v)=>a+v.play,0)/vl.length);
      const low=vl.filter(v=>v.play<avg);
      stat.innerHTML=`<b>${name}</b>（UID ${mid}）近 ${vl.length} 条均值 <b>${wan(avg)}</b>，低于均值 <b style="color:#fb7299">${low.length}</b> 条`;
      // 明细表
      let html='<table><thead><tr><th>稿件</th><th>播放</th><th>低播?</th></tr></thead><tbody>';
      vl.forEach(v=>{const isLow=v.play<avg;html+=`<tr class="${isLow?'low':''}"><td title="${v.title}">${v.title.slice(0,16)}</td><td>${wan(v.play)}</td><td>${isLow?'⚠️':''}</td></tr>`;});
      html+='</tbody></table>';
      // 投流申请 TSV（对齐飞书表头）
      const head=['提需日期','提需人','uid','昵称','投流稿件','申请原因','投流渠道','投流预算','备注','是否已投'];
      const rows=low.map(v=>[today(),'',mid,name,v.bvid,`低播：本稿${wan(v.play)} < 近${vl.length}条均值${wan(avg)}`,'','','','否']);
      lastTSV=[head.join('\t'),...rows.map(r=>r.join('\t'))].join('\n');
      html+=`<div class="row" style="margin-top:10px"><button class="copy" id="lpm-copy">📋 复制 ${low.length} 行投流申请（TSV，可直接粘到多维表格）</button></div>`;
      res.innerHTML=html;
      res.querySelector('#lpm-copy').onclick=()=>{navigator.clipboard.writeText(lastTSV).then(()=>{res.querySelector('#lpm-copy').textContent='✅ 已复制，去多维表格粘贴';});};
    }catch(e){stat.innerHTML='<span class="err">出错：'+e.message+'（确认已登录 B 站；-799 是被限频，等几秒重试）</span>';}
  };
})();
