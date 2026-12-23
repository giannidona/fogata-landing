// Achica los GLB de modelos.py: menos triángulos donde no se nota, números más cortos y compresión meshopt.
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { weld, simplify, meshopt, dedup, prune } from "@gltf-transform/functions";
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from "meshoptimizer";
import fs from "node:fs";
const [src, out] = process.argv.slice(2);
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ "meshopt.encoder": MeshoptEncoder, "meshopt.decoder": MeshoptDecoder });
fs.mkdirSync(out, { recursive: true });
let total = 0;
for (const f of fs.readdirSync(src).filter((f) => f.endsWith(".glb"))) {
  const doc = await io.read(`${src}/${f}`);
  const isla = f === "isla.glb";
  await doc.transform(weld(), simplify({ simplifier: MeshoptSimplifier, ratio: isla ? 0.45 : 0.5, error: isla ? 0.0012 : 0.004 }), dedup(), prune({ keepAttributes: true }), meshopt({ encoder: MeshoptEncoder, level: "high", quantizePosition: 14, quantizeColor: 10 }));
  const tris = doc.getRoot().listMeshes().flatMap((m) => m.listPrimitives()).reduce((n, p) => n + p.getIndices().getCount() / 3, 0);
  const b = await io.writeBinary(doc); fs.writeFileSync(`${out}/${f}`, b); total += b.length;
  console.log(f.padEnd(24), Math.round(tris), "tri", (b.length / 1024).toFixed(0) + " KB");
}
console.log("total", (total / 1024).toFixed(0), "KB");
