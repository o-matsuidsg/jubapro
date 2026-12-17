// Recorta apenas as ilustrações do PNG fornecido. Executar na raiz.
const sharp = require("sharp");
async function crop(file, left, top, width, height, mask) {
  const {data, info} = await sharp("referencias/JubaPro Referencia.png")
    .extract({left, top, width, height}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  for(let i=0;i<data.length;i+=4) {
    const [r,g,b] = data.subarray(i,i+3);
    if(mask(r,g,b)) data[i+3]=0;
  }
  await sharp(data,{raw:info}).toFile("public/images/"+file);
}
Promise.all([
  crop("banho.webp",1570,4000,1310,1400,(r,g,b)=>Math.max(r,g,b)<42 && b>=r && b-r<8),
  crop("pet.webp",1190,6230,545,780,(r,g,b)=>g>r+4 || (r>=248 && g>=243 && b>=239 && r-b<12)),
  crop("pata.png",1100,600,680,600,(r,g)=>g<75),
]);
