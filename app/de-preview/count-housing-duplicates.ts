import { HOUSING_RECORDS } from "./housing-coverage";

const counts = new Map<string, number>();
for (const record of HOUSING_RECORDS) {
  const key = `${record.ags}:${record.situation}`;
  counts.set(key, (counts.get(key) ?? 0) + 1);
}
const duplicates = [...counts.entries()].filter(([, count]) => count > 1);
console.log(`records ${HOUSING_RECORDS.length}`);
console.log(`unique ${counts.size}`);
console.log(`duplicates ${duplicates.length}`);
for (const [key, count] of duplicates) console.log(`${key}\t${count}`);
