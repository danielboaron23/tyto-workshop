import { Asset } from "./asset";

/**
 * Card illustrations. Each one fills the 68x64 illustration box of a PreparationCard
 * and is made of the Figma files, placed where Figma places them.
 */

// "Illustration=self checkup_25" (0:1505) is exported by Figma as 16 separate vectors.
// [file index, inset of the layer inside the frame, inset of the file inside the layer]
const SELF_CHECKUP_LAYERS: Array<[number, number, number, string, string?]> = [
  [48.6477, 29.4498, 0, "48.99% -0.06% -0.01% 22.07%"],
  [56.3081, 34.1264, 1, "0.17% 4.68% 40.71% 5.06%"],
  [21.6577, 20.6763, 2, "26.78% 1.44% 39.33% 65.63%", "-2.86% -2.72%"],
  [14.6311, 3.28183, 3, "56.91% 2.3% 39.34% 76.03%", "-25.82% -4.13% -25.81% -4.13%"],
  [14.3784, 10.5024, 4, "36.41% 7.22% 47.34% 71.52%", "-5.95% -4.21%"],
  [4.12997, 1.25591, 5, "30.37% 15.43% 69.39% 79.75%", "-402.89% -18.54%"],
  [12.8576, 9.21812, 6, "37.66% 6.55% 46.37% 72.83%"],
  [3.79914, 3.1798, 7, "26.17% 43.16% 70.26% 52.54%", "-27.09% -20.83% -27.08% -20.83%"],
  [28.1961, 32.1831, 8, "20.98% 23.6% 25.21% 32.98%", "-1.8% -2.06%"],
  [12.0885, 8.07612, 9, "79.96% 64.48% 7.99% 17.94%", "-8.03% -5.09%"],
  [12.3323, 16.5687, 10, "50.01% 65.69% 23.22% 16.33%", "-3.62% -4.98%"],
  [10.7824, 8.76063, 11, "50.01% 83.67% 36.75% 0.84%", "-7.31% -5.78%"],
  [11.6357, 15.3467, 12, "56.63% 74.57% 18.72% 8.57%", "-3.93% -5.31%"],
  [13.8766, 24.6273, 13, "8.29% 57.27% 50.98% 22.28%", "-2.38% -4.38%"],
  [12.1858, 13.7037, 14, "4.99% 44.05% 73.2% 38.21%", "-4.44% -5.05%"],
  [13.8886, 12.4312, 15, "7.18% 33.52% 73.22% 46.01%", "-4.94% -4.37%"],
];

/** Hand holding the Tyto device ("Pair your Tyto", "Pair external devices"). */
export function SelfCheckupIllustration() {
  return (
    <div className="absolute left-[5.6%] right-[2.66%] top-[calc(50%+0.41px)] h-[57.724px] -translate-y-1/2 overflow-clip">
      {SELF_CHECKUP_LAYERS.map(([width, height, index, layerInset, fileInset]) => (
        <div key={index} className="absolute" style={{ inset: layerInset }}>
          <div className="absolute" style={{ inset: fileInset ?? "0" }}>
            <Asset name={`illustration-self-checkup-${String(index).padStart(2, "0")}`} width={width} height={height} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Two linked provider cards ("Add another provider"). */
export function MergeProvidersIllustration() {
  return <Asset name="illustration-merge-providers" width={68} height={64} className="absolute inset-0" />;
}

/** Graduation cap ("Academy"). */
export function AcademyIllustration() {
  return (
    <Asset
      name="illustration-academy"
      width={61.2466}
      height={54.5552}
      className="absolute left-[calc(50%-0.28px)] top-[calc(50%-0.18px)] -translate-x-1/2 -translate-y-1/2"
    />
  );
}

/** Lifebuoy on a hand ("Need Help"). */
export function SupportIllustration() {
  return (
    <Asset
      name="illustration-support"
      width={57.228}
      height={59.843}
      className="absolute left-[calc(50%-0.39px)] top-[calc(50%+0.47px)] -translate-x-1/2 -translate-y-1/2"
    />
  );
}
