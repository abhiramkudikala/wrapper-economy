// Frame-addressable for a HyperFrames scene, a Remotion component or a Node export.
// Pass the editor's instance of GSAP. No second playback clock or global ticker.
export function makeFocus(gsap, frames, { enter=7, exit=4, rise=20, fps=30 }={}) {
  if (![frames, enter, exit, fps].every(Number.isInteger) ||
      Math.min(enter, exit, fps) < 1 || frames < enter + exit + Math.ceil(.8*fps)) {
    throw new RangeError("Allow at least 0.8 s of still reading time, plus entry and exit.");
  }
  const state = { y: rise, alpha: 0 };
  const timeline = gsap.timeline({paused:true});
  timeline.to(state, {y:0, alpha:1, duration:enter/fps, ease:'power2.out'}, 0);
  timeline.to(state, {alpha:0, duration:exit/fps, ease:'power1.in'}, (frames-exit)/fps);
  return frame => {
    if (frame < 0 || frame >= frames) return null;
    // Intro already visible on the first frame. Cut before an empty black frame.
    timeline.time((Math.floor(frame) + 0.5)/fps, true);
    return { opacity:state.alpha, translateY:state.y };
  };
}

// In a browser mount the layer in an isolated, opaque full-frame scene, after
// the local Inter 800 face has loaded. Hide other visual tracks on this interval.
export function focusLayer(element, text, {portrait=false, fontSize}={}) {
  if (!text.trim() || /[\r\n]/.test(text)) throw Error("Expected one spoken line.");
  const size = fontSize ?? (portrait ? 76 : 106);
  const w = portrait ? 1080 : 1920, h = portrait ? 1920 : 1080;
  const centerX = portrait ? 501 : w/2, centerY = portrait ? 870 : h/2;
  const limit = portrait ? 858 : 1728;
  if (!document.fonts.check('800 '+size+'px "Inter"', text)) throw Error("Load Inter 800 first.");
  const line = document.createElement("span");
  line.textContent = text;
  Object.assign(element.style, {position:"absolute", inset:"0", width:w+"px",
    height:h+"px", overflow:"hidden", background:"#000", display:"none"});
  Object.assign(line.style,{position:"absolute", left:centerX+"px", top:centerY+"px",
    color:"#fff", whiteSpace:"nowrap", font:'800 '+size+'px/1.2 "Inter"'});
  element.replaceChildren(line);
  if (!element.isConnected) throw Error("Mount the focus scene before measuring.");
  element.style.display="block";
  const width=line.offsetWidth;
  element.style.display="none";
  if (!width || width>limit) throw Error("Check the visible parent or choose a shorter approved phrase.");
  return state => {
    element.style.display = state ? "block" : "none";
    if (!state) return;
    line.style.opacity = String(state.opacity);
    line.style.transform = "translate(-50%,calc(-50% + "+state.translateY+"px))";
  };
}
