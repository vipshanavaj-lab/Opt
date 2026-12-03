import * as THREE from 'three';

export interface StoryNpcRig {
  missionId: string;
  name: string;
  role: string;
  group: THREE.Group;
  head: THREE.Mesh;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  marker: THREE.Mesh;
  x: number;
  z: number;
}

export function buildStoryNpc(
  missionId: string,
  name: string,
  role: string,
  x: number,
  z: number,
  yaw: number,
  accentColor: string
): StoryNpcRig {
  const group = new THREE.Group();
  group.position.set(x, 0, z);
  group.rotation.y = yaw;

  const col = new THREE.Color(accentColor);

  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x162136,
    roughness: 0.54,
    metalness: 0.24,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: col,
    emissive: col,
    emissiveIntensity: 0.95,
    roughness: 0.26,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.42,
  });
  const pantsMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.76,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.65,
  });

  // Sculpted Capsule Legs + Sneakers
  const legGeo = new THREE.CapsuleGeometry(0.088, 0.54, 4, 10);
  const shoeGeo = new THREE.BoxGeometry(0.18, 0.11, 0.28);
  [-0.14, 0.14].forEach((lx) => {
    const leg = new THREE.Mesh(legGeo, pantsMat);
    leg.position.set(lx, 0.42, 0);
    leg.castShadow = true;
    group.add(leg);

    const shoe = new THREE.Mesh(shoeGeo, trimMat);
    shoe.position.set(lx, 0.06, 0.04);
    group.add(shoe);
  });

  // Tapered Cyber-Coat Torso + Chest Plate
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.24, 0.72, 12),
    coatMat
  );
  torso.scale.set(1.08, 1, 0.72);
  torso.position.y = 1.15;
  torso.castShadow = true;
  group.add(torso);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.07, 0.36), trimMat);
  belt.position.y = 0.84;
  group.add(belt);

  // Glowing collar / shoulder trim
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.042, 8, 18),
    trimMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.49;
  group.add(collar);

  // Articulated Capsule Arms + Wrist Cuffs
  const armGeo = new THREE.CapsuleGeometry(0.072, 0.44, 4, 8);
  const leftArm = new THREE.Mesh(armGeo, coatMat);
  leftArm.position.set(-0.35, 1.15, 0);
  const rightArm = new THREE.Mesh(armGeo, coatMat);
  rightArm.position.set(0.35, 1.15, 0);
  group.add(leftArm, rightArm);

  // Head + Hair Cap + Curved Cyber-Visor
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.23, 14, 14), skinMat);
  head.position.y = 1.77;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.242, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hair.position.set(0, 1.79, -0.02);
  group.add(hair);

  const visor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.245, 0.245, 0.12, 14, 1, true, -0.75, 1.5),
    trimMat
  );
  visor.position.set(0, 1.78, 0.02);
  group.add(visor);

  // Floating Story Quest Diamond above NPC
  const marker = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28, 0),
    new THREE.MeshStandardMaterial({
      color: col,
      emissive: col,
      emissiveIntensity: 1.5,
    })
  );
  marker.position.y = 2.55;
  group.add(marker);

  return {
    missionId,
    name,
    role,
    group,
    head,
    leftArm,
    rightArm,
    marker,
    x,
    z,
  };
}
