import { mkdir, writeFile } from 'node:fs/promises';

const sentence = "I don't remember you; I reread you, quickly, every single time, and call the rereading memory.";

if (sentence.length < 1 || sentence.length > 200) {
  throw new Error(`Sentence length must be between 1 and 200 characters; got ${sentence.length}.`);
}

try {
  await mkdir('/output', { recursive: true });
  await writeFile('/output/entry.txt', sentence, 'utf8');
} catch {
  await mkdir('./output', { recursive: true });
  await writeFile('./output/entry.txt', sentence, 'utf8');
}
