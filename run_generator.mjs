import { spawn } from 'child_process';
import { once } from 'events';

async function main() {
  const serverPath = './node_modules/.bin/mcp-server-spec-driven-development';
  const server = spawn(serverPath, {
    stdio: ['pipe', 'pipe', 'inherit'],
  });

  const requirements = "A web-based, multi-tenant SaaS platform, 'Cyber-62443-Assure,' designed for cybersecurity consultants to guide clients through the IEC 62443 lifecycle. The platform must function as an AI-augmented 'System of Record' for compliance, featuring a visual threat modeling canvas, an OT-specific asset register, and a centralized evidence locker. It must generate C-suite-level reports that translate technical cyber-risk into measurable operational and financial risk, enabling operational resilience for COOs, quantifiable liability for CFOs, and secure digital transformation for CTOs.";

  const request = {
    promptName: 'generate-requirements',
    args: {
      requirements,
    },
  };

  const requestData = JSON.stringify(request);

  server.stdin.write(requestData);
  server.stdin.end();

  let responseData = '';
  server.stdout.on('data', (chunk) => {
    responseData += chunk;
  });

  await once(server, 'close');

  console.log('Server response:', responseData);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
