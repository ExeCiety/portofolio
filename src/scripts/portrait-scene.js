import {
  BoxGeometry, Group, Mesh, MeshBasicMaterial, OrthographicCamera,
  PlaneGeometry, Scene, SRGBColorSpace, Texture, WebGLRenderer,
} from 'three';

const extent = 1.78;
const neutralYaw = -.068;

export function createPortraitScene(canvas, image) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-extent, extent, extent, -extent, .1, 20);
  camera.position.z = 7;

  const photo = new Texture(image);
  photo.colorSpace = SRGBColorSpace;
  photo.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  photo.needsUpdate = true;

  const rim = new Mesh(new BoxGeometry(2.92, 2.92, .22), [
    '#6d5146', '#6d5146', '#866557', '#4f3c36', '#3b2e29', '#43332c',
  ].map(color => new MeshBasicMaterial({ color })));
  const mat = new Mesh(new BoxGeometry(2.83, 2.83, .045), new MeshBasicMaterial({ color: '#eddfce' }));
  mat.position.z = .123;
  const width = 2.79 * image.naturalWidth / image.naturalHeight;
  const print = new Mesh(new PlaneGeometry(width, 2.79), new MeshBasicMaterial({ map: photo }));
  print.position.z = .151;

  const frame = new Group();
  frame.add(rim, mat, print);
  scene.add(frame);

  return {
    resize(width, height, pixelRatio) {
      const aspect = width / height;
      camera.right = extent * Math.max(1, aspect);
      camera.left = -camera.right;
      camera.top = extent * Math.max(1, 1 / aspect);
      camera.bottom = -camera.top;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
    },
    draw(pitch, yaw) {
      frame.rotation.set(pitch * .23, neutralYaw + yaw * .45, -yaw * .025);
      renderer.render(scene, camera);
    },
    dispose() {
      photo.dispose();
      for (const mesh of frame.children) {
        mesh.geometry.dispose();
        for (const material of [mesh.material].flat()) material.dispose();
      }
      renderer.dispose();
    },
  };
}
