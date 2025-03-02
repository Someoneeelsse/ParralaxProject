import { OrbitControls } from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { Canvas } from "@react-three/fiber";

const EarthView = () => {

  const earthModelPath = "./models/FlatEarth.glb"
  const earthModel = useLoader(GLTFLoader, earthModelPath)

  const moonModelPath = "./models/Moon.glb"
  const moonModel = useLoader(GLTFLoader, moonModelPath)

  return <Canvas
  camera={{ position: [0, 2, 5], fov: 60 }} className="rounded-2xl bg-gradient-to-br from-[#020821] to-[#112562]">
    <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} position={[0, 0, -7]} />
    <directionalLight position={[1, 2, 3]} intensity={4.5} />
    <ambientLight intensity={1.5} />

    <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
      <primitive object={earthModel.scene} scale={2.0} rotation={[0, -Math.PI/3.2, 0]} />
    </mesh>
    <mesh position={[1, 0, 0]}>
        <primitive object={moonModel.scene} scale={0.1} />
    </mesh>

  </Canvas>
}

export default EarthView;
