const assert=require('node:assert/strict');const {detectBreaks,normalizeCuts,slicePads}=require('./breakbeat-core.js');
const a=new Float32Array(1000);a.fill(.8,200,220);a.fill(.9,600,620);
const b={length:a.length,sampleRate:1000,numberOfChannels:1,getChannelData:()=>a};
assert.deepEqual(detectBreaks(b),[0,200,600,1000]);
assert.deepEqual(normalizeCuts([600,200,200,-5,2000,NaN],1000),[0,200,600,1000]);
const p=slicePads(b,[0,200,600,1000]);assert.equal(p.length,16);assert.equal(p[1].start,20);assert.equal(p[1].end,60);assert.equal(p[3].buffer,null);
a.fill(0);assert.deepEqual(detectBreaks(b),[0,1000]);console.log('Breakbeat core: all assertions passed');
