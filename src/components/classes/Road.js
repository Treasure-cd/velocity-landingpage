import * as THREE from "three";

export class Road {
  constructor(webgl, options) {
    this.webgl = webgl;
    this.options = options;
  }

  init() {
    const options = this.options;
    const geometry = new THREE.PlaneGeometry(
      options.width,
      options.length,
      20,
      200
    );

    // Inject distortion code directly into vertex shader
    const vertexShader = `
      uniform float uTravelLength;
      uniform float uTime;
      ${options.distortion.getDistortion}
      
      void main(){
        vec3 transformed = position.xyz;
        
        float progress = (transformed.y + uTravelLength / 2.) / uTravelLength;
        vec3 distortion = getDistortion(progress);
        transformed.x += distortion.x;
        transformed.z += distortion.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed.xyz, 1.);
      }
    `;

    const fragmentShader = `
      uniform vec3 uColor;
      void main(){
        gl_FragColor = vec4(uColor, 1.);
      }
    `;

    const material = new THREE.ShaderMaterial({
      fragmentShader,
      vertexShader,
      uniforms: Object.assign(
        {
          uColor: { value: new THREE.Color(0x101012) },
          uTime: { value: 0 },
          uTravelLength: { value: options.length }
        },
        options.distortion.uniforms
      )
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.z = -options.length / 2;

    this.webgl.scene.add(mesh);
    this.mesh = mesh;
  }

  update(time) {
    if(this.mesh) {
      this.mesh.material.uniforms.uTime.value = time;
    }
  }
}