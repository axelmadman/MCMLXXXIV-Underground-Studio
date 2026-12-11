'use strict';
function mixGain(tr, anySolo){return tr.mute || (anySolo&&!tr.solo)?0:Math.max(0,Math.min(100,Number(tr.level)||0))/100*.5}
function mixPan(tr){return Math.max(-1,Math.min(1,Number(tr.pan)||0))}
function peakLevel(samples){let p=0;for(const v of samples)p=Math.max(p,Math.abs(v));return p}
if(typeof module!=='undefined')module.exports={mixGain,mixPan,peakLevel};
