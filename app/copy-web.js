// 把网页文件复制到 www/，供 iOS App 打包使用
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..'),out=path.join(__dirname,'www');
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const f of ['index.html','manifest.json','icons','audio'])fs.cpSync(path.join(root,f),path.join(out,f),{recursive:true});
console.log('web files copied to app/www');
