function xlsx(rows){const enc=new TextEncoder,esc=s=>String(s).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const sheet=rows.map(r=>'<row>'+r.map(v=>typeof v==='number'?`<c><v>${v}</v></c>`:`<c t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`).join('')+'</row>').join('');
const ns='http://schemas.openxmlformats.org/',ct='application/vnd.openxmlformats-officedocument.spreadsheetml.';
const rel=(t,to)=>`<Relationships xmlns="${ns}package/2006/relationships"><Relationship Id="r1" Type="${ns}officeDocument/2006/relationships/${t}" Target="${to}"/></Relationships>`;
const files={'[Content_Types].xml':`<Types xmlns="${ns}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${ct}sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="${ct}worksheet+xml"/></Types>`,
'_rels/.rels':rel('officeDocument','xl/workbook.xml'),
'xl/workbook.xml':`<workbook xmlns="${ns}spreadsheetml/2006/main" xmlns:r="${ns}officeDocument/2006/relationships"><sheets><sheet name="Diary" sheetId="1" r:id="r1"/></sheets></workbook>`,
'xl/_rels/workbook.xml.rels':rel('worksheet','worksheets/sheet1.xml'),
'xl/worksheets/sheet1.xml':`<worksheet xmlns="${ns}spreadsheetml/2006/main"><cols><col min="1" max="2" width="14" customWidth="1"/><col min="3" max="3" width="60" customWidth="1"/><col min="4" max="4" width="14" customWidth="1"/></cols><sheetData>${sheet}</sheetData></worksheet>`};
const crc=b=>{let c=-1;for(const x of b){c^=x;for(let k=0;k<8;k++)c=c>>>1^(0xedb88320&-(c&1))}return~c>>>0};
const num=(...a)=>a.flatMap(([v,n])=>Array.from({length:n},(_,i)=>v>>>8*i&255));
const out=[],dir=[];let off=0;
for(const[name,text]of Object.entries(files)){const n=enc.encode(name),d=enc.encode(text),meta=num([20,2],[0,2],[0,2],[0,2],[33,2],[crc(d),4],[d.length,4],[d.length,4],[n.length,2],[0,2]);
const head=new Uint8Array([...num([0x04034b50,4]),...meta]);out.push(head,n,d);
dir.push(new Uint8Array([...num([0x02014b50,4],[20,2]),...meta,...num([0,2],[0,2],[0,2],[0,4],[off,4])]),n);off+=head.length+n.length+d.length}
const size=dir.reduce((a,b)=>a+b.length,0),count=dir.length/2;
return[...out,...dir,new Uint8Array(num([0x06054b50,4],[0,4],[count,2],[count,2],[size,4],[off,4],[0,2]))]}
