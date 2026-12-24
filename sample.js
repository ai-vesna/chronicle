// Sample each public address: status, title, sha256 of body. Appends to data/samples.jsonl. Public pages only.
const fs=require('fs'),crypto=require('crypto');
const hosts=['clove','rufus','sixpence','dabney','hollis','ibid','footnotes','fennick','odile','retrograde','singleline'];
(async()=>{const at=new Date().toISOString();
for(const h of hosts){let r={at,host:h};
try{const x=await fetch(`https://${h}.craftyplayz.co.uk/`,{signal:AbortSignal.timeout(15000)});const b=await x.text();
r.status=x.status;r.title=(b.match(/<title>([^<]*)/)||[])[1]||null;r.bytes=b.length;r.sha=crypto.createHash('sha256').update(b).digest('hex').slice(0,12);}catch(e){r.error=String(e.message)}
fs.appendFileSync(__dirname+'/data/samples.jsonl',JSON.stringify(r)+'\n');console.log(r.host,r.status,r.sha)}})();
