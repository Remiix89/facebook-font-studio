*,*::before,*::after{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:root{color-scheme:dark;--bg:#0c1222;--surface:#151d33;--well:#090e1b;--line:#27324f;--text:#f3f5fb;--muted:#99a4c2;--accent:#1877f2;--gold:#ffc857;--ok:#35d07f;--danger:#ff7a8a}
html,body{margin:0}
body{min-height:100dvh;background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none;touch-action:manipulation}
button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
[hidden]{display:none!important}
.hdr{position:sticky;top:0;z-index:60;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--bg);border-bottom:1px solid var(--line)}
.brand{display:flex;align-items:center;gap:11px;min-width:0}
.logo{width:42px;height:42px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--accent);font:700 26px Georgia,serif}
.brand h1{margin:0;font:700 19px Georgia,"Times New Roman",serif}
.brand p{margin:2px 0 0;font-size:12px;color:var(--muted)}
#installBtn{padding:9px 16px;border-radius:99px;background:var(--accent);font-weight:700;font-size:13px}
main{max-width:1200px;margin:0 auto;padding:16px 14px calc(110px + env(safe-area-inset-bottom))}
section{margin:0 0 18px}
.input-panel{background:var(--surface);border:1px solid var(--line);border-radius:20px;overflow:hidden}
.input-panel:focus-within{border-color:var(--accent)}
#input{display:block;width:100%;min-height:130px;max-height:380px;resize:vertical;background:none;border:0;outline:0;padding:18px;font:24px/1.4 Georgia,"Times New Roman",serif}
#input::placeholder,#search::placeholder{color:var(--muted)}
.input-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;background:var(--well)}
#counter{font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums}
.input-btns,.toolbar-row{display:flex;flex-wrap:wrap;gap:8px}
.mini-btn{padding:8px 13px;border-radius:99px;font-size:13px;font-weight:600;background:var(--surface);border:1px solid var(--line)}
.frame-panel h3{margin:0 0 8px;font-size:14px;font-weight:600;color:var(--muted)}
.frames,.chips{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:none}
.frame,.chip{flex:none;white-space:nowrap;padding:9px 15px;border-radius:99px;font-size:13.5px;border:1px solid var(--line)}
.frame{border-radius:10px;min-width:64px}
.frame.active{border-color:var(--gold);color:var(--gold);background:#2a2620}
.chip.active{background:var(--text);border-color:var(--text);color:var(--bg);font-weight:700}
.search-wrap{position:relative;margin-bottom:10px}
.search-wrap svg{position:absolute;left:15px;top:50%;transform:translateY(-50%);pointer-events:none}
#search,#sort{background:var(--surface);border:1px solid var(--line);border-radius:12px}
#search{width:100%;padding:13px 14px 13px 42px;font-size:16px}
.chips{margin-bottom:6px}
#sort{flex:1 1 150px;padding:9px 12px;font-size:13.5px}
.actions{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
@media(min-width:860px){.actions{grid-template-columns:repeat(6,1fr)}}
.act-btn{padding:11px 6px;border-radius:12px;font-size:12.5px;font-weight:600;background:var(--surface);border:1px solid var(--line)}
.act-btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
.act-btn.ghost{color:var(--gold)}.act-btn.danger{color:var(--danger)}
.grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
@media(min-width:700px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:1080px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.card{--c:#5b9dff;display:grid;grid-template-columns:1fr auto;grid-template-areas:"text text" "head actions";align-items:center;gap:0 8px;background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden}
.card[data-cat=script]{--c:#ff8fc7}.card[data-cat=gothic]{--c:#b79cff}.card[data-cat=outline]{--c:#4fd8d0}.card[data-cat=decorative]{--c:#ffc857}.card[data-cat=social]{--c:#ff9466}.card[data-cat=effects]{--c:#8fdc6a}
.card-text{grid-area:text;align-self:stretch;min-height:108px;max-height:200px;overflow:auto;display:grid;align-content:safe center;justify-items:center;text-align:center;padding:20px 16px;background:var(--well);border-bottom:2px solid var(--c);font-size:23px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}
.card-text.placeholder{color:var(--muted);font-size:14px}
.card-head{grid-area:head;display:flex;flex-direction:row-reverse;align-items:center;justify-content:flex-end;gap:6px;min-width:0;padding:10px 0 10px 8px}
.card-meta{min-width:0}
.card-name{font-size:13px;font-weight:650;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.card-cat{display:block;font-size:11.5px;color:var(--c);text-transform:capitalize}
.badge{margin-left:6px;padding:1px 5px;border-radius:5px;border:1px solid var(--line);font-size:9px;color:var(--muted)}
.fav-btn{flex:none;width:38px;height:38px;font-size:21px;color:var(--muted)}
.fav-btn.on{color:var(--gold)}
.card-actions{grid-area:actions;display:flex;gap:6px;padding-right:10px}
.copy-btn,.share-btn{height:38px;border-radius:99px;border:1px solid var(--line)}
.copy-btn{min-width:82px;background:var(--accent);border-color:var(--accent);color:#fff;font-size:12.5px;font-weight:700}
.copy-btn.copied{background:var(--ok);border-color:var(--ok);color:#062b17}
.share-btn{width:38px}
.empty{padding:44px 20px;text-align:center;color:var(--muted);line-height:1.6}
.modal{position:fixed;inset:0;z-index:200;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(3,6,14,.8)}
.modal.show{display:flex}
.modal-card{position:relative;width:100%;max-width:560px;max-height:88dvh;overflow:auto;padding:22px;background:var(--surface);border:1px solid var(--line);border-radius:22px}
.modal-card h2{margin:0 36px 4px 0;font:700 20px Georgia,serif}
.sub{margin:0 0 16px;color:var(--muted);font-size:13px}
.modal-close{position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;background:var(--well)}
.tpl-list{display:grid;gap:8px;margin-bottom:14px}
.tpl{padding:12px 14px;border-radius:12px;background:var(--well);border:1px solid var(--line);text-align:left;font-size:14px}
.tpl strong{display:block;color:var(--gold);margin-bottom:3px}
.toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));z-index:300;transform:translate(-50%,20px);opacity:0;pointer-events:none;width:max-content;max-width:90vw;padding:12px 20px;border-radius:99px;background:var(--text);color:var(--bg);font-size:14px;font-weight:650;transition:.2s}
.toast.show{opacity:1;transform:translate(-50%,0)}
.toast.ok{background:var(--ok)}.toast.err{background:var(--danger)}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
