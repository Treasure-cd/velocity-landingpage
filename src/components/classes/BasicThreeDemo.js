import * as THREE from "three";

export class BasicThreeDemo {
  constructor(container) {
    this.container = container;
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });
    
    this.renderer.setSize(container.offsetWidth, container.offsetHeight, false);
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));

    container.append(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(
      40,
      container.offsetWidth / container.offsetHeight,
      0.1,
      10000
    );
    
    this.scene = new THREE.Scene();
    this.clock = new THREE.Clock();
    this.assets = {};
    this.disposed = false;
    this.rafId = null;
    this.tick = this.tick.bind(this);
    this.init = this.init.bind(this);
    this.onResize = this.onResize.bind(this);
  }

  loadAssets() {
    return new Promise((resolve, reject) => {
      resolve();
    });
  }

  init() {
    this.tick();
  }

  getViewSizeAtDepth(depth = 0) {
    const fovInRadians = (this.camera.fov * Math.PI) / 180;
    const height = Math.abs(
      (this.camera.position.z - depth) * Math.tan(fovInRadians / 2) * 2
    );
    return { width: height * this.camera.aspect, height };
  }

  dispose() {
    this.disposed = true;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }

    if (this.renderer && this.renderer.domElement.parentNode) {
      this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
    }
    
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }
  }

  onResize() {
    
  }

  update(delta) {
    
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  tick() {
    if (this.disposed) return;

    const canvas = this.renderer.domElement;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    

    if (canvas.width !== width || canvas.height !== height) {
      this.renderer.setSize(width, height, false);
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.onResize();
    }

    const delta = this.clock.getDelta();
    this.update(delta);
    this.render();
    
    this.rafId = requestAnimationFrame(this.tick);
  }
}