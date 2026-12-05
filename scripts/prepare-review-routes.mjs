import fs from 'node:fs';
const copy=fs.readFileSync('src/content/publicCopy.js','utf8');
const {allWork}=await import('data:text/javascript;base64,'+Buffer.from(copy).toString('base64'));

for(const route of ['resume','about','projects',...allWork.map(work=>'work/'+work.slug)]){
 fs.mkdirSync('build/'+route,{recursive:true});
 fs.copyFileSync('build/index.html','build/'+route+'/index.html');
}
fs.copyFileSync('build/index.html','build/404.html');
if(process.env.PORTFOLIO_PAGES_REVIEW==='1'){
 fs.rmSync('build/CNAME',{force:true});
 fs.writeFileSync('build/robots.txt','User-agent: *\nDisallow: /\n');
 for(const file of ['index.html','404.html',...['resume','about','projects',...allWork.map(work=>'work/'+work.slug)].map(route=>route+'/index.html')]){
  const path='build/'+file;
  fs.writeFileSync(path,fs.readFileSync(path,'utf8').replace('<head>','<head><meta name="robots" content="noindex,nofollow">'));
 }
 fs.writeFileSync('build/.nojekyll','');
}
