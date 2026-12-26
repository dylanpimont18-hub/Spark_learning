/* =========================================================
   Spark Learning – components/batiment3d.js
   Bâtiment de l'accueil en 3D (three.js). Chargé à la demande par batiment.js : la page
   s'affiche d'abord avec le dessin en coupe, qui reste en place si la 3D n'est pas possible.
   ========================================================= */
window.creerScene3D = T => {
  // Couleurs des matériaux de la scène (WebGL ne lit pas les variables CSS).
  const P = { mur: 0xe9dcc9, dalle: 0xb9b4ac, sol: 0xc89f73, isolant: 0xf0b23c, metal: 0xc9d0d6, sombre: 0x3c4650, bois: 0xa8713f, eau: 0x2468e5,
    chaud: 0xdd3527, pv: 0x173a6d, verre: 0x9fd0ec, vert: 0x5c9a55, orange: 0xe06a1c, grue: 0xf2b21d, blanc: 0xffffff, terre: 0x8fb377 };
  const R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  R.shadowMap.autoUpdate = false;   // décor fixe : les ombres sont calculées une seule fois
  const S = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 1, 90);
  const ciel = new T.HemisphereLight(0xffffff, 0xb9c3a8, 1.9), so = new T.DirectionalLight(0xfff1de, 2.6);
  so.position.set(7, 14, 11);
  so.castShadow = true;
  so.shadow.mapSize.set(1536, 1536);
  Object.assign(so.shadow.camera, { left: -10, right: 10, top: 11, bottom: -8, far: 45 });
  so.shadow.bias = -0.0006;
  so.shadow.normalBias = 0.03;
  S.add(ciel, so);

  /* ── Outils de pose : x, z au centre ; y au centre ── */
  const mats = {}, M = (c, o = {}) => mats[c + JSON.stringify(o)] ??= new T.MeshStandardMaterial({ color: c, roughness: 0.85, ...o });
  const trait = new T.LineBasicMaterial({ color: 0x3a3a3a, transparent: true, opacity: 0.25 });
  const zones = {};
  let G = S;
  const mobile = o => { o.userData.mobile = true; return o; };
  const zone = (id, f) => { const g = new T.Group(), avant = G; zones[id] = g; S.add(g); G = g; f(); G = avant; g.position.z = { 3: 0.9, 10: 1.35 }[id] || 0; };
  const pose = (geo, m, x, y, z, net = true) => {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = !m.transparent;
    o.userData.net = net && !m.transparent;
    G.add(o);
    return o;
  };
  const B = (l, h, p, x, y, z, c, o) => pose(new T.BoxGeometry(l, h, p), M(c, o), x, y, z);
  const C = (r, h, x, y, z, c, o, r2 = r) => pose(new T.CylinderGeometry(r2, r, h, 24), M(c, o), x, y, z);
  const tube = (pts, r, c) => {
    const v = pts.map(p => new T.Vector3(...p));
    for (let i = 1; i < v.length; i++) {
      const d = v[i].clone().sub(v[i - 1]), m = pose(new T.CylinderGeometry(r, r, d.length(), 10), M(c, { roughness: 0.5 }), 0, 0, 0, false);
      m.position.copy(v[i]).add(v[i - 1]).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
      pose(new T.SphereGeometry(r * 1.15, 10, 8), M(c, { roughness: 0.5 }), ...v[i].toArray(), false);
    }
    return v;
  };
  const petit = (geo, m) => { const o = mobile(pose(geo, m, 0, 0, 0, false)); o.castShadow = false; return o; };
  const flux = [], gBille = new T.SphereGeometry(0.068, 8, 6), mBille = new T.MeshBasicMaterial({ color: P.blanc });
  const couler = (v, r, vitesse) => {
    let L = 0;
    const seg = v.slice(1).map((b, i) => { const l = b.distanceTo(v[i]); L += l; return [v[i], b, l]; });
    const n = Math.round(L / 0.55);
    for (let i = 0; i < n; i++) {
      const m = petit(gBille, mBille);
      flux.push(t => { let s = (i / n * L + t * vitesse) % L; for (const [a, b, l] of seg) { if (s <= l) { m.position.lerpVectors(a, b, s / l); break; } s -= l; } });
    }
  };
  const helices = [];
  const helice = (x, y, z, r) => {
    const g = mobile(new T.Group()), rot = new T.Group();
    g.position.set(x, y, z);
    const fond = new T.Mesh(new T.CircleGeometry(r, 28), M(0x26303a));
    fond.position.z = -0.03;
    g.add(new T.Mesh(new T.TorusGeometry(r, 0.035, 8, 28), M(P.sombre)), fond, rot);
    for (let i = 0; i < 4; i++) { const p = new T.Mesh(new T.CircleGeometry(r * 0.93, 10, i * Math.PI / 2, 0.75), M(0xaab6c0, { side: T.DoubleSide })); p.position.z = 0.02; rot.add(p); }
    G.add(g);
    helices.push(rot);
  };

  /* ── Décor et équipements ; zone(n) : thème fed-n ── */
  // terrain
    pose(new T.CylinderGeometry(7.6,7.6,.3,72),M(P.terre),.3,-.27,0);
    B(10.2,.14,6.2,.2,-.06,.2,0xcfcac2);
  const arbre=(x,z,s)=>{C(.07*s,.8*s,x,.4*s,z,P.bois);
    pose(new T.IcosahedronGeometry(.55*s,1),M(P.vert,{flatShading:true}),x,1.15*s,z,false)};arbre(5.6,-3,1.3);arbre(4.6,-3.9,1);arbre(-3.2,-4.4,1.2);arbre(6.2,-1.4,.8);
  // structure : x -4…4, z -2…2, 3 niveaux de 2 m
  const H=2;
    for(let n=0;n<4;n++)B(8,.16,4,0,n*H+.08*(n?1:.6),0,n===3||n===0?P.dalle:P.sol);
    B(8,3*H,.14,0,1.5*H+.1,-2.02,P.mur);
    for(let n=0;n<3;n++)for(const x of[-2.6,-.9,3])B(.95,1,.05,x,n*H+1.2,-1.93,P.verre,{emissive:0x3b8fc4,emissiveIntensity:.25,roughness:.2});
    B(.12,3*H,4,4.02,1.5*H+.1,0,P.verre,{transparent:true,opacity:.16,roughness:.1});
    for(let n=0;n<3;n++){B(.1,H-.16,2.6,.95,n*H+1.08,-.7,P.mur)}
    B(8.2,.35,.12,0,3*H+.33,-2.02,P.mur);
  zone(1,()=>{B(.14,3*H+.35,4.08,-4.05,1.5*H+.27,0,P.mur);
    B(.2,3*H+.35,4.08,-4.22,1.5*H+.27,0,P.isolant);
    B(.08,3*H+.35,4.08,-4.36,1.5*H+.27,0,0xb55a3c)});
  // 2 chaufferie
  zone(2,()=>{B(.8,1.15,.6,-3.2,.78,.75,0xf2f4f5);
    B(.5,.22,.03,-3.2,1.08,1.07,P.sombre);
    pose(new T.ConeGeometry(.11,.26,14),M(P.orange,{emissive:P.orange,emissiveIntensity:.9}),-3.2,.62,1.1,false);
    C(.09,.55,-3.2,1.62,.6,P.metal);
    for(let n=0;n<2;n++)for(let i=0;i<8;i++)B(.12,.62,.12,2.35+i*.155,(n+1)*H+.62,1.05,0xf4f4f2)});
  // 3 eau sanitaire
  zone(3,()=>{C(.42,1.05,-1.75,.75,-.3,P.metal);
    pose(new T.SphereGeometry(.42,24,12,0,7,0,1.57),M(P.metal),-1.75,1.27,-.3,false);
    C(.06,.1,-1.75,1.72,-.3,P.eau);
    B(1.35,.42,.66,-3,H+.4,-1.35,P.blanc);
    B(1.15,.05,.46,-3,H+.6,-1.35,P.verre,{roughness:.1});
    tube([[-3.72,H+.6,-1.35],[-3.72,H+1.62,-1.35],[-3.35,H+1.62,-1.35]],.025,P.sombre);
    C(.13,.04,-3.35,H+1.58,-1.35,P.sombre);
    C(.09,.62,-1.6,H+.47,-1.45,P.blanc);
    C(.2,.14,-1.6,H+.84,-1.45,P.blanc,{},.29)});
  const gouttes=[],gGoutte=new T.CylinderGeometry(.012,.012,.13,6);G=zones[3];
    for(let i=0;i<15;i++){const m=petit(gGoutte,M(P.eau,{emissive:P.eau,emissiveIntensity:.4}));m.position.set(-3.35+((i%5)-2)*.05,0,-1.35+(i%3-1)*.05);gouttes.push([m,i/15])}G=S;
  // 4 CTA + gaine
  const Y=3*H+.16;zone(4,()=>{B(2.9,.95,1.25,2.1,Y+.6,-.5,P.metal);
    for(const x of[1.25,1.95])B(.03,.97,1.27,x,Y+.6,-.5,P.sombre);
    B(.55,.8,.05,.98,Y+.6,.14,0x8b98a3);
    B(.45,.8,.05,1.6,Y+.6,.14,P.isolant);
    helice(2.75,Y+.6,.16,.36);
    B(.5,.5,.5,3.1,3*H-.1,.3,P.metal);
    B(2.5,.34,.42,2.35,3*H-.36,.3,P.metal);
    for(const x of[1.6,2.4,3.2])B(.4,.07,.4,x,3*H-.57,.3,0xf5f5f5)});
  const air=[],gAir=new T.SphereGeometry(.035,8,6);G=zones[4];
    for(let i=0;i<18;i++){const m=petit(gAir,new T.MeshBasicMaterial({color:P.eau,transparent:true,opacity:.6}));air.push([m,[1.6,2.4,3.2][i%3],i/18])}G=S;
  // 5 colonnes
  zone(5,()=>{const c=tube([[-2.8,.98,.7],[-2.45,.98,.7],[-2.45,1.8,.7],[1.35,1.8,.35],[1.35,5.4,.35]],.055,P.chaud),f=tube([[1.62,5.2,.35],[1.62,.4,.35],[-2.8,.4,.7]],.055,P.eau);
    couler(c,.068,.9);
    couler(f,.068,.9);
    for(const n of[1,2]){tube([[1.35,n*H+.95,.35],[2.3,n*H+.85,1.05]],.035,P.chaud);
    tube([[1.62,n*H+.4,.35],[2.3,n*H+.4,1.05]],.035,P.eau)}});
  // 6 PAC
  zone(6,()=>{B(1.35,1.15,.62,5.15,.72,.5,0xeceff1);
    for(const x of[4.7,5.6])B(.12,.13,.6,x,.08,.5,P.sombre);
    helice(5,.74,.83,.42);
    B(.22,.8,.03,5.65,.74,.82,P.sombre);
    tube([[4.5,.85,.4],[3.6,.85,.4]],.045,P.orange);
    tube([[4.5,.6,.4],[3.6,.6,.4]],.045,P.eau)});
  // 7 régulation
  zone(7,()=>{B(.72,.5,.06,1.95,H+1.3,-1.9,P.sombre);
    B(.62,.4,.02,1.95,H+1.3,-1.86,0x123a2c,{emissive:0x1b7a55,emissiveIntensity:.7});[.1,.2,.15,.28,.22].forEach((h,i)=>B(.06,h,.02,1.74+i*.105,H+1.14+h/2,-1.84,0x9ff0c8,{emissive:0x9ff0c8,emissiveIntensity:.8}))});
  // 8 éclairage
  zone(8,()=>{for(const x of[-2.9,-1]){C(.012,.35,x,3*H-.25,-.2,P.sombre);
    B(1.1,.08,.26,x,3*H-.45,-.2,0xfff3cf,{emissive:0xffdf8a,emissiveIntensity:1.1})}});
  const lampe=new T.PointLight(0xffd48a,5,5);lampe.position.set(-2,5.2,0);S.add(lampe);
  // 9 photovoltaïque
  zone(9,()=>{for(let i=0;i<3;i++){const g=new T.Group();g.position.set(-3.1+i*1.35,Y+.42,-.1);g.rotation.x=.5;const a=G;G.add(g);G=g;
    B(1.2,.06,1.7,0,0,0,P.pv,{roughness:.25,metalness:.2});
    for(let k=-1;k<2;k++)B(.015,.065,1.7,k*.3,.002,0,P.blanc);
    for(let k=-2;k<3;k++)B(1.2,.065,.015,0,.002,k*.28,P.blanc);G=a;
    for(const d of[-.45,.45])B(.05,.72,.05,-3.1+i*1.35+d,Y+.36,-.75,P.sombre)}});
  // 10 baie
  zone(10,()=>{B(.75,1.5,.6,2.6,.92,-1,0x27313b);
    for(let i=0;i<6;i++){B(.62,.15,.03,2.6,.37+i*.22,-.69,P.metal);
    for(let k=0;k<3;k++)B(.04,.04,.02,2.4+k*.1,.37+i*.22,-.67,k%2?0x39c07a:P.orange,{emissive:k%2?0x39c07a:P.orange,emissiveIntensity:1})}});
  // 11 bureau
  const E=2*H+.16;zone(11,()=>{B(2.1,.07,.95,-2.1,E+.75,.7,P.bois);
    for(const x of[-3.05,-1.15])for(const z of[.32,1.08])B(.06,.72,.06,x,E+.36,z,P.sombre);const f=B(1,.015,.66,-2.35,E+.8,.75,0xf7fbff);f.rotation.y=.12;
    for(const[a,b,x,z]of[[.7,.02,0,-.2],[.02,.4,-.35,0],[.7,.02,0,.2],[.02,.4,.35,0],[.02,.25,.05,.07]]){const l=B(a,.012,b,-2.35+x,E+.812,.75+z,P.eau);}
    B(.75,.48,.04,-1.45,E+1.13,.45,P.sombre);
    B(.68,.41,.01,-1.45,E+1.13,.475,P.verre,{emissive:0x5b9bd0,emissiveIntensity:.5});
    B(.08,.2,.08,-1.45,E+.86,.43,P.sombre);
    B(.5,.08,.5,-2.1,E+.45,-.3,P.orange);
    B(.5,.6,.07,-2.1,E+.8,-.55,P.orange);
    C(.04,.4,-2.1,E+.22,-.3,P.sombre)});
  // 12 grue
  zone(12,()=>{const x=-5.5,z=-1.6,h=8.3;
    for(const a of[-.2,.2])for(const b of[-.2,.2])B(.06,h,.06,x+a,h/2,z+b,P.grue);
    for(let i=0;i<15;i++){for(const b of[-.2,.2]){const d=B(.035,.72,.035,x,.3+i*.6,z+b,P.grue);d.rotation.z=i%2?.6:-.6}}B(.9,.3,.9,x,.14,z,P.dalle);
    B(.5,.5,.5,x+.05,h-.1,z+.4,0xf4f4f4);
    B(4.9,.07,.07,x+1.6,h+.35,z-.14,P.grue);
    B(4.9,.07,.07,x+1.6,h+.35,z+.14,P.grue);
    B(4.9,.07,.07,x+1.6,h+.7,z,P.grue);
    for(let i=0;i<13;i++){const d=B(.03,.46,.03,x-.6+i*.37,h+.52,z,P.grue);d.rotation.z=i%2?.45:-.45}B(.5,.55,.45,x-.55,h+.2,z,P.dalle)});
  const crochet=mobile(new T.Group());zones[12].add(crochet);G=crochet;
    C(.012,1.2,0,-.6,0,P.sombre);
    B(.75,.07,.4,0,-1.25,0,P.bois);
    B(.6,.25,.32,0,-1.08,0,P.isolant);G=S;

  /* ── Regroupement : une forme par zone et par matériau, au lieu de centaines de pièces ── */
  S.updateMatrixWorld(true);
  const regrouper = racine => {
    const lots = new Map(), aretes = [], partis = [];
    (function visite(o) {
      if (o.userData.mobile || (o !== racine && Object.values(zones).includes(o))) return;
      if (o.isMesh) {
        const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
        (lots.get(o.material) || lots.set(o.material, []).get(o.material)).push(g);
        if (o.userData.net) aretes.push(new T.EdgesGeometry(o.geometry, 30).applyMatrix4(o.matrixWorld));
        partis.push(o);
      }
      o.children.slice().forEach(visite);
    })(racine);
    partis.forEach(o => { o.removeFromParent(); o.geometry.dispose(); });
    const fondre = (gs, noms) => {
      const g = new T.BufferGeometry();
      noms.forEach(nom => {
        const a = new Float32Array(gs.reduce((n, x) => n + x.attributes[nom].array.length, 0));
        let i = 0;
        gs.forEach(x => { a.set(x.attributes[nom].array, i); i += x.attributes[nom].array.length; });
        g.setAttribute(nom, new T.BufferAttribute(a, 3));
      });
      return g;
    };
    const g = new T.Group();
    lots.forEach((gs, m) => {
      const o = new T.Mesh(fondre(gs, ['position', 'normal']), racine === S ? m : m.clone());
      o.castShadow = o.receiveShadow = !m.transparent;
      g.add(o);
    });
    if (aretes.length) g.add(new T.LineSegments(fondre(aretes, ['position']), trait));
    S.add(g);
    return g;
  };
  regrouper(S);
  const cibles = Object.entries(zones).map(([n, z]) => { const g = regrouper(z); g.userData.zone = n; return g; });
  R.shadowMap.needsUpdate = true;

  /* ── Repères et vues rapprochées ── */
  const REPERES = { 1: [-4.2, 3.3, 2.05], 2: [-3.2, 1.62, 1.1], 3: [-1.75, 1.6, 1.1], 4: [2.1, 7.5, 0.2], 5: [1.48, 3.75, 0.4], 6: [5.15, 1.7, 0.6],
    7: [1.95, 3.75, -1.85], 8: [-1, 5.55, 0], 9: [-1.75, 7.35, -0.1], 10: [2.6, 1.85, 0.7], 11: [-2.35, 5.05, 0.8], 12: [-5.5, 6.2, -1.4] };
  const VUES = { 1: { az: -0.1, dist: 15 }, 3: { cible: [-2.2, 1.8, 0], dist: 14 }, 4: { cible: [2.1, 6, 0], dist: 14, el: 0.2 }, 5: { cible: [1.6, 2.6, 0.4], dist: 17 }, 7: { cible: [1.95, 2.9, -1.8], dist: 9, az: 0.1 },
    8: { cible: [-1.9, 4.7, 0], dist: 12 }, 9: { cible: [-1.7, 6, 0], dist: 14, el: 0.32 }, 12: { cible: [-4, 6.6, -1.5], dist: 22 } };
  const v = new T.Vector3(), rayon = new T.Raycaster(), pt = new T.Vector2();
  let L = 1, H2 = 1, eclairee = null;

  return {
    toile: R.domElement,
    vueLarge: () => ({ cible: [-0.1, 4.05, 0], dist: L > H2 * 1.2 ? 28 : Math.max(24, 28 / (L / H2)), el: 0.15, az: 0.42 }),
    vueZone: n => { const [x, y, z] = REPERES[n]; return { cible: [x, y - 1.1, z], dist: 13, el: 0.17, az: 0.3, ...VUES[n] }; },
    taille(l, h, ratio) { L = l; H2 = h; R.setPixelRatio(ratio); R.setSize(l, h); cam.aspect = l / h; cam.updateProjectionMatrix(); },
    nuit(oui) { ciel.intensity = oui ? 0.75 : 1.9; so.intensity = oui ? 0.9 : 2.6; lampe.intensity = oui ? 14 : 5; },
    eclairer(n) {
      if (n === eclairee) return;
      eclairee = n;
      cibles.forEach(g => g.children.forEach(o => {
        if (!o.isMesh || !o.material.emissive) return;
        const m = o.material;
        m.userData.repos ??= { c: m.emissive.getHex(), i: m.emissiveIntensity };
        const oui = g.userData.zone === String(n);
        m.emissive.setHex(oui ? P.orange : m.userData.repos.c);
        m.emissiveIntensity = oui ? 0.16 : m.userData.repos.i;
      }));
    },
    toucher(x, y) {
      pt.set(x / L * 2 - 1, 1 - y / H2 * 2);
      rayon.setFromCamera(pt, cam);
      const o = rayon.intersectObjects(cibles, true).find(i => i.object.isMesh);
      return o ? o.object.parent.userData.zone : null;
    },
    /* Dessine l'image et renvoie la position des repères à l'écran. */
    rendre(vue, t) {
      const [cx, cy, cz] = vue.cible, d = vue.dist * Math.cos(vue.el);
      cam.position.set(cx + d * Math.sin(vue.az), cy + vue.dist * Math.sin(vue.el), cz + d * Math.cos(vue.az));
      cam.lookAt(cx, cy, cz);
      flux.forEach(f => f(t));
      helices.forEach(h => { h.rotation.z = -t * 4; });
      gouttes.forEach(([m, k]) => { m.position.y = H + 1.55 - ((k + t * 0.9) % 1) * 0.9; });
      air.forEach(([m, x, k]) => { const s = (k + t * 0.35) % 1; m.position.set(x + Math.sin(k * 40) * 0.12, 3 * H - 0.62 - s * 0.85, 0.3 + Math.cos(k * 30) * 0.12); m.material.opacity = 0.6 * (1 - s); });
      crochet.position.set(-3 + Math.sin(t * 0.35) * 0.5, 8.6, -1.6);
      R.render(S, cam);
      return Object.fromEntries(Object.entries(REPERES).map(([n, p]) => { v.set(...p).project(cam); return [n, [(v.x + 1) / 2 * L, (1 - v.y) / 2 * H2]]; }));
    },
    mesures: () => ({ appels: R.info.render.calls, triangles: R.info.render.triangles })
  };
};
