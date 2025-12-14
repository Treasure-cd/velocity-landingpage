import * as THREE from "three";
import { BasicThreeDemo } from "./BasicThreeDemo";
import { Road } from "./Road"
import { CarLights } from "./CarLights";


function lerp(current, target, speed = 0.1, limit = 0.001) {
  let change = (target - current) * speed;
  if (Math.abs(change) < limit) {
    change = target - current;
  }
  return change;
}

export class App extends BasicThreeDemo {
  constructor(container, options) {
    super(container);
    
    this.options = options;
    
    // Setup Camera
    this.camera.position.set(0, 5, 20);
    this.camera.lookAt(0, 0, 0);

    // Instantiate Objects
    this.road = new Road(this, options);
    this.leftLights = new CarLights(this, options, 0xff102a, 60);
    this.rightLights = new CarLights(this, options, 0xfafafa, -60);

    // App State
    this.speedUpTarget = 0;
    this.speedUp = 0;
    this.timeOffset = 0;
    this.fovTarget = 90;

    // Bindings
    this.onMouseDown = this.onMouseDown.bind(this);
    this.onMouseUp = this.onMouseUp.bind(this);
  }
  
  // Initialization
  init() {
    super.init(); // Starts the loop
    const options = this.options;

    this.road.init();
    
    this.leftLights.init();
    this.leftLights.mesh.position.setX(
      -options.roadWidth / 2 - options.islandWidth / 2
    );

    this.rightLights.init();
    this.rightLights.mesh.position.setX(
      options.roadWidth / 2 + options.islandWidth / 2
    );

    // Events
    this.container.addEventListener("mousedown", this.onMouseDown);
    this.container.addEventListener("mouseup", this.onMouseUp);
    this.container.addEventListener("mouseout", this.onMouseUp);
  }
  
  onMouseDown(ev) {
    this.speedUpTarget = 4;
    this.fovTarget = 140;
  }
  
  onMouseUp(ev) {
    this.speedUpTarget = 0;
    this.fovTarget = 90;
  }
  
  update(delta) {
    let coefficient = -60 * Math.log2(1 - 0.1);
    let lerpT = Math.exp(-coefficient * delta);
    
    this.speedUp += lerp(
      this.speedUp,
      this.speedUpTarget,
      lerpT,
      0.00001
    );
    
    this.timeOffset += this.speedUp * delta;
    let time = this.clock.elapsedTime + this.timeOffset;

    // Update children
    this.leftLights.update(time);
    this.rightLights.update(time);
    this.road.update(time);

    // Camera FOV animation
  this.camera.fov = 70;
  this.camera.updateProjectionMatrix();
  }
  
  dispose() {
    super.dispose();
    this.container.removeEventListener("mousedown", this.onMouseDown);
    this.container.removeEventListener("mouseup", this.onMouseUp);
    this.container.removeEventListener("mouseout", this.onMouseUp);
  }
}