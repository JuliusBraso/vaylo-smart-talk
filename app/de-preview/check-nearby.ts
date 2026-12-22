import { MUNICIPALITY_LINES } from "./municipality-index";
import { coverageStatus } from "./housing-coverage";

const wanted = ["Frechen", "Hürth", "Pulheim", "Bergisch Gladbach"];
for (const line of MUNICIPALITY_LINES) {
  const [ags, name, land] = line.split("\t");
  if (wanted.some((item) => (name ?? "").startsWith(item))) {
    console.log([
      ags,
      name,
      land,
      coverageStatus(ags ?? "", "arrival"),
      coverageStatus(ags ?? "", "same"),
      coverageStatus(ags ?? "", "other"),
      coverageStatus(ags ?? "", "leave"),
    ].join("\t"));
  }
}
