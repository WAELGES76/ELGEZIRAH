(function(){
 const c=window.GES_CLOUD||{};
 if(!/^https:\/\/[^/]+\.supabase\.co$/.test(c.url||'')||!c.anonKey)return;
 const controller=new AbortController();let timer=setTimeout(()=>controller.abort(),5000);
 fetch(c.url+'/rest/v1/site_content?id=eq.main&select=content',{headers:{apikey:c.anonKey,Authorization:'Bearer '+c.anonKey},signal:controller.signal})
 .then(r=>{if(!r.ok)throw Error('offline');return r.json()}).then(rows=>{let cfg=rows?.[0]?.content;if(!cfg||typeof cfg!=='object'||!Array.isArray(cfg.products))return;window.__GES_CONFIG__=cfg;
 function apply(){window.postMessage({type:'GES_PREVIEW_CONFIG',config:cfg},location.origin)}
 if(document.readyState==='complete'){apply();setTimeout(apply,800)}else window.addEventListener('load',()=>{apply();setTimeout(apply,800)},{once:true});
 }).catch(()=>{}).finally(()=>clearTimeout(timer));
})();
