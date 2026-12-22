const fs=require("fs");const path=require("path");
const root=process.cwd(),out=path.join(root,"www");
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const file of ["party-games.html","bara-alsalfa.html","guessing.html","charades.html"]){
 if(!fs.existsSync(path.join(root,file)))throw new Error("Missing app page: "+file);
 fs.copyFileSync(path.join(root,file),path.join(out,file));
}
fs.copyFileSync(path.join(root,"party-games.html"),path.join(out,"index.html"));
fs.copyFileSync(path.join(root,"lamma-theme.css"),path.join(out,"lamma-theme.css"));
fs.cpSync(path.join(root,"assets"),path.join(out,"assets"),{recursive:true});
console.log("Lamma web bundle prepared.");
