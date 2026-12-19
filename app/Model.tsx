import {Canvas,useFrame} from '@react-three/fiber'
import {Line,ContactShadows} from '@react-three/drei'
import {Vector3,Mesh} from 'three'
import {Component,useEffect,useState,useRef,ReactNode,RefObject} from 'react'
type Props={progress:RefObject<number>,night:boolean,reduce:boolean,mark:(v:boolean)=>void}
type XYZ=[number,number,number]
function Box({at,size,color}:{at:XYZ,size:XYZ,color:string}){
 return <mesh position={at}><boxGeometry args={size}/><meshStandardMaterial color={color}/></mesh>
}
function Flow({points,reduce}:{points:XYZ[],reduce:boolean}){
 const dot=useRef<Mesh>(null!)
 useFrame(({clock})=>{
 const t=(reduce?.65:clock.elapsedTime*.52%1)*(points.length-1),i=Math.floor(t)
 dot.current.position.set(...points[i]).lerp(new Vector3(...points[i+1]),t-i)
 })
 return <><Line points={points} color="#ffe24a" lineWidth={3}/><mesh ref={dot}><sphereGeometry args={[.085]}/><meshBasicMaterial color="white"/></mesh></>
}
function House({progress,night,reduce,mark}:Props){
 const target=new Vector3()
 const views=[[6,8,10],[2,6,5],[0,6,6],[1,2,5],[4,1,4],[5,4,10]]
 useFrame(({camera,size})=>{
 const t=reduce?0:progress.current*5,i=Math.min(4,Math.floor(t))
 camera.position.fromArray(views[i]).lerp(target.fromArray(views[i+1]),t-i)
 camera.position.multiplyScalar(Math.max(1,1.35*size.height/size.width));camera.lookAt(Math.max(0,1-Math.abs(4-t))*1.5,Math.min(1.75,t*1.6,Math.max(0,3.4-t)),0.6)
 })
 useEffect(()=>mark(true),[mark])
 const glass=night?'#ffb244':'#506674'
 return <>
 <ambientLight intensity={night?.42:1.55}/><directionalLight position={[4,6,4]} intensity={night?.55:2.4}/>
 <Box at={[0,-1.29,0]} size={[7,.25,5]} color="#44725a"/>
 <Box at={[0,0,0]} size={[5,2.4,3]} color="#e6dac7"/>
 {[-2,-1.3,-.6].map(x=><Box key={x} at={[x,0,1.52]} size={[.63,2.2,.06]} color={glass}/>)}
 <Box at={[0,.1,0]} size={[5.4,.12,3.6]} color="#393934"/>
 <group position={[0,1.56,0]} rotation={[.22,0,0]}>
 <Box at={[0,0,0]} size={[5.6,.17,3.7]} color="#414446"/>
 {Array.from({length:24},(_,i)=><group key={i} position={[(i%6-2.5)*.8,.12,(Math.floor(i/6)-1.5)*.78]}><Box at={[0,0,0]} size={[.79,.06,.77]} color="#b6bac2"/><Box at={[0,.03,0]} size={[.75,.03,.73]} color={night?'#141829':'#11376b'}/></group>)}</group>
 <Box at={[.6,.6,1.62]} size={[.55,.73,.26]} color="white"/>
 <Box at={[1.68,-.46,1.68]} size={[.94,1.38,.4]} color="white"/>
 <Box at={[1.68,-.15,1.89]} size={[.5,.05,.02]} color="#12ef94"/>
 {!night&&<><Flow reduce={reduce} points={[[0,3,0],[0,1.8,0],[0,1.44,1.97],[.6,1.44,1.97],[.6,.6,1.97]]}/><Flow reduce={reduce} points={[[.6,.6,1.97],[1.68,.6,1.97],[1.68,0,1.97]]}/></>}
 <Flow reduce={reduce} points={[night?[1.68,0,1.98]:[.6,.6,1.98],[.6,0,1.98],[-1.3,0,1.98],[-1.3,-.6,1.6]]}/>
 <ContactShadows position={[0,-1.15,0]} frames={1} scale={9} blur={2}/>
 </>
}
class Boundary extends Component<Props & {children:ReactNode}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 componentDidCatch(){this.props.mark(false)}
 render(){return this.state.failed?null:this.props.children}
}
export default function Model(props:Props){
 const [active,set]=useState(false),container=useRef<HTMLDivElement>(null)
 useEffect(()=>{const observer=new IntersectionObserver(([entry])=>set(entry.isIntersecting));observer.observe(container.current!);return ()=>observer.disconnect()},[])
 return <div ref={container} className="absolute inset-0"><Boundary {...props}><Canvas frameloop={active&&!props.reduce?'always':'demand'} camera={{fov:42}} dpr={[1,innerWidth<700?1:1.6]} onCreated={({gl})=>gl.domElement.addEventListener('webglcontextlost',()=>props.mark(false))}><House {...props}/></Canvas></Boundary></div>
}


