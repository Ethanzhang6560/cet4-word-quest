/* ============================================================
   Pixel monsters — hand-drawn 14x14 sprites
   ============================================================ */
(function(){
  const WR = window.WR = window.WR || {};

  const MAPS = {
    slime: [
      '..............',
      '.....AAAA.....',
      '....AAAAAA....',
      '...AAAAAAAA...',
      '..AAAAAAAAAA..',
      '..AAEAAAAEAA..',
      '.AAAEAAAAEAAA.',
      '.AAAAPAAAPAAA.',
      '.AAAAAAAAAAAA.',
      '.AAAMMMMMMAAA.',
      '..AAAAAAAAAA..',
      '..AA..AA..AA..',
      '...AA....AA...',
      '..............'
    ],
    bat: [
      '..............',
      '..A........A..',
      '.AAA......AAA.',
      '.AAAA.AA.AAAA.',
      'AAAAAABBAAAAAA',
      'AAAAABBBBAAAAA',
      '.AAAEEBBEEAAA.',
      '.AAAEPBBPEAAA.',
      '..AAAAAAAAAA..',
      '...AAMMMMAA...',
      '....AAAAAA....',
      '...A..AA..A...',
      '..............',
      '..............'
    ],
    book: [
      '..............',
      '..AAAAAAAAAA..',
      '.AAAAAAAAAAAA.',
      '.AABBBBBBBBAA.',
      '.AABEEBBEEBAA.',
      '.AABBBBBBBBAA.',
      '.AABMMMMMMBAA.',
      '.AABWMWMWMBAA.',
      '.AABBBBBBBBAA.',
      '.AAAAAAAAAAAA.',
      '..AAAAAAAAAA..',
      '...AA....AA...',
      '..............',
      '..............'
    ],
    golem: [
      '....HH..HH....',
      '...HHHHHHHH...',
      '..AAAAAAAAAA..',
      '.AABBBBBBBBAA.',
      '.AABEBBBBEBAA.',
      '.AABBBMMBBBAA.',
      '.AABBBBBBBBAA.',
      '.AAABBBBBBAAA.',
      '..AAABBBBAAA..',
      '...A.AAAA.A...',
      '..AA.AAAA.AA..',
      '.AA..AAAA..AA.',
      '..............',
      '..............'
    ],
    ghost: [
      '.....AAAA.....',
      '....AAAAAA....',
      '...AAAAAAAA...',
      '..AAAAAAAAAA..',
      '..AAEAAAAEAA..',
      '.AAAEAAAAEAAA.',
      '.AAAPAAAAAPAA.',
      '.AAAAAAAAAAAA.',
      '.AAAMMMMMMAAA.',
      '.AAAAAAAAAAAA.',
      '.AA.AA.AA.AA..',
      '.A..A..A..A...',
      '..............',
      '..............'
    ],
    mask: [
      '..............',
      '...AAAAAAAA...',
      '..AAAAAAAAAA..',
      '.AAAAAAAAAAAA.',
      '.AAEEAAAAEEAA.',
      '.AAEPAAAAEPAA.',
      '.AAAAAAAAAAAA.',
      '.AAAMMMMMMAAA.',
      '..AAAMMMMAAA..',
      '...AAAAAAAA...',
      '....AA..AA....',
      '..............',
      '..............',
      '..............'
    ],
    serpent: [
      '..............',
      '....AAAA......',
      '...AAAAAA.....',
      '..AAA..AAA....',
      '..AA....AA....',
      '...AA..AAA....',
      '....AAAAA.....',
      '...AAAAAA.....',
      '..AAA..AAA....',
      '..AA....AA....',
      '...AA..AAA....',
      '....AAAAA.....',
      '.....AAA......',
      '..............'
    ],
    king: [
      '....H..H..H...',
      '...HHHHHHHH...',
      '...HHHHHHHH...',
      '..AAAAAAAAAA..',
      '.AABBBBBBBBAA.',
      '.AABEBBBBEBAA.',
      '.AABBBMMBBBAA.',
      '.AABBBBBBBBAA.',
      '.AAABBBBBBAAA.',
      '..AAAAAAAAAA..',
      '...AA.AA.AA...',
      '..AA..AA..AA..',
      '..............',
      '..............'
    ]
  };

  const PALETTES = {
    slime:   {A:'#ffce5c', B:'#d29a22', C:'#fff0b5', E:'#ffffff', P:'#251c12', M:'#6b3a12', H:'#ffb020', W:'#ffffff'},
    bat:     {A:'#ff8ac2', B:'#b53d70', C:'#ffd3e7', E:'#ffffff', P:'#2a0b18', M:'#5e1533', H:'#ffce5c', W:'#ffffff'},
    book:    {A:'#a78bfa', B:'#6042b8', C:'#ddd0ff', E:'#ffffff', P:'#1c1238', M:'#2e1a5e', H:'#ffce5c', W:'#f5edd9'},
    golem:   {A:'#ffb020', B:'#a86d00', C:'#ffe4a8', E:'#fff8e0', P:'#2a1a05', M:'#573400', H:'#ffce5c', W:'#fff8e0'},
    ghost:   {A:'#4ee1c1', B:'#1f9c83', C:'#baffef', E:'#ffffff', P:'#08302b', M:'#063a32', H:'#ffce5c', W:'#ffffff'},
    mask:    {A:'#ff6b9d', B:'#b02b58', C:'#ffd0e2', E:'#ffffff', P:'#3a0a1c', M:'#5c102e', H:'#ffce5c', W:'#ffffff'},
    serpent: {A:'#5aa9ff', B:'#2568ad', C:'#c2e0ff', E:'#ffffff', P:'#071d3a', M:'#0a2a5a', H:'#ffce5c', W:'#ffffff'},
    king:    {A:'#ff6b6b', B:'#a82a35', C:'#ffc6c6', E:'#ffffff', P:'#2a080c', M:'#490a12', H:'#ffce5c', W:'#ffffff'}
  };

  const NAME = {
    slime:'史莱姆', bat:'霓虹蝠', book:'书灵', golem:'齿轮傀儡',
    ghost:'雾语幽灵', mask:'面具魅影', serpent:'风暴海蛇', king:'词王'
  };

  const cache = {};

  function monsterSVG(type='slime', opts={}){
    const map = MAPS[type] || MAPS.slime;
    const pal = PALETTES[type] || PALETTES.slime;
    const key = type + ':' + (opts.scale || 1);
    if (cache[key]) return cache[key];
    const cols = Math.max(...map.map(r => r.length));
    const rows = map.length;
    let rects = '';
    for (let y=0; y<rows; y++){
      const row = map[y].padEnd(cols, '.');
      for (let x=0; x<cols; x++){
        const ch = row[x];
        if (ch === '.') continue;
        const fill = pal[ch] || pal.A;
        rects += `<rect x="${x}" y="${y}" width="1.04" height="1.04" fill="${fill}"/>`;
      }
    }
    const svg = `<svg viewBox="0 0 ${cols} ${rows}" shape-rendering="crispEdges" role="img" aria-label="${NAME[type] || '词灵'}">${rects}</svg>`;
    cache[key] = svg;
    return svg;
  }

  WR.MAPS = MAPS;
  WR.PALETTES = PALETTES;
  WR.MONSTER_NAMES = NAME;
  WR.monsterSVG = monsterSVG;
})();
