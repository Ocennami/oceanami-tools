'use strict';
const $=id=>document.getElementById(id);
const tools={
 subtitles:['Shift SRT subtitles','Move all cues by a fixed number of milliseconds. Use +12000 for a 12-second delay.','.srt','<label>Offset in milliseconds<input id="offset" type="number" value="12000" step="1" required></label>','One basic UTF-8 SRT up to 2 MB. Negative times or invalid timing lines stop the export. This does not correct drifting audio.','Need WebVTT conversion or overlap repair?','Subtitle Cleaner Pro · $5','5ee0ec805b'],
 images:['Resize an image','Fit one image inside a maximum edge length while keeping its proportions.','image/jpeg,image/png,image/webp','<label>Longest edge in pixels<input type="number" min="1" max="8192" id="edge" value="800" required></label><label>Output<select id="format"><option>WebP</option><option>PNG</option><option>JPEG</option></select></label>','One still JPEG, PNG or WebP up to 12 MB and 24 MP. No enlargement. JPEG uses white behind transparent pixels. Metadata and animation are lost.','Need up to 50 images in one ZIP?','Batch Image Toolkit · $7','9a0f71d363'],
 tables:['Remove duplicate CSV rows','Keep the header and first copy of each row. Trim spaces around each field.','.csv','<label><input style="display:inline" type="checkbox" id="lower"> Ignore case when comparing rows</label>','One UTF-8 comma-separated file up to 2 MB. Quoted commas and doubled quotes are supported. Blank lines are skipped. All rows must have the same width. Values beginning with formula characters stay unchanged. Import IDs as text.','Need to merge plain XLSX files by header?','Excel Cleaner · $10','24551e5f99']
};
let mode,file,url,version=0;
function clearResult(){
 version++;if(url)URL.revokeObjectURL(url);
 $('save').hidden=$('photo').hidden=true;$('preview').textContent='';
 $('status').textContent=file?file.name+' ready.':'Pick a file to get started.';
}
function switchTool(){
 mode=Object.hasOwn(tools,location.hash.slice(1))?location.hash.slice(1):'subtitles';
 const [title,hint,accept,controls,info,more,shop,id]=tools[mode];
 for(const key of ['title','hint','info','more','shop'])$(key).textContent=({title,hint,info,more,shop})[key];
 $('shop').href='https://ko-fi.com/s/'+id;
 $('controls').innerHTML=controls;$('file').accept=accept;$('file').value='';file=null;clearResult();
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+mode));
}
function fail(reason){throw Error(reason)}
function shift(text){
 const delta=$('offset').valueAsNumber;
 if(!Number.isSafeInteger(delta))fail('Enter a whole number of milliseconds.');
 let count=0;
 const stamp=t=>{
 const [h,m,s,f]=t.split(/[:,]/).map(Number);
 const x=((h*60+m)*60+s)*1000+f+delta;
 if(m>=60||s>=60||x<0||x>=360000000)fail('Check the offset and time range (00 to 99 hours).');
 const pad=n=>String(Math.floor(n)).padStart(2,'0');
 return [x,pad(x/3600000)+':'+pad(x/60000%60)+':'+pad(x/1000%60)+','+String(x%1000).padStart(3,'0')];
 };
 const result=text.split(/\r?\n/).map(line=>{
 if(!line.includes('-->'))return line;
 const match=line.match(/^\s*(\d\d:\d\d:\d\d,\d{3})\s*-->\s*(\d\d:\d\d:\d\d,\d{3})\s*$/);
 if(!match)fail('Expected plain SRT timestamps with commas.');
 const a=stamp(match[1]),b=stamp(match[2]);if(a[0]>=b[0])fail('A cue ends before or at its start.');
 count++;return a[1]+' --> '+b[1];
 }).join('\r\n');
 if(!count)fail('No SRT cues found.');
 return [result,count+' cues shifted by '+delta+' ms.','shifted.srt'];
}
function clean(text){
 let row=[],v='',quoted=false,closed=false,rows=[],seen=new Set(),removed=0;
 const lower=$('lower').checked;
 for(let i=0;i<=text.length;i++){
 const c=text[i]??'\n';
 if(quoted){
 if(c!=='"')v+=c;
 else if(text[i+1]==='"'){v+='"';i++}
 else{quoted=false;closed=true}
 }else if(c===','||c==='\n'||c==='\r'){
 if(c!==','&&!row.length&&!v&&!closed)continue;
 row.push(v.trim());v='';closed=false;
 if(c===',')continue;
 if(rows.length&&row.length!==rows[0].length)fail('Check column counts and comma delimiters.');
 const key=JSON.stringify(lower?row.map(x=>x.toLowerCase()):row);
 if(!rows.length)rows.push(row);
 else if(seen.has(key))removed++;
 else{seen.add(key);rows.push(row)}
 row=[];
 }else if(c==='"'&&!v&&!closed)quoted=true;
 else if(closed||c==='"')fail('Check CSV quotation marks.');
 else v+=c;
 }
 if(quoted||rows.length<2)fail('Use a header and at least one complete data row.');
 return [rows.map(r=>r.map(x=>'"'+x.replaceAll('"','""')+'"').join(',')).join('\r\n'),'Duplicates removed · '+removed+' / '+(rows.length-1)+' rows kept.','clean.csv'];
}
async function run(){
 clearResult();const id=version;
 try{
 if(!file)fail('Choose a file or try the sample.');
 const image=mode==='images';
 if(file.size>(image?12:2)*1000000)fail('File too large. See limits below.');
 let blob,msg,name,out='';
 if(image){
 const edge=$('edge').valueAsNumber,format=$('format').value.toLowerCase();
 if(!Number.isInteger(edge)||edge<1||edge>8192)fail('Choose an edge between 1 and 8192 px.');
 if(!['image/jpeg','image/webp','image/png'].includes(file.type))fail('Use JPEG, PNG or WebP.');
 const im=await createImageBitmap(file);
 if(im.width*im.height>24000000){im.close();fail('Image exceeds 24 MP.')}
 const scale=Math.min(1,edge/Math.max(im.width,im.height)),c=document.createElement('canvas');
 c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));
 const ctx=c.getContext('2d');if(format==='jpeg'){ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height)}
 ctx.drawImage(im,0,0,c.width,c.height);im.close();
 blob=await new Promise(resolve=>c.toBlob(resolve,'image/'+format,.85));
 if(!blob||blob.type!=='image/'+format)fail('Format unavailable. Try PNG.');
 name='resized.'+format;msg=c.width+' × '+c.height+' px · '+Math.ceil(blob.size/1000)+' KB';
 }else{
 const convert=mode==='tables'?clean:shift;
 const txt=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
 if(txt.includes('\0'))fail('Please use UTF-8 text.');
 [out,msg,name]=convert(txt);blob=new Blob([out],{type:'text/plain;charset=utf-8'});
 }
 if(id!==version)return;
 url=URL.createObjectURL(blob);$('save').href=url;$('save').download=name;$('save').hidden=false;
 if(image){$('photo').src=url;$('photo').hidden=false}
 $('preview').textContent=out.slice(0,800);$('status').textContent=msg;
 }catch(e){if(version===id)$('status').textContent=e.message}
}
$('sample').onclick=()=>{
 $('file').value='';
 if(mode==='images'){
 const id=++version,c=document.createElement('canvas');c.width=1200;c.height=720;
 const g=c.getContext('2d');g.fillStyle='#29b8a6';g.fillRect(0,0,1200,720);g.fillStyle='#ffde85';g.beginPath();g.arc(800,280,156,0,7);g.fill();
 for(let j=0;j<3;j++){g.fillStyle=['#277580','#205063','#15334b'][j];g.beginPath();g.moveTo(0,720);for(let i=0;i<=1200;i++)g.lineTo(i,390+j*95+64*Math.sin(i/166+j*2));g.lineTo(1200,720);g.fill()}
 c.toBlob(b=>{if(id===version){file=new File([b],'sample.png',{type:'image/png'});run()}});return;
 }
 file=mode==='tables'?new File(['ID,City\n001, Tokyo\n002,Paris\n001,Tokyo'],'sample.csv'):new File(['1\n00:00:01,000 --> 00:00:03,000\nGood morning!\n\n2\n00:00:04,000 --> 00:00:06,000\nReady to go?'],'sample.srt');run();
};
$('file').onchange=e=>{file=e.target.files[0];clearResult()};
$('controls').oninput=clearResult;$('run').onclick=run;window.onhashchange=switchTool;switchTool();
