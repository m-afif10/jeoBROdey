'use strict';
// One palette generates every interface role. Game identities are separate.
const Theme = (() => {
 const presets = {
  blue:{name:['Original','الأصلية'],bg:'#080f26',panel:'#10234c',button:'#2359ba',accent:'#ffd447',text:'#ffffff'},
  emerald:{name:['Emerald','زمردية'],bg:'#061b16',panel:'#10372d',button:'#187d59',accent:'#64edaa',text:'#effff6'},
  purple:{name:['Royal Purple','بنفسجية ملكية'],bg:'#160c2a',panel:'#2e1b4c',button:'#7045b5',accent:'#d4a5ff',text:'#faf1ff'},
  crimson:{name:['Crimson','قرمزية'],bg:'#21090f',panel:'#401722',button:'#9f2947',accent:'#ff8f9f',text:'#fff1f4'},
  midnight:{name:['Midnight','منتصف الليل'],bg:'#090a0d',panel:'#181b22',button:'#303641',accent:'#e1e7ee',text:'#f4f5f8'},
  desert:{name:['Desert','صحراوية'],bg:'#2c2015',panel:'#47311e',button:'#926034',accent:'#f2c879',text:'#fff5df'},
  arctic:{name:['Arctic','قطبية'],bg:'#0c202d',panel:'#153b50',button:'#237b9c',accent:'#a3eaff',text:'#eefbff'},
  light:{name:['Light','فاتحة'],bg:'#edf1f7',panel:'#ffffff',button:'#d8e3f3',accent:'#2258a8',text:'#142642'}
 };
 const fields=['bg','panel','button','accent','text'];
 const hex=s=>typeof s==='string'&&/^#[0-9a-f]{6}$/i.test(s);
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
 const mix=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(v*(1-t)+rgb(b)[i]*t).toString(16).padStart(2,'0')).join('');
 const lum=h=>rgb(h).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 function ink(preferred,bg,min=4.5){if(ratio(preferred,bg)>=min)return preferred;const target=ratio('#000000',bg)>ratio('#ffffff',bg)?'#000000':'#ffffff';for(let i=1;i<=100;i++){const c=mix(preferred,target,i/100);if(ratio(c,bg)>=min)return c}return target;}
 function get(p){return presets[p.theme]||p.customThemes?.find(x=>x.id===p.theme)||presets.blue;}
 function palette(p){const {bg,panel,button,accent,text}=p;const dark=lum(bg)<.35;
  const surface=mix(panel,bg,.27),input=mix(panel,bg,.56), raised=mix(panel,bg,.12), buttonAlt=mix(button,panel,.28);
  const tile=mix(button,'#000000',.65), tilePanel=mix(panel,'#000000',lum(panel)>.30?.80:.38);
  const successSurface=mix(panel,'#13864a',.17),dangerSurface=mix(panel,'#bf2040',.22);
  const roles={bg,panel,'gold':ink(accent,panel),'accent':accent,'accent-bg':ink(accent,bg),'text':ink(text,bg),'panel-text':ink(text,panel),'surface-text':ink(text,surface),'input-text':ink(text,input),'raised-text':ink(text,raised),'button':button,'button-text':ink(text,button),'button-alt':buttonAlt,'button-alt-text':ink(text,buttonAlt),'primary-text':ink(text,accent),'surface':surface,'input':input,'raised':raised,'border':mix(panel,ink(text,panel),.38),'muted':ink(mix(text,panel,.28),panel),'muted-bg':ink(mix(text,bg,.28),bg),'glow-bg':mix(bg,button,.34),'tile':tile,'tile-panel':tilePanel,'tile-text':ink(text,tile),'scroll':mix(panel,ink(text,panel),.42),'tooltip':surface,'tooltip-text':ink(text,surface),'success':ink('#39ff88',panel),'success-bg':ink('#39ff88',bg),'warn':ink('#ffd447',panel),'danger':ink('#ff354d',panel),'error-bg':ink('#ff526c',bg),'success-surface':successSurface,'success-text':ink('#39ff88',successSurface),'danger-surface':dangerSurface,'danger-text':ink('#ff526c',dangerSurface),'contrast-bg':'#061021','contrast-text':'#ffffff'};
  roles['studio-primary']=ink(button,bg,3);roles['gold-surface']=ink(accent,surface);roles['muted-surface']=ink(mix(text,surface,.28),surface);roles['switch-knob']=ink(panel,roles.scroll);roles['glow-bg']=ratio(roles.text,roles['glow-bg'])>=4.5&&ratio(roles['accent-bg'],roles['glow-bg'])>=4.5?roles['glow-bg']:bg;
  return {roles,dark,adjusted:[['text',text,roles.text],['panel',text,roles['panel-text']],['button',text,roles['button-text']],['accent',accent,roles.gold],['primary',text,roles['primary-text']]].filter(x=>x[1]!==x[2]).map(x=>x[0])};
 }
 function applyTo(node,p){const v=palette(p);for(const [k,c] of Object.entries(v.roles))node.style.setProperty('--'+k,c);node.style.colorScheme=v.dark?'dark':'light';return v;}
 let current=presets.blue,currentRoles=palette(current).roles;
 function mark(node,type,color){node.style.setProperty('--'+type+'-color',color);if(!hex(color))return;const roles=currentRoles;
  if(type==='team'){node.style.setProperty('--team-ink',ink(color,roles.panel));node.style.setProperty('--award-ink',ink(current.text,color));}
  if(type==='power')node.style.setProperty('--power-ink',ink(color,roles.panel));
  if(type==='column'){const tint=mix(color,roles.accent,.22);node.style.setProperty('--column-heading-ink',ink(current.text,mix(roles.panel,tint,.18)));}
 }
 function apply(p){current=get(p);currentRoles=applyTo(document.documentElement,current).roles;document.querySelectorAll('[style*="--team-color"],[style*="--power-color"],[style*="--column-color"]').forEach(n=>{for(const k of ['team','power','column']){const c=n.style.getPropertyValue('--'+k+'-color').trim();if(c)mark(n,k,c)}});}

 function identity(color,background){return ink(color,background);}
 return {presets,fields,get,palette,applyTo,apply,mark,identity,ratio,ink,mix,hex};
})();
