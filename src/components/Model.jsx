import React, { useRef, useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export function Model(props) {
  const { nodes, materials } = useGLTF(`${import.meta.env.BASE_URL}/models/Main_model.glb`);
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0, y: 0 });
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(groupRef.current.position, {
      y: 5,
      duration: 3,
      ease: "circ.out",
    });
  }, []);

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (event) => {
      // Normalize mouse position to -1 to 1 range
      mouse.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -(event.clientY / window.innerHeight) * 2 + 1,
      };

      // Calculate target rotations based on mouse position
      targetRotation.current = {
        y: mouse.current.x * Math.PI * 0.25, // Left/Right rotation (y-axis)
        x: -(mouse.current.y * Math.PI * 0.25), // Up/Down rotation (x-axis)
      };
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Smoothly update rotation every frame
  useFrame(() => {
    if (!groupRef.current) return;

    // Apply smooth interpolation to both axes
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotation.current.x,
      0.1
    );

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotation.current.y,
      0.1
    );
  });

  return (
    <group {...props} ref={groupRef} dispose={null}>
      <group position={[0, 1.878, 0]}>
        <skinnedMesh
          geometry={nodes.robot_1.geometry}
          material={materials.mainMaterial}
          skeleton={nodes.robot_1.skeleton}
        />
        <primitive object={nodes.Main_bone} />
      </group>
    </group>
  );
}

useGLTF.preload(`${import.meta.env.BASE_URL}/models/Main_model.glb`);
