<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#eee8dc">
<title>새내기 초청 & 크리스마스 파티</title>
<style>

@import url('https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Black+Han+Sans&family=Nanum+Myeongjo:wght@400;700;800&display=swap');
:root{--paper:#eee5d4;--ink:#211f1a;--muted:#655e52;--line:#282720;--red:#963d32;--green:#263b30;--cream:#f7f0e4}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#cfc6b8;color:var(--ink);font-family:'Gowun Batang',serif}
button,input,select,textarea{font:inherit}
.page{width:min(100%,900px);margin:0 auto;min-height:100vh;background:var(--paper);padding:20px 18px 54px;position:relative;overflow:hidden;box-shadow:0 0 30px #0002}
.paper-grain{position:absolute;inset:0;pointer-events:none;opacity:.18;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.25'/%3E%3C/svg%3E")}
.content{position:relative;z-index:1}
.kicker{font-size:10px;letter-spacing:.2em;text-align:center;margin:8px 0 24px;color:var(--muted)}
.envelope-stage{min-height:calc(100svh - 90px);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.envelope-stage h1{font-family:'Black Han Sans',sans-serif;font-size:clamp(38px,9vw,66px);line-height:1.05;margin:0 0 12px;text-transform:uppercase}
.envelope-stage p{font-size:14px;color:var(--muted);margin:0 0 35px}
.envelope{width:min(92vw,520px);aspect-ratio:1/1;position:relative;cursor:pointer;filter:drop-shadow(0 16px 18px #3b1b1728);perspective:900px;isolation:isolate}
.envelope-photo{display:block;width:100%;height:100%;object-fit:contain;position:relative;z-index:1;transition:filter .9s ease}
/* 초대장 종이는 독립된 가로 직사각형. 열기 전에는 봉투 안쪽 아래에 숨깁니다. */
.letter-paper{position:absolute;z-index:2;width:74%;height:58%;left:13%;top:17%;object-fit:fill;pointer-events:none;transform:translateY(78%);opacity:0;transition:transform 1.25s cubic-bezier(.2,.75,.2,1),opacity .35s ease;clip-path:none}
/* 봉투 앞면을 종이 위에 다시 올려 종이의 아래쪽을 자연스럽게 가립니다. */
.envelope-front{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:3;pointer-events:none}
.letter-copy{position:absolute;z-index:4;opacity:0;left:17%;right:17%;top:22%;height:34%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;color:#38201c;transform:translateY(75%);transition:transform .6s cubic-bezier(.2,.7,.2,1),opacity .6s ease}
.letter-copy .script{font-family:'Gowun Batang',serif;font-style:italic;font-weight:700;font-size:clamp(30px,7vw,54px);line-height:1.05;letter-spacing:-.06em;color:#5a1718}
.letter-copy .subline{font-family:Arial,sans-serif;font-weight:700;font-size:clamp(8px,1.8vw,12px);letter-spacing:.08em;margin-top:10px;color:#2a211d}
.opened .envelope-photo{filter:brightness(1.04)}
.opened .letter-paper{transform:translateY(-3%);opacity:1}
.opened .letter-copy{transform:translateY(-3%);opacity:1;transition-delay:1.25s}
.open-btn{margin-top:26px;border:1px solid var(--ink);background:var(--ink);color:var(--paper);padding:13px 28px;letter-spacing:.08em;cursor:pointer}
.hint{font-size:11px;color:var(--muted);margin-top:13px}
.invitation{display:none;animation:rise .9s ease both}
.invitation.show{display:block}
@keyframes rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
.news-paper{border:2px solid var(--ink);padding:9px;background:rgba(255,255,255,.08);position:relative}
.masthead{display:grid;grid-template-columns:1fr 1.5fr 1fr;align-items:center;text-align:center;border-bottom:4px double var(--ink);padding:7px 2px 9px;font-family:'Nanum Myeongjo',serif;font-weight:800;font-size:clamp(9px,2vw,14px);gap:4px}
.masthead span+span{border-left:1px solid var(--ink);padding-left:5px}
.paper-title{font-family:'Gowun Batang',serif;font-weight:700;font-size:clamp(48px,12vw,100px);line-height:.98;text-align:center;letter-spacing:-.045em;background:var(--green);color:var(--paper);padding:12px 5px 16px;margin:9px 0 10px;text-shadow:2px 2px 0 #0005;position:relative}
.paper-title small{display:block;font-family:'Gowun Batang',serif;font-size:clamp(10px,2vw,15px);letter-spacing:.18em;margin-bottom:7px;color:#e8decb}
.paper-title:after{content:"✦  ✦  ✦";display:block;font-family:serif;font-size:15px;letter-spacing:.7em;margin-top:8px;color:#d9cbb3}
.personal-strip{border:1px solid var(--ink);padding:10px 8px;text-align:center;font-size:14px;font-weight:700;margin-bottom:12px;background:#e5dac7}
.personal-strip strong{font-family:'Gowun Batang',serif;font-weight:700;font-size:18px;color:var(--red)}
.story-grid{display:grid;grid-template-columns:minmax(0,1fr) 150px;gap:10px}
.story-main{min-width:0}
.hero-stamp{height:190px;border:3px double var(--ink);background:var(--green);color:var(--paper);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:15px;position:relative;overflow:hidden}
.hero-stamp:before,.hero-stamp:after{content:"✦  ❧  ✦";font-size:22px;letter-spacing:.35em;color:#d8c6a8}
.hero-stamp .big{font-family:'Black Han Sans';font-size:clamp(26px,6vw,52px);line-height:1.12;margin:10px 0}
.hero-stamp .sub{font-size:12px;letter-spacing:.12em}
.story-headline{font-family:'Gowun Batang',serif;font-weight:700;font-size:clamp(23px,5vw,40px);line-height:1.12;margin:13px 0 9px;color:var(--red);letter-spacing:-.035em}
.story-headline em{font-style:normal;color:var(--green);display:block}
.story-copy{font-family:'Nanum Myeongjo',serif;font-weight:700;font-size:14px;line-height:1.85;margin:0;padding:10px 2px 14px;border-bottom:2px solid var(--ink)}
.side-news{background:var(--green);color:var(--paper);border:3px double var(--ink);display:flex;flex-direction:column;align-items:center;text-align:center;padding:12px 7px;min-height:100%;position:relative}
.side-news .tag{background:var(--red);color:#fff0dc;font-family:'Black Han Sans';padding:7px 8px;transform:rotate(-3deg);font-size:17px;margin:2px 0 14px}
.side-news .vertical{font-family:'Black Han Sans';font-size:clamp(24px,5vw,39px);line-height:1.45;writing-mode:vertical-rl;letter-spacing:.08em}
.side-news .tree{font-size:54px;margin-top:auto;line-height:1.2}
.photo-caption{font-size:10px;letter-spacing:.12em;text-align:center;margin:7px 0 0;color:var(--muted)}
.info-panel{display:grid;grid-template-columns:1fr 1.25fr;border:2px solid var(--ink);margin-top:16px;background:#e6dccb}
.info-left{padding:14px 10px;border-right:1px solid var(--ink);display:flex;flex-direction:column;justify-content:center;text-align:center}
.info-left .label{font-size:11px;letter-spacing:.18em;background:var(--green);color:var(--paper);padding:5px 7px;align-self:center}
.info-left strong{font-family:'Gowun Batang',serif;font-weight:700;font-size:clamp(17px,3.6vw,26px);line-height:1.15;margin-top:10px}
.info-right{padding:13px 11px;display:grid;gap:9px;align-content:center}
.detail{display:grid;grid-template-columns:58px 1fr;gap:8px;font-size:15px;align-items:center}
.detail b{font-family:'Gowun Batang',serif;font-size:15px;font-weight:700;line-height:1.35}
.color-dots{font-family:Arial,sans-serif;font-size:15px;font-weight:700}
.color-dots .red{color:var(--red)}.color-dots .green{color:var(--green)}
.closing-line{display:flex;align-items:center;gap:10px;text-align:center;justify-content:center;font-family:'Nanum Myeongjo',serif;font-weight:800;font-size:14px;margin:16px 0 0}
.closing-line:before,.closing-line:after{content:"";height:1px;background:var(--ink);flex:1}
.publisher{text-align:right;font-size:10px;margin:8px 0 0;color:var(--muted)}
.password{background:var(--ink);color:var(--paper);padding:13px 10px;text-align:center;margin:16px 0 0;font-size:13px;border:3px double #cfc1a9;outline:1px solid var(--ink)}
.password strong{font-family:'Gowun Batang',serif;font-weight:700;font-size:22px;margin-left:8px;letter-spacing:.1em;color:#f2e8d6}
.section{margin:34px 0 0}
.section-head{text-align:center;margin-bottom:18px;border-bottom:3px double var(--ink);padding-bottom:12px}
.section-head .en{font-size:10px;letter-spacing:.24em;color:var(--muted)}
.en-sub{font-family:Arial,sans-serif;font-size:10px;letter-spacing:.14em;color:var(--muted);margin-top:5px}.intro-note{text-align:center;font-size:12px;line-height:1.8;margin:10px 0 0;color:var(--red)}.intro-note span{font-family:Arial,sans-serif;font-size:10px;color:var(--muted)}label small,.detail small{font-family:Arial,sans-serif;font-size:11px;letter-spacing:.06em;color:#514b42;font-weight:500}.section-head h2{font-family:'Gowun Batang',serif;font-weight:700;font-size:26px;margin:5px 0 0}
.card{border:2px solid var(--ink);padding:20px 16px;background:#e8dece;box-shadow:5px 5px 0 #c8bda9}
.field{margin:0 0 17px}
label{display:block;font-size:13px;font-weight:700;margin-bottom:7px}
input,select,textarea{width:100%;border:1px solid #8f8577;background:#f8f2e8;border-radius:0;padding:12px;color:var(--ink);font-size:14px;outline:none}
input:focus,select:focus,textarea:focus{border:2px solid var(--green)}
textarea{min-height:84px;resize:vertical}
.radio-row{display:flex;gap:10px}
.radio-option{flex:1;position:relative}
.radio-option input{position:absolute;opacity:0;width:1px;height:1px}
.radio-option span{display:block;text-align:center;border:1px solid #8f8577;padding:12px 6px;background:#f8f2e8;font-size:14px}
.radio-option input:checked+span{background:var(--green);color:var(--paper);border-color:var(--green)}
.small{font-size:11px;color:var(--muted);line-height:1.7}
.submit{width:100%;border:0;background:var(--red);color:#fff2df;padding:15px;font-family:'Gowun Batang',serif;font-weight:700;font-size:18px;letter-spacing:.08em;cursor:pointer;margin-top:5px;box-shadow:3px 3px 0 var(--ink)}
.submit:disabled{opacity:.5}
#result{display:none;text-align:center;padding:18px;border:1px dashed var(--line);margin-top:16px;font-weight:700;line-height:1.8}
.footer{text-align:center;font-size:11px;color:var(--muted);margin:38px 0 10px;letter-spacing:.08em}
.hidden{display:none!important}
@media(max-width:520px){
 .page{padding:14px 10px 40px}
 .news-paper{padding:6px}
 .story-grid{grid-template-columns:minmax(0,1fr) 92px;gap:6px}
 .hero-stamp{height:150px;padding:8px}
 .side-news{padding:8px 4px}
 .side-news .tag{font-size:13px;padding:5px}
 .side-news .vertical{font-size:24px}
 .side-news .tree{font-size:40px}
 .story-copy{font-size:12px;line-height:1.75}
 .info-panel{grid-template-columns:1fr}
 .info-left{border-right:0;border-bottom:1px solid var(--ink);padding:10px}
 .info-right{padding:12px}
 .detail{font-size:14px;grid-template-columns:54px 1fr}.detail b{font-size:14px}.detail small{font-size:10px}
}
@media(min-width:700px){.page{padding:28px 34px 60px}.news-paper{padding:14px}.hero-stamp{height:245px}.story-copy{font-size:16px}.info-right{padding:18px}.detail{font-size:15px}}


/* Classic engraved invitation banner */
.classic-invitation{--paper:#eee5d4;--ink:#211f1a;--green:#263b30;--red:#963d32;color:var(--ink);margin:0 auto 28px}
.classic-frame{position:relative;display:grid;grid-template-columns:30% 43% 27%;align-items:stretch;min-height:300px;padding:15px 16px;background:#eee5d4 url("data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.13'/%3E%3C/svg%3E");border:7px double var(--ink);outline:1px solid var(--ink);outline-offset:4px;box-shadow:inset 0 0 0 2px #eee5d4}
.classic-frame:before{content:"";position:absolute;inset:5px;border:1px solid #554d41;pointer-events:none}
.classic-illustration{display:flex;align-items:center;justify-content:center;min-width:0;padding:7px 8px 7px 0;border-right:2px dotted #39352e}
.classic-illustration img{display:block;width:100%;height:240px;object-fit:contain;mix-blend-mode:multiply}
.classic-center{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:8px 15px;min-width:0}
.classic-kicker{border:2px solid var(--ink);border-radius:50%;padding:7px 22px;font-family:'Nanum Myeongjo',serif;font-weight:800;font-size:clamp(14px,2vw,20px);letter-spacing:.08em;margin-bottom:13px}
.classic-ribbon{background:var(--ink);color:var(--paper);padding:12px 15px 14px;transform:skew(-4deg);width:100%;box-shadow:2px 3px 0 #8b806e}
.classic-ribbon h1,.classic-ribbon h2{transform:skew(4deg);font-family:'Gowun Batang',serif;font-weight:800;line-height:1.12;margin:0;letter-spacing:-.045em}
.classic-ribbon h1{font-size:clamp(27px,4vw,43px)}
.classic-ribbon h2{font-size:clamp(19px,2.8vw,29px);font-weight:700;margin-top:5px}
.classic-welcome{font-family:'Gowun Batang',serif;font-weight:800;font-size:clamp(21px,3vw,31px);margin:12px 0 3px}
.classic-english{font-family:'Nanum Myeongjo',serif;font-weight:700;font-size:clamp(10px,1.2vw,13px);line-height:1.5;margin:0;color:#494237}
.classic-guest{font-size:12px;margin:9px 0 0;padding-top:7px;border-top:1px solid #7b7163;width:90%}
.classic-guest span{font-weight:800;color:var(--red)}
.classic-details{border-left:2px dotted #39352e;padding:7px 4px 4px 17px;display:flex;flex-direction:column;justify-content:center;gap:13px;position:relative;min-width:0}
.classic-detail{display:grid;grid-template-columns:30px minmax(0,1fr);gap:6px;align-items:start;font-family:'Gowun Batang',serif}
.classic-detail>div{display:flex;flex-direction:column;gap:2px;min-width:0}
.classic-detail b{font-size:15px;font-weight:800}
.classic-detail span:not(.detail-icon){font-size:14px;font-weight:700;line-height:1.35}
.classic-detail strong{font-size:17px;background:var(--ink);color:var(--paper);padding:2px 8px;align-self:flex-start;line-height:1.3}
.classic-detail small{font-family:Arial,sans-serif;font-size:9px;line-height:1.35;letter-spacing:.01em;color:#51483d;overflow-wrap:anywhere}
.detail-icon{font-size:23px;font-weight:800;line-height:1;color:var(--ink);text-align:center}
.classic-dress{font-family:'Gowun Batang',serif!important;font-weight:800!important;white-space:nowrap}.classic-dress .dress-en{font-family:Arial,sans-serif;font-weight:800}
.classic-dress i{font-style:normal;color:var(--red)}
.classic-dress em{font-style:normal;color:var(--green)}
.classic-gift{position:absolute;width:58px;height:88px;object-fit:contain;right:0;bottom:0;mix-blend-mode:multiply;opacity:.92}
.classic-password{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:13px;padding:13px 16px;background:var(--ink);color:var(--paper);border:5px double #e6dccb;outline:1px solid var(--ink);text-align:center;flex-wrap:wrap}
.classic-password>span:first-child{font-family:'Gowun Batang',serif;font-size:clamp(16px,2.5vw,24px);font-weight:800;letter-spacing:.02em}
.classic-password .password-english{font-family:Arial,sans-serif;font-size:9px;letter-spacing:.12em;color:#d8cbb7;border-left:1px solid #c9bda8;padding-left:14px}
.classic-password strong{background:var(--paper);color:var(--ink);border:2px solid #d2c5b1;padding:5px 18px;font-family:'Gowun Batang',serif;font-size:clamp(20px,3vw,30px);font-weight:800;letter-spacing:.08em}
.classic-footer{text-align:center;font-size:10px;letter-spacing:.14em;margin:10px 0 0;color:#62594d}
@media(max-width:650px){
 .classic-frame{grid-template-columns:34% 66%;padding:11px 9px;min-height:0}
 .classic-illustration{grid-row:1;grid-column:1;padding:4px;border-right:1px dotted #39352e}
 .classic-illustration img{height:185px}
 .classic-center{grid-row:1;grid-column:2;padding:5px 8px}
 .classic-kicker{font-size:13px;padding:5px 13px;margin-bottom:9px}
 .classic-ribbon{padding:10px 7px}
 .classic-ribbon h1{font-size:clamp(21px,6vw,32px)}
 .classic-ribbon h2{font-size:clamp(16px,4.4vw,23px)}
 .classic-welcome{font-size:20px;margin-top:9px}
 .classic-english{font-size:9px}
 .classic-guest{font-size:10px;margin-top:6px}
 .classic-details{grid-column:1/-1;grid-row:2;border-left:0;border-top:2px dotted #39352e;padding:12px 4px 6px;display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:7px}
 .classic-detail{grid-template-columns:20px minmax(0,1fr);gap:3px}
 .classic-detail b{font-size:12px}
 .classic-detail span:not(.detail-icon){font-size:11px}
 .classic-detail strong{font-size:12px}
 .classic-detail small{font-size:8px}
 .detail-icon{font-size:17px}
 .classic-gift{display:none}
 .classic-password{gap:8px;padding:10px 7px;margin-top:10px}
 .classic-password>span:first-child{font-size:15px}
 .classic-password .password-english{font-size:8px;padding-left:8px}
 .classic-password strong{font-size:19px;padding:4px 10px}
}
@media(max-width:390px){
 .classic-frame{grid-template-columns:31% 69%;padding:8px 6px}
 .classic-illustration img{height:165px}
 .classic-ribbon h1{font-size:20px}
 .classic-ribbon h2{font-size:15px}
 .classic-welcome{font-size:18px}
 .classic-details{grid-template-columns:1fr;gap:8px}
 .classic-detail{grid-template-columns:24px 1fr}
 .classic-detail>div{display:grid;grid-template-columns:40px 1fr;align-items:center}
 .classic-detail small{grid-column:2}
 .classic-password{flex-direction:column;gap:5px}
 .classic-password .password-english{border:0;padding:0}
}


#opening h1{max-width:760px;font-family:'Gowun Batang',serif;font-weight:800;line-height:1.25;letter-spacing:-.045em;font-size:clamp(30px,7vw,54px);overflow-wrap:anywhere}
#opening p{font-family:'Gowun Batang',serif;font-size:15px;line-height:1.9}
#opening .opening-english{font-family:'Nanum Myeongjo',serif;font-size:12px;letter-spacing:.02em;color:var(--muted)}


.field input,.field textarea{min-height:44px}
.field input::placeholder,.field textarea::placeholder{font-size:12px;line-height:1.55;opacity:.72}
.field textarea{min-height:100px}


.birthday-row{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.birthday-row select{min-width:0}


/* v10 mobile layout fixes */
.birthday-row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.birthday-row select{min-width:0}
@media(max-width:650px){
  .classic-details{
    grid-template-columns:1fr;
    gap:10px;
    padding:13px 7px 8px;
  }
  .classic-detail{
    grid-template-columns:25px minmax(0,1fr);
    gap:7px;
    align-items:start;
  }
  .classic-detail>div{
    display:flex;
    flex-direction:row;
    flex-wrap:wrap;
    align-items:baseline;
    column-gap:8px;
    row-gap:3px;
    min-width:0;
  }
  .classic-detail b{
    flex:0 0 38px;
    font-size:14px;
  }
  .classic-detail span:not(.detail-icon){
    font-size:14px;
    overflow-wrap:anywhere;
  }
  .classic-detail strong{
    display:inline-block;
    white-space:nowrap;
    font-size:14px;
    padding:2px 8px;
  }
  .classic-detail small{
    flex:0 0 100%;
    margin-left:46px;
    font-size:9px;
  }
}
@media(max-width:390px){
  .classic-frame{grid-template-columns:31% 69%;padding:8px 6px}
  .classic-details{grid-template-columns:1fr}
  .classic-detail>div{display:flex;flex-direction:row;align-items:baseline}
  .classic-detail b{flex-basis:38px}
  .classic-detail small{margin-left:46px}
}



/* Targeted fixes: mobile event time + rectangular invitation paper layering */
.classic-detail strong{
  flex:0 0 auto;
  width:max-content;
  max-width:100%;
  white-space:nowrap;
  word-break:keep-all;
}




/* 영문 문구 전체를 직전 버전보다 2px 작게 조정 */
.kicker,
.classic-english,
.classic-detail small,
.classic-password .password-english,
#opening .opening-english,
.section-head .en,
.en-sub,
.intro-note span,
label small,
.detail small,
.photo-caption,
.publisher,
.footer,
.classic-footer,
.classic-dress .dress-en,
.letter-copy .subline,
.radio-option small {
  font-size: calc(1em - 2px) !important;
}
.submit span{font-size:15px!important}

</style>
</head>
<body>
<div class="page">
<div class="paper-grain"></div>
<div class="content">
  <div class="kicker">A SPECIAL INVITATION · YOUTH FELLOWSHIP</div>
  <section class="envelope-stage" id="opening">
    <h1 id="openingGreeting">당신을 초대합니다.</h1>
    <p id="openingSub"><span class="opening-english">A special invitation awaits you.</span></p>
    <div class="envelope" id="envelope" role="button" tabindex="0" aria-label="봉투 열기">
      <img class="envelope-photo" src="assets/envelope-empty.png" alt="종이가 보이지 않는 딥 레드 봉투"><img class="letter-paper" src="assets/invitation-paper-isolated.png" alt="아이보리 직사각형 초대장 종이"><img class="envelope-front" src="assets/envelope-front-pocket.png" alt="봉투 앞면">
      <div class="letter-copy" aria-hidden="true">
        <span class="script">You're Invited</span>
        <span class="subline">KEUNBIT CHURCH YOUTH</span>
      </div>
    </div>
    <button class="open-btn" id="openBtn">초대장을 눌러보세요</button>
    <div class="hint">봉투를 눌러 초대장을 확인하세요</div>
  </section>

  <main class="invitation" id="invitation">
    <article class="classic-invitation">
      <div class="classic-frame">
        <div class="classic-illustration">
          <img src="assets/vintage-couple.jpg" alt="빈티지 판화 스타일로 그린 환영하는 청년들">
        </div>

        <div class="classic-center">
          <div class="classic-kicker">♣ 초 대 고 지 ♣</div>
          <div class="classic-ribbon">
            <h1>새내기 초청잔치</h1>
            <h2>&amp; 예수님 생신파티</h2>
          </div>
          <p class="classic-welcome">오시는 분 대환영!</p>
          <p class="classic-english">Newcomers’ Welcome Party<br>&amp; Jesus’ Birthday Celebration</p>
          <p class="classic-guest"><span id="guestName">초대받은 분</span>님을 초대합니다</p>
        </div>

        <div class="classic-details">
          <div class="classic-detail">
            <span class="detail-icon">▦</span>
            <div><b>일시</b><span>12월 19일 토요일</span><strong>오후 5시~ </strong><small>Saturday, December 19 · 5:00PM</small></div>
          </div>
          <div class="classic-detail">
            <span class="detail-icon">●</span>
            <div><b>장소</b><span>비전홀 &amp; 지하교육관</span><small>Vision Hall &amp; Basement Education Hall</small></div>
          </div>
          <div class="classic-detail">
            <span class="detail-icon">♧</span>
            <div><b>드레스코드</b><span class="classic-dress"><i>●</i> 빨강 <span class="dress-en">RED</span> &nbsp;or&nbsp; <em>●</em> 초록 <span class="dress-en">GREEN</span></span><small>Wear red or green</small></div>
          </div>
          <img class="classic-gift" src="assets/vintage-gift.jpg" alt="빈티지 선물 상자 판화">
        </div>
      </div>

      <div class="classic-password">
        <span>※ 입장 시 암호를 대시오!</span>
        <span class="password-english">ENTRY PASSWORD</span>
        <strong>암호 : 에바다!</strong>
      </div>
      <div class="classic-footer">큰빛교회 아름다운 청년부 · KEUNBIT CHURCH YOUTH</div>
    </article>

    <section class="section">
      <div class="section-head"><div class="en">RSVP · YOUR REPLY</div><h2>참석 여부를 알려주세요</h2><div class="en-sub">PLEASE RSVP</div></div>
      <div class="card">
        <form id="inviteForm">
          <input type="hidden" name="초대받은이름" id="formGuestName">
          <div class="field">
            <label>참석 여부 * <small>ATTENDANCE</small></label>
            <div class="radio-row">
              <label class="radio-option"><input type="radio" name="참석여부" value="참석" required><span>참석할게요<br><small>I’ll be there</small></span></label>
              <label class="radio-option"><input type="radio" name="참석여부" value="불참" required><span>아쉽지만 불참<br><small>Sorry, can’t make it</small></span></label>
            </div>
          </div>
          <div class="field">
            <label for="phone">연락처 * <small>PHONE NUMBER</small></label>
            <input id="phone" name="연락처" type="tel" inputmode="numeric" autocomplete="tel" maxlength="13" placeholder="010-0000-0000" required>
          </div>
          <div class="section-head" style="margin:28px 0 18px"><div class="en">GET TO KNOW YOU</div><h2>나를 소개합니다</h2><p class="intro-note">※ 재치있고 진지한 답변 기대하겠습니다.<br><span>We look forward to your witty and thoughtful answers.</span></p></div>
          <div class="field">
            <label for="introName">이름 * <small>NAME</small></label>
            <input id="introName" name="이름" type="text" placeholder="이름을 입력해 주세요" required>
          </div>
          <div class="field">
            <label for="age">나이 * <small>AGE</small></label>
            <input id="age" name="나이" type="text" placeholder="ex. 서른 즈음에, 예쁜 나이 스물다섯 살" required>
          </div>
          <div class="field">
            <label for="birthday">생일 <small>BIRTHDAY</small></label>
            <div class="birthday-row">
              <select id="birthdayMonth" name="생일월" aria-label="생일 월">
                <option value="">월 선택</option>
                <option value="1">1월</option><option value="2">2월</option>
                <option value="3">3월</option><option value="4">4월</option>
                <option value="5">5월</option><option value="6">6월</option>
                <option value="7">7월</option><option value="8">8월</option>
                <option value="9">9월</option><option value="10">10월</option>
                <option value="11">11월</option><option value="12">12월</option>
              </select>
              <select id="birthdayDay" name="생일일" aria-label="생일 일">
                <option value="">일 선택</option>
                <option value="1">1일</option><option value="2">2일</option><option value="3">3일</option><option value="4">4일</option><option value="5">5일</option><option value="6">6일</option><option value="7">7일</option><option value="8">8일</option><option value="9">9일</option><option value="10">10일</option><option value="11">11일</option><option value="12">12일</option><option value="13">13일</option><option value="14">14일</option><option value="15">15일</option><option value="16">16일</option><option value="17">17일</option><option value="18">18일</option><option value="19">19일</option><option value="20">20일</option><option value="21">21일</option><option value="22">22일</option><option value="23">23일</option><option value="24">24일</option><option value="25">25일</option><option value="26">26일</option><option value="27">27일</option><option value="28">28일</option><option value="29">29일</option><option value="30">30일</option><option value="31">31일</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="position">청년부 내 나의 포지션 <small>MY ROLE IN THE YOUTH GROUP</small></label>
            <input id="position" name="청년부포지션" type="text" placeholder="ex. 비주얼 센터, 입덕 회전문, 큐티(QT)">
          </div>
          <div class="field">
            <label for="mbti">MBTI <small>MBTI</small></label>
            <input id="mbti" name="MBTI" type="text" placeholder="ex. INFJ, CUTE">
          </div>
          <div class="field">
            <label for="hobby">취미 <small>HOBBY</small></label>
            <textarea id="hobby" name="취미" rows="2" placeholder="ex. 넷플릭싱, 지나가는 강아지 귀여워하기, 성공하는 사람들의 공통점 연구"></textarea>
          </div>
          <div class="field">
            <label for="skill">특기 <small>SKILL</small></label>
            <input id="skill" name="특기" type="text" placeholder="ex. 웨이트 트레이닝, 돌줍기, 빨래개기">
          </div>
          <div class="field">
            <label for="talent">장기자랑 <small>SPECIAL TALENT</small></label>
            <input id="talent" name="장기자랑" type="text" placeholder="ex. 큐브 맞추기, 랩으로 주문하기, 수학문제 풀기">
          </div>
          <div class="field">
            <label for="message">한마디 <small>A MESSAGE</small></label>
            <textarea id="message" name="한마디" placeholder="ex. 믿음 소망 사랑 그중에 으뜸은 사랑, 일찍 일어나는 새는 일찍 일하고 일찍 잔다."></textarea>
          </div>
          <p class="small">입력하신 정보는 새내기 초청잔치 준비 및 참석 확인 목적으로만 사용됩니다. 제출 시 정보 수집 및 이용에 동의한 것으로 간주합니다.<br><span>Information will only be used to organize the event and confirm attendance.</span></p>
          <button class="submit" id="submitBtn" type="submit">제출하기</button>
        </form>
        <div id="result" role="status"></div>
      </div>
    </section>
    <div class="footer">WE CAN'T WAIT TO SEE YOU · SEE YOU SOON!</div>
  </main>
</div>
</div>
<iframe name="submitFrame" id="submitFrame" class="hidden"></iframe>
<script>
/* 배포 후 Google Apps Script 웹 앱 URL을 아래에 붙여넣으세요. */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzBFp3A8xahSJCYe6uj82QMUMrVHUSseUecWUXK8URqC2O4DOJ01l1DY-O8J84hnRWpGQ/exec";
const params = new URLSearchParams(location.search);
const invitee = params.get("name") || params.get("to") || "";
const safeName = invitee.trim().slice(0,30);
document.getElementById("guestName").textContent = safeName || "초대받은 분";
const openingGreeting = document.getElementById("openingGreeting");
const openingSub = document.getElementById("openingSub");
if (safeName) {
  openingGreeting.textContent = `${safeName}님을 초대합니다.`;
  openingSub.innerHTML = '<span class="opening-english">A special invitation awaits you.</span>';
} else {
  openingGreeting.textContent = '당신을 초대합니다.';
}
document.getElementById("formGuestName").value = safeName;
document.getElementById("introName").value = safeName;

const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
function openInvitation(){
  if(envelope.classList.contains("opened")) return;
  envelope.classList.add("opened");
  openBtn.disabled = true;
  setTimeout(()=>{
    document.getElementById("opening").style.display="none";
    document.getElementById("invitation").classList.add("show");
    window.scrollTo({top:0,behavior:"smooth"});
  },1550);
}
openBtn.addEventListener("click",openInvitation);
envelope.addEventListener("click",openInvitation);
envelope.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openInvitation();}});

// 전화번호: 숫자만 입력해도 하이픈을 자동으로 삽입합니다.
const phoneInput = document.getElementById("phone");
phoneInput.addEventListener("input", () => {
  let digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
  if (digits.startsWith("02")) {
    if (digits.length > 2 && digits.length <= 6) digits = digits.replace(/(02)(\d+)/, "$1-$2");
    else if (digits.length > 6) digits = digits.replace(/(02)(\d{3,4})(\d{0,4})/, "$1-$2-$3");
  } else if (digits.length > 7) {
    digits = digits.replace(/(\d{3})(\d{3,4})(\d{0,4})/, "$1-$2-$3");
  } else if (digits.length > 3) {
    digits = digits.replace(/(\d{3})(\d+)/, "$1-$2");
  }
  phoneInput.value = digits;
});

const form = document.getElementById("inviteForm");
const frame = document.getElementById("submitFrame");
let waiting = false;
frame.addEventListener("load",()=>{
  if(!waiting) return;
  waiting=false;
  document.getElementById("submitBtn").disabled=false;
  form.classList.add("hidden");
  const result=document.getElementById("result");
  result.style.display="block";
  result.textContent="응답이 접수되었습니다. 함께해 주셔서 감사합니다!";
});
form.addEventListener("submit",e=>{
  e.preventDefault();
  if(GOOGLE_SCRIPT_URL.startsWith("PASTE_")){
    alert("아직 응답 저장소가 연결되지 않았어요. 안내 파일의 Google Apps Script 설정을 먼저 완료해 주세요.");
    return;
  }
  if(waiting) return;
  waiting=true;
  document.getElementById("submitBtn").disabled=true;
  const sendForm=document.createElement("form");
  sendForm.method="POST";
  sendForm.action=GOOGLE_SCRIPT_URL;
  sendForm.target="submitFrame";
[...new FormData(form).entries()].forEach(([name,value])=>{
  [...new FormData(form).entries()].forEach(([name,value])=>{
    const input=document.createElement("input");
    input.type="hidden";input.name=name;input.value=value;sendForm.appendChild(input);
  });
  document.body.appendChild(sendForm);
  sendForm.submit();
  sendForm.remove();
  setTimeout(()=>{
    if(waiting){
      waiting=false;
      document.getElementById("submitBtn").disabled=false;
      alert("제출 결과를 확인하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.");
    }
  },12000);
});
</script>
</body>
</html>
