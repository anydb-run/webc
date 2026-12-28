import { BOARD_MS } from './rules.js'

const MINT_SECONDS = 35,
  FLASH_SECONDS = 5,
  FADE_SECONDS = 0.2,
  FLASH_START = FLASH_SECONDS + FADE_SECONDS

// Slim crystal pill gauge aligned to the frameless countdown label.
// Shifts smoothly from ice blue through crystal mint to amber yellow at 25 s
// and crimson red at 15 s; the final 5 s flash, breathe and sweep an inner highlight bar.
export default /* wgsl */ `
fn countdown(pos:vec2f,t:f32) -> vec3f {
  let hud = scene.timer;
  let begin = 65.+hud.x;
  let cy = timerTop+hud.y;
  let baseY = min(hud.y*.92,18.5);
  if(pos.x<begin-16. || pos.x>976. || abs(pos.y-cy)>baseY*1.25+13.) { return space(pos,t); }
  let crit = 1.-smoothstep(${FLASH_SECONDS - FADE_SECONDS},${FLASH_START},hud.z);
  let breath = crit*sin(t*9.5);
  let blink = .5+.5*sin(t*15.7);
  let barY = baseY*(1.+.22*breath);
  let padX = 5.*breath;
  let left = begin-padX;
  let span = 960.-begin+2.*padX;
  let extent = vec2f(span*.5,barY);
  let p = vec2f(pos.x-(begin+960.)*.5,pos.y-cy);
  let r = min(extent.x,extent.y);
  let off = p-clamp(p,r-extent,extent-r);
  let g = lens(pos,off,r,t);
  if(g.cover<=0.) {
    let outDist = length(off)-r;
    let aura = crit*peak(max(outDist,0.),.075)*(1.-smoothstep(2.,13.,outDist))*(.55+.45*blink);
    return g.sky+vec3f(1.,.09,.16)*aura*.65;
  }
  let blue = vec3f(.028,.51,1.);
  let mint = vec3f(.10,.84,.66);
  let gold = vec3f(1.,.68,.045);
  let red = vec3f(1.,.067,.12);
  // Keep the last two color transitions tied to seconds remaining.
  let s1 = clamp((1.-hud.w)*${BOARD_MS / (BOARD_MS - MINT_SECONDS * 1000)},0.,1.);
  let s2 = clamp((${MINT_SECONDS}.-hud.z)*.1,0.,1.);
  let s3 = clamp((25.-hud.z)*.1,0.,1.);
  let dye = mix(mix(mix(blue,mint,s1),gold,s2),red,s3);
  let pulse = 1.+crit*(.18+.52*blink);
  let rim = 1.-g.n.z;
  let edge = mix(vec3f(.57,.88,1.),vec3f(1.,.38,.36),crit*(.65+.35*blink))*(.49*rim*rim+.034*g.light);
  let strength = .39+.59*(1.-hud.w);
  let front = span*hud.w;
  let radius = min(r,front*.5);
  let head = pos.x-left-front;
  let dx = max(0.,max(radius+head,radius+left-pos.x));
  let core = edgeMask(length(vec2f(dx,max(0.,abs(p.y)-barY+r))),radius,1.7);
  let scan = pos.x+.37*p.y-1260.*fract(.24*t)+140.;
  let glint = .14*peak(scan,.00057)+.42*peak(head,.006);
  let sweepX = pos.x-left+.45*p.y-(front+90.)*fract(t*1.65)+45.;
  let streak = peak(sweepX,.012);
  let ridge = peak(p.y+barY*.22,.085)*(.5+.5*blink);
  let hiBar = crit*vec3f(1.,.86,.74)*(.62*streak+.42*ridge);
  let base = vec3f(.012,.033,.099)+.43*g.sky+edge+crit*blink*vec3f(.26,.02,.04);
  let tint = dye*(.89+.38*rim+.08*g.n.y)*pulse;
  let fill = g.sky*(1.-strength)+tint*strength+edge+mix(vec3f(.54,.97,1.),vec3f(1.,.86,.64),s2)*glint+hiBar;
  return mix(g.sky,mix(base,fill,core),g.cover);
}
`
