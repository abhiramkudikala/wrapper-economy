import {mkdirSync, writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {gsap} from 'gsap';
import {PerspectiveCamera, Vector3} from 'three';
import {makeFocus} from './focus.mjs';

// [first visible frame, first frame of next shot). Index into the caption track
// so the centre line and accessible subtitles cannot silently differ.
const focus = [
  {in:374,out:423,cue:6,size:119},
  {in:1686,out:1740,cue:27,size:98}
];
const lines = {};
for (const clip of focus) {
  const count = clip.out-clip.in;
  const sample = makeFocus(gsap,count);
  assert.equal(sample(-1),null);
  assert.equal(sample(count),null);
  const middle = sample(Math.floor(count/2));
  assert.deepEqual(middle,{opacity:1,translateY:0});
  const first=sample(0);
  assert(first.opacity>0 && first.opacity<.5 && first.translateY>0);
  for(let n=0;n<count;n++){
    const state = sample(n);
    assert(state.opacity>0 && state.opacity<=1);
    if(n>=7 && n<count-4) assert.deepEqual(state,middle);
    lines[n+clip.in]={...state, size:clip.size, cue:clip.cue};
  }
  assert.deepEqual(sample(0),first);
}

// Three.js camera orbit. Project a small set of neuron layers onto the same
// canvas as the explanatory labels. The drawing is schematic, not a benchmark.
const network = {};
for (let frame=120;frame<192;frame++){
  const t=(frame-120)/71;
  const a=gsap.parseEase("power1.inOut")(t);
  const cam = new PerspectiveCamera(36,16/9,.1,100);
  cam.position.set(3.7-5.9*a,2.9-1.4*a,14.5-.45*a);
  cam.lookAt(0,0,0);
  cam.updateMatrixWorld(true);
  const layers=[];
  for(const [i,height] of [3,5,5,3,1].entries()){
    const layer=[];
    for(let j=0;j<height;j++){
      const node=new Vector3((i-2)*2.66,(j-(height-1)/2)*1.15,0);
      const depth=cam.position.distanceTo(node);
      node.project(cam);
      const x=960+node.x*960, y=495-node.y*540;
      assert(x>96 && x<1824 && y>120 && y<852);
      layer.push([x,y,365/depth]);
    }
    layers.push(layer);
  }
  network[frame]={layers, pulse:Math.min(4.45,t*5.25)};
}
if (process.argv.includes('--check')) {
  console.log('Passed GSAP seek, holds, visible edges and Three.js projection tests.');
} else {
  mkdirSync('build',{recursive:true});
  writeFileSync('build/frames.json',JSON.stringify({lines,network}));
}
