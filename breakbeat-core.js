'use strict';
function detectBreaks(buffer, sensitivity=0.5, limit=16) {
  const n=buffer.length, hop=Math.max(1,Math.round(buffer.sampleRate*.005)), gap=Math.max(1,Math.round(.045*buffer.sampleRate));
  let prev=0, candidates=[];
  for(let i=0;i<n;i+=hop){
    let energy=0;
    for(let c=0;c<buffer.numberOfChannels;c++){const a=buffer.getChannelData(c);for(let j=i;j<Math.min(n,i+hop);j++)energy+=a[j]*a[j];}
    energy=Math.sqrt(energy/(Math.min(hop,n-i)*buffer.numberOfChannels));
    const rise=energy-prev;
    if(i>=gap && i<n-gap && rise>0.008+(1-sensitivity)*.08 && energy>prev*1.4)candidates.push({i,rise});
    prev=energy;
  }
  const cuts=[0];
  for(const {i} of candidates.sort((a,b)=>b.rise-a.rise)){if(cuts.length>=limit)break;if(cuts.every(x=>Math.abs(x-i)>=gap))cuts.push(i);}
  return [...cuts.sort((a,b)=>a-b),n];
}
function normalizeCuts(cuts,n){return [...new Set([0,...cuts.filter(Number.isFinite).map(x=>Math.max(0,Math.min(n,Math.round(x)))),n])].sort((a,b)=>a-b);}
function slicePads(buffer,cuts){const points=normalizeCuts(cuts,buffer.length);return Array.from({length:16},(_,i)=>i<points.length-1?{buffer,name:'Break '+(i+1),start:points[i]/buffer.length*100,end:points[i+1]/buffer.length*100,tune:0,reverse:false}:{buffer:null,name:'Empty',start:0,end:100,tune:0,reverse:false});}
if(typeof module!=='undefined')module.exports={detectBreaks,normalizeCuts,slicePads};
