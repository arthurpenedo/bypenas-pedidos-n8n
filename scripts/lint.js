// Confere a sintaxe de todo .js do projeto (node --check), sem dependência externa.
// Os nós Code do n8n são montados a partir de src/, então um erro de sintaxe só apareceria dentro do n8n.
const { readdirSync } = require("node:fs");
const { join } = require("node:path");
const { spawnSync } = require("node:child_process");

const raiz = join(__dirname, "..");
let erros = 0;
let total = 0;
for (const pasta of ["src", "scripts", "tests"]) {
  for (const nome of readdirSync(join(raiz, pasta)).filter((n) => n.endsWith(".js"))) {
    total += 1;
    const r = spawnSync(process.execPath, ["--check", join(raiz, pasta, nome)], { encoding: "utf8" });
    if (r.status !== 0) {
      erros += 1;
      console.error(`${pasta}/${nome}:\n${r.stderr}`);
    }
  }
}
console.log(`${total - erros}/${total} arquivos com sintaxe válida`);
process.exit(erros ? 1 : 0);
