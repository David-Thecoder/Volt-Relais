import { lazy, Suspense, useEffect, useRef, useState } from 'react';

// The only React island. The ShaderGradient renderer owns the Fiber canvas.
const Canvas = lazy(async () => {
  const {ShaderGradientCanvas, ShaderGradient} = await import('@shadergradient/react');
  return {default: () => (
    <ShaderGradientCanvas pixelDensity={1} style={{position:'absolute',inset:0}}>
      <ShaderGradient type="plane" animate="on" color1="#0c1824" color2="#dc5715" color3="#162434"
        cDistance={3.6} cPolarAngle={90} uSpeed={.16} uStrength={2.4} uFrequency={4} />
    </ShaderGradientCanvas>
  )};
});
export default function Glow() {
  const target=useRef<HTMLDivElement>(null);
  const [active,setActive]=useState(false);
  useEffect(()=>{
    const el=target.current;
    if(!el || !document.createElement('canvas').getContext('webgl2'))return;
    const observer=new IntersectionObserver(([entry])=>setActive(entry.isIntersecting));
    observer.observe(el);
    return ()=>observer.disconnect();
  },[]);
  return <div className="glow" aria-hidden="true" ref={target}>
    {active&&<Suspense fallback={null}><Canvas/></Suspense>}
  </div>
}
