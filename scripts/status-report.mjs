import fs from 'node:fs';
import path from 'node:path';

const filePath = path.join(process.cwd(), 'data', 'implementation-status.json');
const status = JSON.parse(fs.readFileSync(filePath, 'utf8'));

console.log(`\n${status.project}`);
console.log(`SOT version: ${status.sot_version}`);
console.log(`Current status: ${status.current_status}\n`);

for (const phase of status.phases) {
  console.log(`- ${phase.name}: ${phase.status}`);
}

console.log('\nApproval gate: setiap phase harus disetujui user sebelum lanjut.\n');
