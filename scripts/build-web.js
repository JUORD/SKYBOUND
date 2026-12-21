const fs=require("fs");const path=require("path");const sharp=require("sharp");
(async()=>{
 const root=process.cwd(),out=path.join(root,"www");
 fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
 for(const file of ["party-games.html","bara-alsalfa.html","guessing.html","charades.html","index.html"]){
  if(!fs.existsSync(path.join(root,file)))throw new Error("Missing app page: "+file);
  fs.copyFileSync(path.join(root,file),path.join(out,file));
 }
 fs.cpSync(path.join(root,"assets"),path.join(out,"assets"),{recursive:true});
 const svg=fs.readFileSync(path.join(root,"assets/lamma-mark.svg"));
 await sharp(svg).resize(1024,1024).png().toFile(path.join(root,"assets/icon-only.png"));
 const splashSvg=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732" viewBox="0 0 2732 2732"><rect width="2732" height="2732" fill="#111a28"/><image href="data:image/svg+xml;base64,'+svg.toString("base64")+'" x="866" y="866" width="1000" height="1000"/></svg>');
 await sharp(splashSvg).png().toFile(path.join(root,"assets/splash.png"));
 await sharp(splashSvg).modulate({brightness:1.12}).png().toFile(path.join(root,"assets/splash-dark.png"));
 console.log("Web bundle and Android artwork prepared.");
})().catch(e=>{console.error(e);process.exit(1);});