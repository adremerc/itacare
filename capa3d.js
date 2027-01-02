// Fotos vivas: a Prainha na abertura e o chalé na seção da casa, com profundidade e câmera que segue o mouse e a rolagem.
// Os arquivos *-mapa.png guardam, por ponto da foto: vermelho = distância, verde = mar, azul = céu.
{
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches, local = location.protocol === 'file:';
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform sampler2D foto,mapa;uniform vec2 enq,cam,meio,desvio;uniform float t,zoom,prof;
  void main(){
    vec2 p=.5+desvio+(v-.5)*enq/1.09,c=meio,q=p;
    for(int i=0;i<6;i++){float d=texture2D(mapa,q).r;float s=1.+zoom*(1.1-.5*prof+prof*d);q=c+(p-c)/s-cam*(d-.3);}
    vec4 m=texture2D(mapa,q);float per=clamp((q.y-.385)/.33,0.,1.),mar=smoothstep(.15,.9,m.g);
    vec2 on=vec2(sin(q.y*(520.-330.*per)+q.x*40.-t*1.5),sin(q.y*(610.-380.*per)-q.x*28.+t*2.1))*mar*(.00025+.0011*per);
    vec2 corre=vec2((q.x-.5)*-.012,.03)*mar*(.12+per);
    float a=fract(t*.13),b=fract(t*.13+.5);q.x-=m.b*sin(t*.03)*.012;
    vec3 A=texture2D(foto,q+on-corre*(a-.5)).rgb,B=texture2D(foto,q+on-corre*(b-.5)).rgb;
    gl_FragColor=vec4(mix(A,B,abs(2.*a-1.)),1.);
  }`;
  // aberto com dois cliques (file://) o navegador não deixa ler imagens: usa a cópia embutida
  let embutido; const copia = () => embutido ??= new Promise((ok, erro) => { const t = document.createElement('script'); t.src = 'midia/capa-dados.js'; t.onload = ok; t.onerror = erro; document.head.append(t); });
  const pega = async (u, op) => createImageBitmap(await (await fetch(local ? window.CAPA_DADOS[u] : u)).blob(), op);

  // palco: o bloco que mostra o canvas. zoom(): quanto a câmera entrou. meio: para onde ela vai. foco: que parte da largura fica à vista no celular.
  const vivo = async (palco, nome, { zoom, meio, foco = .5, forca = 1, prof = 1.5, razao = 16 / 9 }) => {
    const tela = palco.querySelector('canvas'), gl = tela.getContext('webgl', { antialias: false, alpha: false }); if (!gl) return;
    try {
      if (local) await copia();
      const [foto, mapa] = await Promise.all([pega(`midia/${nome}.jpg`), pega(`midia/${nome}-mapa.png`, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })]);
      const pr = gl.createProgram();
      for (const [tipo, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
        const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        gl.attachShader(pr, s);
      }
      gl.linkProgram(pr); gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
      [foto, mapa].forEach((im, i) => {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
        for (const [k, w] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, w);
      });
      const u = Object.fromEntries(['enq', 'cam', 't', 'zoom', 'prof', 'meio', 'desvio', 'foto', 'mapa'].map(n => [n, gl.getUniformLocation(pr, n)]));
      gl.uniform1i(u.foto, 0); gl.uniform1i(u.mapa, 1); gl.uniform2f(u.meio, ...meio); gl.uniform1f(u.prof, prof);
      let alvo = [0, 0], cam = [0, 0], ligado = false, visivel = true, folego = 1, antes = 0, lentos = 0, n = 0;
      const mede = () => {
        const w = tela.clientWidth, h = tela.clientHeight; if (!w) return; const r = Math.min(devicePixelRatio || 1, 3, Math.sqrt(2.6e6 / (w * h || 1))) * folego; // nítido como a tela, até onde o aparelho aguenta
        tela.width = w * r; tela.height = h * r; gl.viewport(0, 0, tela.width, tela.height);
        const prop = w / h / razao, lx = Math.min(1, prop), sobra = (1 - lx / 1.09) / 2; gl.uniform2f(u.enq, lx, Math.min(1, 1 / prop)); gl.uniform2f(u.desvio, Math.max(-sobra, Math.min(sobra, foco - .5)), 0);
      };
      mede(); addEventListener('resize', mede);
      addEventListener('pointermove', e => { if (e.pointerType === 'mouse') alvo = [e.clientX / innerWidth - .5, e.clientY / innerHeight - .5]; });
      const quadro = ms => {
        if (!visivel || document.hidden || gl.isContextLost() || document.body.classList.contains('preso')) { ligado = false; return; }
        const t = ms / 1000, dt = ms - antes; antes = ms;
        if (dt < 200 && folego > .5) { n++; if (dt > 30) lentos++; if (n === 60) { if (lentos > 30) { folego *= .75; mede(); } n = lentos = 0; } } // aparelho lento: menos pontos, mesmo movimento
        cam[0] += (alvo[0] + Math.sin(t * .22) * .35 - cam[0]) * .045; cam[1] += (alvo[1] * .6 + Math.sin(t * .17) * .12 - cam[1]) * .045;
        gl.uniform2f(u.cam, cam[0] * .06 * forca, cam[1] * .045 * forca); gl.uniform1f(u.t, t); gl.uniform1f(u.zoom, zoom());
        gl.drawArrays(gl.TRIANGLES, 0, 3); tela.classList.add('vivo'); requestAnimationFrame(quadro);
      };
      const liga = () => { if (!ligado) { ligado = true; requestAnimationFrame(quadro); } };
      new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) liga(); }).observe(palco); document.addEventListener('visibilitychange', liga);
      new MutationObserver(() => { if (!document.body.classList.contains('preso')) liga(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] }); // descansa com uma página aberta por cima
      tela.addEventListener('webglcontextlost', () => { visivel = false; tela.classList.remove('vivo'); tela.style.display = 'none'; });
    } catch (e) { console.warn('Foto parada:', nome, e); }
  };

  if (!parado) {
    const emPe = innerWidth < innerHeight;
    const aoVer = (x, f) => new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); f(); } }).observe(x); // cada foto só carrega quando a aba dela abre
    aoVer(document.querySelector('.capa'), () => vivo(document.querySelector('.capa'), emPe ? 'capa-alta' : 'capa', { ...(emPe && { razao: 1300 / 2160 }), zoom: () => .02 + Math.min(1, scrollY / innerHeight) * .16, meio: [.5, .42] }));
    const chale = document.querySelector('.viva');
    aoVer(chale, () => { const alta = innerWidth < innerHeight; vivo(chale, alta ? 'casa-alta' : 'casa', { ...(alta ? { razao: 9 / 16, meio: [.5, .6], foco: .5 } : { meio: [.45, .6], foco: .5 }), zoom: () => .02 + Math.min(1, scrollY / innerHeight) * .2, forca: .7, prof: .55 }); });
  }
}
