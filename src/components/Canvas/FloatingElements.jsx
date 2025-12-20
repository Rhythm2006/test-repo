
import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const FloatingElement = ({ initialPosition, color, scale, index, allRefs }) => {
    const mesh = useRef();
    const velocity = useRef(new THREE.Vector2(
        (Math.random() - 0.5) * 0.02,
        (Math.random() - 0.5) * 0.02
    ));

    // Register ref
    useEffect(() => {
        if (allRefs && mesh.current) {
            allRefs.current[index] = mesh.current;
        }
    }, [index, allRefs]);

    // Random offset for sine wave movement
    const timeOffset = useMemo(() => Math.random() * 100, []);
    const randomSpeed = useMemo(() => 0.5 + Math.random() * 0.5, []);

    useFrame((state, delta) => {
        if (!mesh.current) return;

        const { width, height } = state.viewport;

        // Current pos
        const pos = mesh.current.position;

        // Normalize delta
        const dt = Math.min(delta, 0.1);

        // 1. WANDERING
        const t = state.clock.getElapsedTime() * randomSpeed + timeOffset;

        const noiseX = Math.sin(t * 0.3) + Math.sin(t * 0.7) * 0.5;
        const noiseY = Math.cos(t * 0.4) + Math.cos(t * 0.8) * 0.5;

        const wanderStrength = 0.05 * dt;
        velocity.current.x += noiseX * wanderStrength;
        velocity.current.y += noiseY * wanderStrength;

        // 2. SEPARATION (Prevent sticking)
        if (allRefs) {
            const separationRadius = 1.5; // Distance to start repelling
            const separationStrength = 2.0;

            allRefs.current.forEach((otherMesh, i) => {
                if (i === index || !otherMesh) return;

                const otherPos = otherMesh.position;
                const dx = pos.x - otherPos.x;
                const dy = pos.y - otherPos.y;
                const distSq = dx * dx + dy * dy;

                if (distSq < separationRadius * separationRadius && distSq > 0.001) {
                    const dist = Math.sqrt(distSq);
                    // Force is stronger when closer
                    const force = (separationRadius - dist) / dist;

                    velocity.current.x += dx * force * separationStrength * dt;
                    velocity.current.y += dy * force * separationStrength * dt;
                }
            });
        }

        // 3. DAMPING
        velocity.current.multiplyScalar(1 - 1.0 * dt);

        // 4. LIMIT SPEED
        const maxSpeed = 1.5;
        const speedSq = velocity.current.lengthSq();
        if (speedSq > maxSpeed * maxSpeed) {
            velocity.current.normalize().multiplyScalar(maxSpeed);
        }

        // 5. UPDATE POSITION
        pos.x += velocity.current.x * dt;
        pos.y += velocity.current.y * dt;

        // 6. BOUNDARY WRAPPING
        const margin = 1.0;
        if (pos.x > width / 2 + margin) pos.x = -width / 2 - margin;
        if (pos.x < -width / 2 - margin) pos.x = width / 2 + margin;
        if (pos.y > height / 2 + margin) pos.y = -height / 2 - margin;
        if (pos.y < -height / 2 - margin) pos.y = height / 2 + margin;

        // 7. ROTATION
        const targetRotation = Math.atan2(velocity.current.y, velocity.current.x);
        let rotDiff = targetRotation - mesh.current.rotation.z;
        while (rotDiff > Math.PI) rotDiff -= Math.PI * 2;
        while (rotDiff < -Math.PI) rotDiff += Math.PI * 2;

        mesh.current.rotation.z += rotDiff * 5.0 * dt;
    });

    return (
        <mesh ref={mesh} position={initialPosition} scale={scale}>
            <capsuleGeometry args={[0.1, 0.4, 4, 8]} />
            <meshBasicMaterial color={color} transparent opacity={0.6} />
        </mesh>
    );
};

const FloatingElements = () => {
    const { viewport } = useThree();
    const refs = useRef([]);

    const elements = useMemo(() => {
        const items = [];
        const colors = ['#ff4d8c', '#4da6ff', '#ffcc00'];

        for (let i = 0; i < 15; i++) {
            items.push({
                initialPosition: [
                    (Math.random() - 0.5) * viewport.width,
                    (Math.random() - 0.5) * viewport.height,
                    0
                ],
                color: colors[Math.floor(Math.random() * colors.length)],
                scale: 0.5 + Math.random() * 0.5
            });
        }
        return items;
    }, [viewport]);

    return (
        <group>
            {elements.map((el, i) => (
                <FloatingElement
                    key={i}
                    index={i}
                    allRefs={refs}
                    {...el}
                />
            ))}
        </group>
    );
};

export default FloatingElements;

