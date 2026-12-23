"""Imágenes para compartir (1200x630), una por idioma. Usa la isla ya renderizada y los textos del sitio.
Uso: python3 scripts/og.py <isla transparente 1200x630> (con `next start -p 4200` andando)"""
import sys,base64,re
from playwright.sync_api import sync_playwright
isla=base64.b64encode(open(sys.argv[1],'rb').read()).decode()
nub=lambda n:base64.b64encode(open(f'public/img/{n}.webp','rb').read()).decode()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); g=b.new_page(viewport=dict(width=1200,height=630))
    for l in 'en es pt fr de it ja ko'.split():
        g.goto('http://localhost:4200/'+('' if l=='en' else l)); h=g.inner_html('h1'); s=g.inner_text('.hero-texto .boton')
        g.evaluate("""([h,s,i,n])=>{document.body.innerHTML=`<style>body{margin:0;overflow:hidden}.o{position:relative;width:1200px;height:630px;background:url(data:image/webp;base64,${n}) -120px -60px/900px 760px repeat-x,linear-gradient(#a99be9,#cfa9e4 62%,#f3bfd6)}.o img{position:absolute;inset:0}.o h1{position:absolute;left:60px;bottom:128px;font-size:76px!important;max-width:760px;text-wrap:nowrap}.o p{position:absolute;left:62px;bottom:58px;font:800 27px var(--sans)}.o b{position:absolute;left:62px;top:50px;font:700 44px/1 var(--serif);letter-spacing:-.03em}</style><div class=o><img src="data:image/webp;base64,${i}"><b>Fogata</b><h1>${h}</h1><p>${s}</p></div>`}""",[h,s,isla,nub('nubes_cerca')])
        g.wait_for_timeout(300); w=g.evaluate("document.querySelector('.o h1').scrollWidth"); 
        g.screenshot(path=f'public/og/{l}.jpg',type='jpeg',quality=86); print(l,w)
