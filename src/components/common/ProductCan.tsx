"use client";

import { Center, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { Box3, Vector3, type Group } from "three";

const MODEL = "/models/ddt.glb";
const FRONT = 0; // radians: change if the label does not face you
const HEIGHT = 3.6; // can height in scene units

function Can({ animate }: { animate: boolean }) {
    const ref = useRef<Group>(null);
    const { scene } = useGLTF(MODEL);
    // Normalise the size, whatever units the model was exported in
    const scale = useMemo(
        () => HEIGHT / new Box3().setFromObject(scene).getSize(new Vector3()).y,
        [scene],
    );

    useFrame(({ clock }) => {
        if (!animate || !ref.current) return;
        const t = clock.elapsedTime;
        ref.current.rotation.y = FRONT + Math.sin(t * 2.1) * 0.5;
        ref.current.position.y = Math.sin(t * 1.6) * 0.05;
    });

    return (
        <group rotation-z={-0.22}>
            <group ref={ref} rotation-y={FRONT}>
                <Center>
                    <primitive object={scene} scale={scale} />
                </Center>
            </group>
        </group>
    );
}

export default function ProductCan() {
    const box = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(true);
    const [reduce, setReduce] = useState(false);

    useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduce(query.matches);
        update();
        query.addEventListener("change", update);
        const observer = new IntersectionObserver(([entry]) =>
            setVisible(entry.isIntersecting),
        );
        if (box.current) observer.observe(box.current);
        return () => {
            query.removeEventListener("change", update);
            observer.disconnect();
        };
    }, []);

    const animate = visible && !reduce;

    return (
        <div
            ref={box}
            role="img"
            aria-label="More Protein Iced Matcha Latte can"
            className="size-full"
        >
            <Canvas
                camera={{ position: [0, 0, 7], fov: 35 }}
                dpr={[1, 1.5]}
                frameloop={animate ? "always" : "demand"}
                style={{ touchAction: "pan-y" }}
            >
                <ambientLight intensity={1.6} />
                <directionalLight position={[-3, 4, 5]} intensity={2} />
                <Can animate={animate} />
            </Canvas>
        </div>
    );
}
