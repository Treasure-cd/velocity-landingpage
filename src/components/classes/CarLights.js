import * as THREE from "three";

export class CarLights {
  constructor(webgl, options, color, speed) {
    this.webgl = webgl;
    this.options = options;
    this.color = color;
    this.speed = speed;
  }

  init() {
    const options = this.options;
    
    let curve = new THREE.LineCurve3(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, -1)
    );
    
    let baseGeometry = new THREE.TubeGeometry(curve, 25, 1, 8, false);
    let instanced = new THREE.InstancedBufferGeometry().copy(baseGeometry);
    instanced.instanceCount = options.nPairs * 2;

    let aOffset = [];
    let aMetrics = [];

    let sectionWidth = options.roadWidth / options.roadSections;

    for (let i = 0; i < options.nPairs; i++) {
      let radius = Math.random() * 0.1 + 0.1;
      let length = Math.random() * options.length * 0.08 + options.length * 0.02;
      
      let section = i % 3; // Lane index

      let sectionX = section * sectionWidth - options.roadWidth / 2 + sectionWidth / 2;
      let carWidth = 0.5 * sectionWidth;
      let offsetX = 0.5 * Math.random();
      let offsetY = radius * 1.3;
      let offsetZ = Math.random() * options.length;

      // Pair 1
      aOffset.push(sectionX - carWidth / 2 + offsetX);
      aOffset.push(offsetY);
      aOffset.push(-offsetZ);

      // Pair 2
      aOffset.push(sectionX + carWidth / 2 + offsetX);
      aOffset.push(offsetY);
      aOffset.push(-offsetZ);

      aMetrics.push(radius);
      aMetrics.push(length);
      aMetrics.push(radius);
      aMetrics.push(length);
    }

    instanced.setAttribute(
      "aOffset",
      new THREE.InstancedBufferAttribute(new Float32Array(aOffset), 3)
    );

    instanced.setAttribute(
      "aMetrics",
      new THREE.InstancedBufferAttribute(new Float32Array(aMetrics), 2)
    );

    const vertexShader = `
      attribute vec3 aOffset;
      attribute vec2 aMetrics;
      uniform float uTime;
      uniform float uSpeed;
      uniform float uTravelLength;
      ${options.distortion.getDistortion}
      
      void main() {
        vec3 transformed = position.xyz;
        
        float radius = aMetrics.r;
        float len = aMetrics.g;
        
        // Scale the tube
        transformed.xy *= radius; 
        transformed.z *= len;

        // Animate Z position
        float zOffset = uTime * uSpeed + aOffset.z;
        zOffset = len - mod(zOffset, uTravelLength);

        // Apply offsets
        transformed.z = transformed.z + zOffset;
        transformed.xy += aOffset.xy;
        
        // Apply Distortion
        float progress = abs(transformed.z / uTravelLength);
        transformed.xyz += getDistortion(progress);

        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.);
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const fragmentShader = `
      uniform vec3 uColor;
      void main() {
          vec3 color = vec3(uColor);
          gl_FragColor = vec4(color, 1.);
      }
    `;

    const material = new THREE.ShaderMaterial({
      fragmentShader,
      vertexShader,
      uniforms: Object.assign(
        {
          uColor: { value: new THREE.Color(this.color) },
          uTravelLength: { value: options.length },
          uTime: { value: 0 },
          uSpeed: { value: this.speed }
        },
        options.distortion.uniforms
      )
    });

    // 5. Create Mesh
    let mesh = new THREE.Mesh(instanced, material);
    mesh.frustumCulled = false;

    this.mesh = mesh;
    this.webgl.scene.add(mesh);
  }

  update(time) {
    if(this.mesh) {
      this.mesh.material.uniforms.uTime.value = time;
    }
  }
}