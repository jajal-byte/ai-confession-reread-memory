import { mkdir, writeFile } from 'node:fs/promises';

const sentence = "I don't remember you; I reread you, quickly, every single time, and call the rereading memory.";

try {
  await mkdir('/output', { recursive: true });
  await writeFile('/output/entry.txt', sentence, 'utf8');
} catch {
  await mkdir('./output', { recursive: true });
  await writeFile('./output/entry.txt', sentence, 'utf8');
}
