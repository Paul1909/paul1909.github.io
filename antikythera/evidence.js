// Component-level provenance. A surviving part may be very incomplete.
// Codes identify the evidence for the displayed component, not its exact outline.
const catalog={
 case:[1,'Case','Wood traces support a box. The joinery and fittings are reconstructed.'],
 plate:[1,'Front panel','The star calendar survives in part. Panel dimensions and line placement are restored.'],
 backing:[1,'Back plate','The complete plate outline and mountings are reconstructed from pieces.'],
 ring:[0,'Calendar and zodiac','Fragment C preserves arcs of both scales. The total division count is disputed.'],
 orbit:[2,'Planetary rings','Inscriptions name the planets. The arrangement of moving rings is a modern proposal.'],
 nodes:[2,'Node hand','The double-ended hand belongs to the UCL model. No such hand survives.'],
 dome:[2,'Central dome','The shape of this representation of Earth is conjectural.'],
 date:[2,'Date hand','A separate date hand is part of the proposed planetary display.'],
 sun:[1,'Sun hand','Inscriptions describe a small golden sphere. Its mount and hand are reconstructed.'],
 moon:[1,'Moon hand','Lunar gearing survives. The complete silver hand is reconstructed.'],
 ball:[1,'Phase ball','A surviving crown gear supports the phase display. The sphere is restored.'],
 crank:[2,'Crank','An input gear survives. The shape of the handle and how it was turned are uncertain.'],
 metonic:[0,'Metonic spiral','Parts of the scale and month names survive. Missing cells are restored.'],
 saros:[0,'Saros spiral','Fragments preserve sections of the spiral. Dark eclipse marks fill gaps by calculation.'],
 games:[0,'Games dial','Fragment B preserves quadrant lines, year marks and festival names.'],
 exeligmos:[0,'Exeligmos dial','Fragment A preserves divisions and the marks for 8 and 16 hours.'],
 callippic:[2,'Callippic dial','A 76-year period is mentioned, but a separate dial has not been found.'],
 hand:[1,'Reconstructed pointer','The dial and its gearing indicate the motion. The hand shown is a restoration.'],
 gear:[0,'Surviving wheel','A gear or part of one survives. Its complete teeth and hub are reconstructed.'],
 pin:[0,'Pin and slot','Fragment A preserves evidence of this device for varying the Moon’s speed.'],
 link:[1,'Missing wheel','Its role is inferred from surviving gears and the required cycle ratio.'],
 support:[1,'Gear supports','These schematic shafts and brackets show how the wheels could be held.'],
 planetDrive:[2,'Planetary gearing','The UCL arrangement is hypothetical. The role of the loose gear in fragment D is disputed.'],
 callDrive:[2,'Callippic gearing','These additional wheels depend on the proposed 76-year dial.']
}
export const labels=['Found','Inferred','Proposed']
const palette=['0.23,0.93,0.84','1.0,0.72,0.26','0.78,0.54,1.0']
export function mark(object,key){
 if(!catalog[key])throw Error('Unclassified part '+key)
 object.userData.evidence=key
 return object
}
export function classify(object){
 for(let o=object;o;o=o.parent){
  const key=o.userData.evidence
  if(key)return catalog[key]
 }
}
const variants=new WeakMap(),originals=new WeakMap()
function shade(original,level){
 let cache=variants.get(original)
 if(!cache){cache=[];variants.set(original,cache)}
 if(cache[level])return cache[level]
 const mat=original.clone()
 // Preserve engraved textures, lighting and the silhouette when changing hue.
 mat.onBeforeCompile=shader=>{
  original.onBeforeCompile(shader)
  shader.fragmentShader=shader.fragmentShader.replace('#include <colorspace_fragment>',`#include <colorspace_fragment>
    float value = dot(gl_FragColor.rgb,vec3(.32,.56,.12));
    gl_FragColor.rgb = vec3(${palette[level]||'0.21,0.29,0.33'}) * clamp(.09+value*1.46,.12,1.08);
  `)
 }
 mat.customProgramCacheKey=()=>original.customProgramCacheKey()+'-evidence-'+level
 originals.set(mat,original)
 return cache[level]=mat
}
export function colourModel(root,on,filter){
 root.traverse(o=>{
  if(!o.isMesh)return
  const material=originals.get(o.material)||o.material
  if(!on){o.material=material;return}
  const [level]=classify(o)
  o.material=shade(material,filter===-1||filter===level?level:3)
 })
}
