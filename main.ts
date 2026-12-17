// JSON Cleanup Sprint: keep the first record per id, sort by numeric id.
// Node.js 22, standard library only. Reads a JSON array from stdin,
// writes the cleaned JSON array to stdout with every field preserved.

type Record_ = { id: number; [key: string]: unknown };

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function cleanup(records: Record_[]): Record_[] {
  const seen = new Set<number>();
  const kept: Record_[] = [];
  for (const record of records) {
    if (!seen.has(record.id)) {
      seen.add(record.id);
      kept.push(record);
    }
  }
  // Numeric sort: negatives order correctly, unlike a string compare.
  kept.sort((a, b) => a.id - b.id);
  return kept;
}

async function main(): Promise<void> {
  const text = await readStdin();
  const records = JSON.parse(text) as Record_[];
  process.stdout.write(JSON.stringify(cleanup(records)) + "\n");
}

main();
