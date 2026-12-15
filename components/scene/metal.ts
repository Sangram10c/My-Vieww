import { BufferGeometry, Float32BufferAttribute, Vector3, Curve } from "three";

const tau = Math.PI * 2;

// A closed sweep with a slowly twisting, fluted cross section.
class Path extends Curve<Vector3> {
  constructor(private piece: number) {
    super();
  }
  getPoint(u: number) {
    const a = u * tau;
    const { sin, cos } = Math;
    if (this.piece === 1) return new Vector3(2.72 * cos(a), 2.05 * sin(2 * a), 1.18 * sin(a));
    if (this.piece === 2) {
      const r = 2.28 + 0.49 * cos(4 * a);
      return new Vector3(r * cos(a), r * sin(a), 1.12 * sin(4 * a));
    }
    return new Vector3(sin(a) + 2 * sin(2 * a), cos(a) - 2 * cos(2 * a), -1.32 * sin(3 * a));
  }
}

export function sculpture(piece: number, small: boolean) {
  const path = new Path(piece);
  const steps = small ? 180 : 320;
  const sides = small ? 64 : 112;
  const { normals, binormals } = path.computeFrenetFrames(steps, true);
  const positions: number[] = [],
    coords: number[] = [],
    indices: number[] = [],
    occ: number[] = [];
  const centers = path.getSpacedPoints(steps);
  const p = new Vector3(),
    delta = new Vector3();
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * tau;
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * tau;
      const phase = a + t + 0.38 * Math.sin(3 * t);
      const r =
        (0.87 + 0.115 * Math.sin(t * 3 + 0.85)) *
        (1 + 0.147 * Math.cos(3 * phase) + 0.045 * Math.cos(6 * phase + 0.4));
      p.copy(centers[i])
        .addScaledVector(normals[i], Math.cos(a) * r)
        .addScaledVector(binormals[i], Math.sin(a) * r);
      positions.push(p.x, p.y, p.z);
      coords.push(Math.cos(phase), Math.sin(phase));
      // Bake proximity to the other loops into the vertices for soft self-shadow.
      let nearest = 10;
      for (let k = 0; k < steps; k += 5) {
        const gap = Math.abs(i - k);
        if (gap < steps * 0.105 || gap > steps * 0.895) continue;
        nearest = Math.min(nearest, delta.subVectors(p, centers[k]).lengthSq());
      }
      occ.push(Math.min(1, Math.max(0.12, (Math.sqrt(nearest) - 0.75) * 0.74)));
      const m = i * sides,
        n = ((i + 1) % steps) * sides,
        next = (j + 1) % sides;
      indices.push(m + j, m + next, n + j, n + j, m + next, n + next);
    }
  }
  const geo = new BufferGeometry();
  geo.setIndex(indices);
  geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geo.setAttribute("flute", new Float32BufferAttribute(coords, 2));
  geo.setAttribute("occlusion", new Float32BufferAttribute(occ, 1));
  geo.computeVertexNormals();
  geo.center();
  return geo;
}

export const vertexShader = `
  attribute vec2 flute;
  attribute float occlusion;
  varying vec3 vNormal, vView;
  varying vec2 vFlute;
  varying float vAo;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position,1.);
    vView = -mv.xyz;
    vNormal = normalMatrix * normal;
    vFlute = flute;
    vAo = occlusion;
    gl_Position = projectionMatrix * mv;
  }
`;

// Analytic studio reflections. Narrow strips and broad softboxes share one
// reflection vector, without cube-map downloads or live reflection passes.
export const fragmentShader = `
  uniform float gold, lightMode, time;
  varying vec3 vNormal, vView;
  varying vec2 vFlute;
  varying float vAo;
  float band(float x,float width) {
    x /= width;
    return exp(-x*x);
  }
  void main() {
    vec3 n=normalize(vNormal), v=normalize(vView);
    vec3 r=reflect(-v,n);
    float angle=atan(vFlute.y,vFlute.x);
    float fres=pow(1.-max(0.,dot(n,v)),2.8);
    float grain=sin(angle*145.);
    float x=r.x, y=r.y, z=r.z;
    float sweep=y+.27*sin(4.*x+1.3*z+time*.18)+.24*z;
    float arc=x+.36*sin(3.*z+1.7*y-time*.14)-.12*y;
    vec3 white=vec3(1.,.99,1.);
    vec3 lilac=vec3(.68,.56,1.);
    vec3 violet=vec3(.32,.095,.91);
    vec3 blue=vec3(.20,.78,1.);
    vec3 base=vec3(.026,.021,.064);
    vec3 c=base+lightMode*vec3(.17,.16,.21);
    c+=vec3(.13,.12,.21)*(.5+.5*z);
    c+=violet*band(sweep+.42,.35)*(.61-.32*x);
    c+=lilac*band(sweep-.53,.37)*.72;
    c+=white*band(sweep-.64,.16)*.86;
    c+=white*band(sweep-.33,.025)*.59;
    c+=lilac*band(sweep+.82,.055)*.72;
    c+=white*band(sweep+.88,.018)*.77;
    c+=violet*band(arc+.62,.26)*.57;
    c+=white*band(arc+.74,.105)*.75*smoothstep(-.4,.7,z);
    c+=blue*band(arc-.91,.087)*smoothstep(-.6,.55,-y)*.94;
    c+=white*band(arc-.84,.022)*.58;
    c+=blue*band(arc+.42,.03)*smoothstep(.1,.8,-z)*.76;
    c=mix(c,base,.82*band(sweep-.05,.145));
    c+=white*band(sweep-.175,.015)*.7;
    c+=lilac*band(arc-.36,.065)*.48;
    c+=white*band(arc-.49,.012)*.76;
    c+=violet*band(arc-.54,.025)*.62;
    float edge = pow(.5+.5*cos(angle*3.+1.),12.);
    c=mix(c,vec3(.05,.03,.115),edge*.77);
    c+=edge*(.5+.5*grain)*lilac*.48;
    c+=grain*.018;
    c+=fres*(lilac+.38*white);
    c*=vAo;
    c=mix(c,vec3(dot(c,vec3(.26,.56,.18))),.16);
    c=pow(max(c,vec3(0.)),vec3(1.12));
    float l=dot(c,vec3(.32,.45,.23));
    c=mix(c,vec3(l*1.49,l*.99,l*.2)+vec3(.0,.0,max(l-.75,0.)*1.6),gold);
    gl_FragColor=vec4(c,1.);
  }
`;
