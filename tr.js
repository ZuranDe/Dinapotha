const C={zdh:'ඳ',zd:'ඬ',zg:'ඟ',GN:'ඤ',KN:'ඥ',kh:'ඛ',gh:'ඝ',ch:'ච',Ch:'ඡ',jh:'ඣ',Th:'ථ',th:'ත',Dh:'ඪ',dh:'ධ',ph:'ඵ',bh:'භ',sh:'ශ',Sh:'ෂ',k:'ක',g:'ග',c:'ච',j:'ජ',T:'ඨ',t:'ට',D:'ඩ',d:'ද',N:'ණ',n:'න',p:'ප',b:'බ',B:'ඹ',m:'ම',y:'ය',r:'ර',L:'ළ',l:'ල',w:'ව',v:'ව',s:'ස',h:'හ',f:'ෆ'};
const V={aee:['ඈ','ෑ'],Aa:['ඈ','ෑ'],ae:['ඇ','ැ'],aa:['ආ','ා'],ai:['ඓ','ෛ'],au:['ඖ','ෞ'],ii:['ඊ','ී'],uu:['ඌ','ූ'],ee:['ඒ','ේ'],oo:['ඕ','ෝ'],A:['ඇ','ැ'],a:['අ',''],i:['ඉ','ි'],I:['ඊ','ී'],u:['උ','ු'],U:['ඌ','ූ'],e:['එ','ෙ'],E:['ඒ','ේ'],o:['ඔ','ො'],O:['ඕ','ෝ']};
const W={mage:'මගේ',ape:'අපේ',oyage:'ඔයාගේ',kare:'කරේ',giya:'ගියා',awa:'ආවා',aawa:'ආවා',kewa:'කෑවා',kaewa:'කෑවා',gaththa:'ගත්තා',dunna:'දුන්නා',una:'වුණා',wuna:'වුණා',adayam:'ආදායම්',wiyadam:'වියදම්',viyadam:'වියදම්',office:'ඔෆිස්',bus:'බස්'};
const keys=o=>Object.keys(o).sort((a,b)=>b.length-a.length),CK=keys(C),VK=keys(V);
function word(s){if(Object.hasOwn(W,s))return W[s];let o='',i=0;const find=(l,p)=>l.find(k=>s.startsWith(k,p));
while(i<s.length){let c=find(CK,i),v;if(c){o+=C[c];i+=c.length;if(s[i]==='r'&&find(VK,i+1)){o+='්\u200dර';i++}v=find(VK,i);if(v){o+=V[v][1];i+=v.length}else o+='්'}
else if((v=find(VK,i))){o+=V[v][0];i+=v.length}else if(s[i]==='x'){o+='ං';i++}else o+=s[i++]}return o}
const toSi=t=>t.replace(/[A-Za-z]+/g,word);
