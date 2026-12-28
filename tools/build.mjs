// src/index.html(원본 한 장) → 메뉴별 실제 페이지. 사용: node tools/build.mjs
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import {createRequire} from "node:module";
const {chromium}=createRequire(import.meta.url)("playwright");
const ROOT=path.resolve(import.meta.dirname,".."),SITE="https://patchenglish.co.kr";
const P={
 home:{u:"/",t:"패치잉글리시 | 대전 성인 영어회화 · 월평동 갈마역 5분",d:"대전 월평동 갈마역 도보 5분, 성인 소규모 영어회화 패치잉글리시. 미드와 영화로 배우는 3~6명 대화 중심 수업, 월 2회 외국인 언어교환 모임, 쉐도잉 앱. 무료 OT와 1회 체험 수업."},
 about:{u:"/about/",n:"패치 소개",k:"대전 월평동 영어회화 패치잉글리시",t:"패치 소개 | 대전 월평동 영어회화 패치잉글리시",d:"대전 월평동에서 성인 영어회화를 가르치는 패치잉글리시와 클로드 코치 이야기. 미드와 영화, 사람을 만나는 경험으로 말하는 힘을 키웁니다."},
 class:{u:"/class/",n:"수업·수업료",k:"대전 성인 영어회화 수업과 수업료",t:"대전 성인 영어회화 수업·수업료 | 패치잉글리시",d:"대전 성인 영어회화 소규모 수업 안내. 왕초보부터 OPIc 준비까지 레벨별 3~6명, 주 1회·주 2회 수업료와 할인, 교습비 반환 기준, 자주 묻는 질문."},
 drama:{u:"/drama/",n:"드라마로 배우기",k:"대전 미드 영어회화 수업",t:"대전 미드 영어회화 수업 | 패치잉글리시",d:"프렌즈, 오피스, 모던패밀리, 인턴, 원더로 배우는 대전 미드 영어회화 수업. 듣고 받아쓰고, 배우처럼 따라 말하고, 내 이야기로 말하는 4단계."},
 reviews:{u:"/reviews/",n:"수강 후기",k:"대전 영어회화 패치잉글리시 후기",t:"수강 후기 | 대전 영어회화 패치잉글리시",d:"네이버에 수강생이 직접 남긴 패치잉글리시 후기. 왕초보, 소수정예 수업, 외국인 모임, OPIc 준비 후기를 골라 볼 수 있어요."},
 switch:{u:"/exchange/",n:"S'WITH'CH 언어교환",k:"대전 언어교환 모임 S'WITH'CH",t:"대전 언어교환 모임 S'WITH'CH(스윗치) | 패치잉글리시",d:"대전 월평동에서 월 2회 열리는 외국인 언어교환 모임 S'WITH'CH(스윗치). 수강생이 아니어도 당근 커뮤니티에서 신청하고 참여할 수 있어요."},
 news:{u:"/news/",n:"소식",k:"패치잉글리시 소식 · 대전 영어 프리토킹 패치톡",t:"소식 · 영어 프리토킹 패치톡 | 패치잉글리시 대전",d:"코치와 함께하는 60분 영어 프리토킹 패치톡 시간표와 신청 안내, 패치잉글리시의 요즘 소식."},
 visit:{u:"/visit/",n:"오시는 길",k:"갈마역 영어회화 · 대전 월평동",t:"오시는 길 · 갈마역 영어회화 | 패치잉글리시 대전 월평동",d:"패치잉글리시 오시는 길. 대전 서구 청사서로 11 무지개아파트 상가동 2층 202호, 대전 1호선 갈마역에서 도보 5분, 무료 주차."},
 korean:{u:"/korean/",n:"PATCHKOREAN",k:"Korean classes in Daejeon",t:"Learn Korean in Daejeon with K-dramas | PATCHKOREAN",d:"Korean classes in Daejeon with real K-drama scenes, TOPIK preparation, and a language exchange twice a month. 5 min walk from Galma Station.",l:"en"}
};
const BIZ={"@context":"https://schema.org","@type":["EducationalOrganization","LocalBusiness"],"@id":SITE+"/#patch",name:"패치잉글리시",alternateName:["PATCH English","패치 잉글리시"],url:SITE+"/",image:SITE+"/a/hero3.jpg",logo:SITE+"/a/wordmark.png",description:P.home.d,telephone:"+82-10-5964-1530",priceRange:"월 120,000원~",address:{"@type":"PostalAddress",streetAddress:"청사서로 11 무지개아파트 상가동 2층 202호",addressLocality:"서구",addressRegion:"대전광역시",addressCountry:"KR"},areaServed:"대전광역시",sameAs:["https://blog.naver.com/patchenglish153","https://instagram.com/patchenglishofficial","https://youtube.com/@patchenglish","https://pf.kakao.com/_yGmyG","https://www.daangn.com/kr/local-profile/patch-english-1919833/"]};
const src=fs.readFileSync(ROOT+"/src/index.html","utf8");
const mime={".html":"text/html",".jpg":"image/jpeg",".png":"image/png",".mp4":"video/mp4"};
const srv=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split("?")[0]);if(f==="/__src")return r.writeHead(200,{"content-type":"text/html"}).end(src);f=path.join(ROOT,f);if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory())return r.writeHead(404).end();r.writeHead(200,{"content-type":mime[path.extname(f)]||"application/octet-stream"});fs.createReadStream(f).pipe(r)}).listen(0);
await new Promise(r=>srv.on("listening",r));
const b=await chromium.launch(),pg=await b.newPage();
await pg.route(/fonts\.g|\.mp4/,r=>r.abort());
for(const [k,m] of Object.entries(P)){
 await pg.goto(`http://localhost:${srv.address().port}/__src?${k}#${k}`,{waitUntil:"domcontentloaded"});
 const html=await pg.evaluate(({k,m,P,BIZ,SITE})=>{
  document.querySelectorAll(".page").forEach(e=>{if(e.dataset.page!==k)e.remove()});
  document.body.dataset.solo=k;document.documentElement.lang=m.l||"ko";
  const base=document.createElement("base");base.href="/";document.querySelector("meta[charset]").after(base);
  document.title=m.t;
  const set=(q,a,v)=>document.querySelector(q).setAttribute(a,v);
  set('meta[name="description"]',"content",m.d);set('link[rel="canonical"]',"href",SITE+m.u);
  set('meta[property="og:title"]',"content",m.t);set('meta[property="og:description"]',"content",m.d);set('meta[property="og:url"]',"content",SITE+m.u);
  document.querySelector('meta[name="claude:search"]')?.remove();
  document.querySelectorAll('a[href^="#"]').forEach(a=>{const t=P[a.getAttribute("href").slice(1)];if(t)a.setAttribute("href",t.u)});
  const ld=document.querySelector('script[type="application/ld+json"]');
  const g=[BIZ];if(k!=="home")g.push({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"패치잉글리시",item:SITE+"/"},{"@type":"ListItem",position:2,name:m.n,item:SITE+m.u}]});
  ld.textContent=JSON.stringify(g);
  if(m.k){const h=document.querySelector(".page h2"),n=document.createElement("h1");for(const a of h.attributes)n.setAttribute(a.name,a.value);n.innerHTML=`<span class="kw">${m.k}</span>`+h.innerHTML;h.replaceWith(n)}
  return "<!DOCTYPE html>\n"+document.documentElement.outerHTML+"\n";
 },{k,m,P,BIZ,SITE});
 // 스크립트 안의 내부 링크
 let out=html;for(const [x,t] of Object.entries(P))out=out.replaceAll(`"#${x}"`,`"${t.u}"`);
 const f=path.join(ROOT,m.u,"index.html");fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,out);
 console.log(m.u,out.length);
}
await b.close();srv.close();
const day=new Date().toLocaleDateString("sv-SE",{timeZone:"Asia/Seoul"});
fs.writeFileSync(ROOT+"/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`+Object.values(P).map(m=>`  <url><loc>${SITE}${m.u}</loc><lastmod>${day}</lastmod></url>`).join("\n")+`\n</urlset>\n`);
