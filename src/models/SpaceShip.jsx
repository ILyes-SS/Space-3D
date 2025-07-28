/*
Author: Shad0wCha0s (https://sketchfab.com/Shad0wCha0s)
License: CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)
Source: https://sketchfab.com/3d-models/rocket4-34a3604146d34bdb89c754d96dd5fcba
Title: rocket4
*/

import { useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { useAnimation } from "../AnimationContext";

export function SpaceShip(props) {
  const group = useRef();
  const animationGroup = useRef();
  const { nodes, materials, animations } = useGLTF("/models/rocket.glb");
  const { actions } = useAnimations(animations, group);
  const { setSpaceShipActions, setAnimationGroup } = useAnimation();

  useEffect(() => {
    if (animationGroup.current) setAnimationGroup(animationGroup.current);
  }, [animationGroup.current]);
  useEffect(() => {
    setSpaceShipActions(actions);

    actions["Scene"].clampWhenFinished = true;
    actions["Scene"].repetitions = 1;
  }, [actions, setSpaceShipActions]);
  return (
    <group
      className="spaceShip"
      position={[0, -2.8, 0]}
      scale={1.82}
      ref={group}
      {...props}
      dispose={null}
    >
      <group ref={animationGroup} name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[Math.PI / 2, 0, -Math.PI]}>
          <group
            name="1f9d181bff8448a5929d56f6df675dd4fbx"
            rotation={[-Math.PI, 0, 0]}
          >
            <group name="Object_2">
              <group name="RootNode">
                <group
                  name="Boosters_L"
                  position={[0, 0, 0.395895]}
                  rotation={[0, 0, -Math.PI]}
                >
                  <mesh
                    name="Boosters_L_Material003_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Boosters_L_Material003_0.geometry}
                    material={materials["Material.003"]}
                  />
                  <mesh
                    name="Boosters_L_Material001_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Boosters_L_Material001_0.geometry}
                    material={materials["Material.001"]}
                  />
                  <mesh
                    name="Boosters_L_Material005_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Boosters_L_Material005_0.geometry}
                    material={materials["Material.005"]}
                  />
                  <mesh
                    name="Boosters_L_Material010_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Boosters_L_Material010_0.geometry}
                    material={materials["Material.010"]}
                  />
                </group>
                <group
                  name="Payload_Fairing"
                  position={[0, 0, 0.395895]}
                  rotation={[0, 0, -Math.PI]}
                >
                  <mesh
                    name="Payload_Fairing_Material_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Payload_Fairing_Material_0.geometry}
                    material={materials.Material}
                  />
                  {/* <mesh
                    name="Payload_Fairing_Material007_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Payload_Fairing_Material007_0.geometry}
                    material={materials["Material.007"]}
                  /> */}
                  <mesh
                    name="Payload_Fairing_Material002_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Payload_Fairing_Material002_0.geometry}
                    material={materials["Material.002"]}
                  />
                  <mesh
                    name="Payload_Fairing_Material009_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Payload_Fairing_Material009_0.geometry}
                    material={materials["Material.009"]}
                  />
                  <mesh
                    name="Payload_Fairing_Material008_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Payload_Fairing_Material008_0.geometry}
                    material={materials["Material.008"]}
                  />
                </group>
                <group
                  name="Boosters_R"
                  position={[0, 0, 0.395895]}
                  rotation={[0, 0, -Math.PI]}
                >
                  <mesh
                    name="Boosters_R_Material003_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Boosters_R_Material003_0.geometry}
                    material={materials["Material.003"]}
                  />
                  <mesh
                    name="Boosters_R_Material001_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Boosters_R_Material001_0.geometry}
                    material={materials["Material.001"]}
                  />
                  <mesh
                    name="Boosters_R_Material005_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Boosters_R_Material005_0.geometry}
                    material={materials["Material.005"]}
                  />
                  <mesh
                    name="Boosters_R_Material010_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Boosters_R_Material010_0.geometry}
                    material={materials["Material.010"]}
                  />
                </group>
                <group
                  name="fuel"
                  position={[0, 0, 0.395895]}
                  rotation={[0, 0, -Math.PI]}
                >
                  <mesh
                    name="fuel_Material001_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.fuel_Material001_0.geometry}
                    material={materials["Material.001"]}
                  />
                  <mesh
                    name="fuel_Material004_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.fuel_Material004_0.geometry}
                    material={materials["Material.004"]}
                  />
                  <mesh
                    name="fuel_Material006_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.fuel_Material006_0.geometry}
                    material={materials["Material.006"]}
                  />
                </group>
                <group
                  name="Payload_Fairing001"
                  position={[0, 0, 0.395895]}
                  rotation={[0, 0, -Math.PI]}
                >
                  <mesh
                    name="Payload_Fairing001_Material_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Payload_Fairing001_Material_0.geometry}
                    material={materials.Material}
                  />
                  <mesh
                    name="Payload_Fairing001_Material002_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Payload_Fairing001_Material002_0.geometry}
                    material={materials["Material.002"]}
                  />
                </group>
                <group
                  name="satellite"
                  position={[0, 0, 0.395895]}
                  rotation={[0, 0, -Math.PI]}
                >
                  <mesh
                    name="satellite_Material014_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite_Material014_0.geometry}
                    material={materials["Material.014"]}
                  />
                  <mesh
                    name="satellite_Material015_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite_Material015_0.geometry}
                    material={materials["Material.015"]}
                  />
                  <mesh
                    name="satellite_Material011_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite_Material011_0.geometry}
                    material={materials["Material.011"]}
                  />
                  <mesh
                    name="satellite_Material016_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite_Material016_0.geometry}
                    material={materials["Material.016"]}
                  />
                  <mesh
                    name="satellite_Material017_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite_Material017_0.geometry}
                    material={materials["Material.017"]}
                  />
                  <mesh
                    name="satellite_Material012_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite_Material012_0.geometry}
                    material={materials["Material.012"]}
                  />
                  <mesh
                    name="satellite_Material013_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite_Material013_0.geometry}
                    material={materials["Material.013"]}
                  />
                </group>
                <group
                  name="satellite001"
                  position={[0.00045855, 0.10824553, 2.87761831]}
                  rotation={[0, 0, -Math.PI]}
                >
                  <mesh
                    name="satellite001_Material018_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite001_Material018_0.geometry}
                    material={materials["Material.018"]}
                  />
                </group>
                <group
                  name="satellite002"
                  position={[0.00277685, -0.10816289, 2.87500668]}
                  rotation={[0, 0, -Math.PI]}
                >
                  <mesh
                    name="satellite002_Material018_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.satellite002_Material018_0.geometry}
                    material={materials["Material.018"]}
                  />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/models/rocket.glb");
