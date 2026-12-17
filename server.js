import express from 'express';
import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname=path.dirname(fileURLToPath(import.meta.url));
const SQL=await initSqlJs();
const dbPath=path.join(__dirname,'rsvp.db');
const db=fs.existsSync(dbPath)?new SQL.Database(fs.readFileSync(dbPath)):new SQL.Database();
const save=()=>fs.writeFileSync(dbPath,Buffer.from(db.export()));

db.run(`CREATE TABLE IF NOT EXISTS rsvp(
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT NOT NULL,
 attending INTEGER NOT NULL,
 guests INTEGER DEFAULT 1,
 note TEXT,
 created_at TEXT DEFAULT CURRENT_TIMESTAMP
)`);
try{db.run('ALTER TABLE rsvp ADD COLUMN advice TEXT')}catch(e){}

const app=express();
app.use(express.json({limit:'20kb'}));

app.post('/api/rsvp',(req,res)=>{
 const {name,attending,guests,note,advice}=req.body||{};
 if(!name||typeof name!=='string'||!name.trim())return res.status(400).json({error:'name required'});
 db.run('INSERT INTO rsvp(name,attending,guests,note,advice) VALUES(?,?,?,?,?)',[
  name.trim().slice(0,100),attending?1:0,Math.min(Math.max(+guests||1,1),20),
  typeof note==='string'?note.slice(0,500):'',
  typeof advice==='string'?advice.slice(0,200):''
 ]);
 save();
 res.json({ok:true});
});

function authorized(req){
 const expected=process.env.ADMIN_KEY;
 return Boolean(expected)&&req.get('x-admin-key')===expected;
}
app.get('/api/advice',(req,res)=>{
 if(!authorized(req))return res.status(401).json({error:'unauthorized'});
 const result=db.exec(`SELECT id,name,advice,note,created_at FROM rsvp WHERE COALESCE(advice,'')<>'' OR COALESCE(note,'')<>'' ORDER BY id DESC`);
 const rows=result[0]?result[0].values.map(v=>Object.fromEntries(result[0].columns.map((c,i)=>[c,v[i]]))):[];
 res.json(rows);
});
app.get('/api/rsvp',(req,res)=>{
 if(!authorized(req))return res.status(401).json({error:'unauthorized'});
 const result=db.exec('SELECT * FROM rsvp ORDER BY id DESC');
 res.json(result[0]?result[0].values.map(v=>Object.fromEntries(result[0].columns.map((c,i)=>[c,v[i]]))):[]);
});

app.use(express.static(path.join(__dirname,'dist')));
app.get('*',(_,res)=>res.sendFile(path.join(__dirname,'dist','index.html')));
const port=process.env.PORT||3001;
app.listen(port,()=>console.log(`Invite server running on port ${port}`));
