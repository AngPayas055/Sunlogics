import { Canvas, useFrame } from "@react-three/fiber";
import { Line, ContactShadows, RoundedBox } from "@react-three/drei";
import { Vector3, Mesh } from "three";
import {
  Component,
  useEffect,
  useState,
  useRef,
  ReactNode,
  RefObject,
} from "react";
type Props = {
  progress: RefObject<number>;
  night: boolean;
  reduce: boolean;
  mark: (v: boolean) => void;
};
type XYZ = [number, number, number];
function Box({ at, size, color }: { at: XYZ; size: XYZ; color: string }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
function Flow({ points, reduce }: { points: XYZ[]; reduce: boolean }) {
  const dot = useRef<Mesh>(null!);
  useFrame(({ clock }) => {
    const t =
        (reduce ? 0.65 : (clock.elapsedTime * 0.52) % 1) * (points.length - 1),
      i = Math.floor(t);
    dot.current.position
      .set(...points[i])
      .lerp(new Vector3(...points[i + 1]), t - i);
  });
  return (
    <>
      <Line points={points} color="#ffe24a" lineWidth={3.5} />
      <mesh ref={dot}>
        <sphereGeometry args={[0.085]} />
        <meshBasicMaterial color="white" />
      </mesh>
    </>
  );
}
function House({ progress, night, reduce, mark }: Props) {
  const target = new Vector3();
  useFrame(({ camera, size }) => {
    const t = reduce ? 0 : progress.current,
      zoom = Math.sin(Math.PI * t);
    camera.position
      .set(6 - zoom * 5, 10 + zoom, 15 - zoom * 4)
      .multiplyScalar(Math.max(1, (1.15 * size.height) / size.width));
    camera.lookAt(target.set(0, 0.9 + zoom * 0.6, 0));
  });
  useEffect(() => mark(true), [mark]);
  const stone = "#e9e6d9",
    metal = "#29363c",
    wood = "#b77c4a";
  const box = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
  ) => <Box at={[x, y, z]} size={[w, h, d]} color={c} />;
  const flow = (...points: XYZ[]) => <Flow reduce={reduce} points={points} />;
  const hub: XYZ = [0.25, 1.25, 0.48],
    battery: XYZ = [1.55, 0.86, 0.55],
    meter: XYZ = [4.35, 0.18, 1.9];
  return (
    <>
      <ambientLight intensity={night ? 0.48 : 1.6} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={night ? 0.9 : 2.6}
        color={night ? "#94baff" : "#ffe9cb"}
      />
      <pointLight
        position={[-1, 1.5, 1.5]}
        intensity={night ? 9 : 1}
        color="#ffbb66"
      />
      {box(0, -0.23, 0, 10, 0.45, 6.6, "#506959")}
      {[-3.9, -3, -2.25, 4.52].map((x, i) => (
        <group key={i} position={[x, 0, -2.48]}>
          {box(0, 0.8, 0, 0.11, 1.6, 0.11, wood)}
          <mesh
            position={[0, 1.65, 0]}
            scale={[0.55, i % 2 ? 1.25 : 0.87, 0.57]}
          >
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial
              flatShading
              color={i % 2 ? "#52845f" : "#729c59"}
            />
          </mesh>
        </group>
      ))}
      {Array.from({ length: 15 }, (_, i) => (
        <mesh
          key={i}
          position={[-1.8 + i * 0.38, 0.18, 2.98]}
          scale={[0.28, 0.24, 0.28]}
        >
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            flatShading
            color={i % 2 ? "#638145" : "#739553"}
          />
        </mesh>
      ))}
      {box(-3.35, 0, 0.2, 2.65, 0.08, 6.1, "#959793")}
      {box(1, 0.04, 0, 6, 0.17, 5.4, stone)}
      {box(1, 1.37, -0.25, 6, 2.5, 0.16, wood)}
      {box(1, 1.5, -2.55, 6, 3, 0.18, stone)}
      {box(-1.91, 1.38, -1.3, 0.18, 2.6, 2.5, stone)}
      {box(3.92, 1.38, -0.6, 0.16, 2.6, 4.2, stone)}
      {Array.from({ length: 30 }, (_, i) => (
        <group key={i}>
          {box(-1.92 + i * 0.2, 1.37, -0.15, 0.035, 2.5, 0.045, "#855831")}
        </group>
      ))}
      <group position={[1, 2.97, -1.25]} rotation={[0.23, 0, 0]}>
        {box(0, 0, 0, 6.6, 0.21, 3.25, metal)}
        {Array.from({ length: 12 }, (_, i) => (
          <group
            key={i}
            position={[((i % 6) - 2.5) * 1.01, 0.14, i < 6 ? -0.72 : 0.72]}
          >
            {box(0, 0, 0, 1, 0.08, 1.42, "#c1d0d6")}
            {box(0, 0.05, 0, 0.95, 0.03, 1.36, "#102954")}
            {[-0.45, 0, 0.45].map((z) => (
              <group key={z}>
                {box(0, 0.07, z, 0.95, 0.01, 0.014, "#7399bc")}
              </group>
            ))}
          </group>
        ))}
      </group>
      <RoundedBox
        args={[0.86, 0.93, 0.43]}
        radius={0.09}
        position={[0.25, 1.25, 0.1]}
      >
        <meshStandardMaterial color="white" />
      </RoundedBox>
      {box(0.25, 1.47, 0.33, 0.46, 0.14, 0.03, metal)}
      <RoundedBox
        args={[1.04, 1.5, 0.54]}
        radius={0.1}
        position={[1.55, 0.89, 0.15]}
      >
        <meshStandardMaterial color="white" />
      </RoundedBox>
      {box(1.55, 1.38, 0.44, 0.55, 0.065, 0.04, "#1cc385")}
      {box(2.96, 1.23, 0.35, 1, 2.2, 0.88, "#c1cacc")}
      {box(2.96, 1.55, 0.81, 1, 0.04, 0.04, metal)}
      {box(-1.18, 0.67, 0.4, 1.05, 1.09, 1, stone)}
      <mesh position={[-1.18, 0.63, 0.92]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.08, 24]} />
        <meshStandardMaterial color={metal} />
      </mesh>
      {box(2.65, 0.46, 2.08, 2, 0.55, 0.88, "#66958b")}
      {box(2.65, 0.87, 2.42, 2, 0.63, 0.23, "#456c69")}
      {box(-2.09, 1.19, 0, 0.35, 0.7, 0.42, metal)}
      <group position={[-3.45, 0, 0.88]}>
        <RoundedBox
          args={[1.66, 0.78, 3.48]}
          radius={0.28}
          position={[0, 0.66, 0]}
        >
          <meshStandardMaterial color="#e5e9e9" />
        </RoundedBox>
        <RoundedBox
          args={[1.46, 0.69, 2]}
          radius={0.29}
          position={[0, 1.13, -0.2]}
        >
          <meshStandardMaterial color="#263740" />
        </RoundedBox>
        {box(0, 1.46, -0.2, 1.04, 0.045, 1.36, stone)}
        {[-1, 1].map((a) => (
          <group key={a}>
            {box(a * 0.52, 0.74, 1.73, 0.4, 0.09, 0.05, "#fff9ba")}
            {[-1, 1].map((b) => (
              <mesh
                key={b}
                position={[a * 0.8, 0.38, b * 1.07]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.34, 0.34, 0.16, 20]} />
                <meshStandardMaterial color="#162027" />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      {box(4.35, 1.75, 1.9, 0.16, 3.5, 0.16, wood)}
      {box(4.35, 3.2, 1.9, 1.24, 0.12, 0.14, metal)}
      {[-0.45, 0, 0.45].map((x) => (
        <group key={x}>{box(4.35 + x, 3.36, 1.9, 0.1, 0.25, 0.1, stone)}</group>
      ))}
      <ContactShadows
        position={[0, 0.14, 0]}
        frames={1}
        scale={12}
        blur={1.5}
        far={4}
      />
      {night ? (
        flow(battery, hub)
      ) : (
        <>
          {flow([0.25, 3.22, -1], [0.25, 2.87, 0.48], hub)}
          {flow(hub, battery)}
          {flow(
            hub,
            [-0.45, 1.25, 0.48],
            [-0.45, 1.96, 0.48],
            [-2.25, 1.96, 0.48],
            [-2.25, 1.25, 0.48],
            [-2.55, 0.7, 0.75],
          )}
        </>
      )}
      {flow(
        hub,
        [0.25, 0.26, 0.48],
        [0.25, 0.26, 1.18],
        [-1.18, 0.26, 1.18],
        [-1.18, 0.65, 1.18],
      )}
      {flow(
        hub,
        [0.25, 0.26, 0.48],
        [0.25, 0.26, 1.18],
        [2.96, 0.26, 1.18],
        [2.96, 1, 1.18],
      )}
      <Grid
        night={night}
        reduce={reduce}
        meter={meter}
        hub={[0.25, 0.26, 1.18]}
      />
    </>
  );
}
function Grid({
  night,
  reduce,
  meter,
  hub,
}: {
  night: boolean;
  reduce: boolean;
  meter: XYZ;
  hub: XYZ;
}) {
  const route: XYZ[] = [
    hub,

    [0.25, 0.25, 1.43],
    [4.35, 0.25, 1.43],
    meter,
    [4.48, 0.18, 1.9],
    [4.48, 3.22, 1.9],
  ];
  return <Flow reduce={reduce} points={night ? route.reverse() : route} />;
}
class Boundary extends Component<Props & { children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.mark(false);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Model(props: Props) {
  const [active, set] = useState(false),
    container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      set(entry.isIntersecting),
    );
    observer.observe(container.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={container} className="absolute inset-0">
      <Boundary {...props}>
        <Canvas
          frameloop={active && !props.reduce ? "always" : "demand"}
          camera={{ fov: 39 }}
          dpr={[1, innerWidth < 700 ? 1 : 1.6]}
          onCreated={({ gl }) =>
            gl.domElement.addEventListener("webglcontextlost", () =>
              props.mark(false),
            )
          }
        >
          <House {...props} />
        </Canvas>
      </Boundary>
    </div>
  );
}
