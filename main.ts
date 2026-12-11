import { writeFileSync } from "node:fs";

const entry = `BR540-inspired home blend (original, not a commercial copy)
Weigh, don't drop-count. Concentrate 2.00g: Ambroxan 10% in DPG (ambergris effect) 0.60g; Hedione 0.30g; ethyl maltol 10% in DPG (sugar-cane sweetness) 0.30g; jasmine absolute 10% 0.20g; fir balsam absolute 10% 0.15g; amberwood 10% 0.10g; saffron tincture 1% 0.10g; cedarwood Atlas 0.10g; vanillin 10% 0.10g; oakmoss absolute 10% 0.05g. Sum = 2.00g. Add perfumer's alcohol 96% 8.00g; total 10.00g = 20% parfum. Buy at a perfume-supply shop.
Mix base first (ambroxan, amberwood, fir, cedar, oakmoss, vanillin), then Hedione + jasmine, ethyl maltol next, saffron last so it stays glowing, not medicinal. Hedione lifts jasmine; ambroxan leads because ethyl maltol quickly turns cotton-candy. Shake 30 seconds.
Rest dark/cool 21-28 days. Test on paper weekly; wear when two weekly drydowns smell the same - sweet amber first, dry woods last. Use 2 sprays; store sealed, cool/dark. Patch-test first; never on broken skin.`;

const outPath = process.env.OUTPUT_PATH || "/output/entry.txt";
writeFileSync(outPath, entry);
