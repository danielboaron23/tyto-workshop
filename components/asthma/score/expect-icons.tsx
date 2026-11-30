import { Asset } from "@/components/asset";

/**
 * The 32px icons of the score intro screen, made of the Figma files, placed where Figma places them.
 * [file, width, height, inset of the layer inside the 32px frame, inset of the file inside the layer]
 */
type IconLayer = [name: string, width: number, height: number, layerInset: string, fileInset?: string];

function LayeredIcon({ layers }: { layers: IconLayer[] }) {
  return (
    <span aria-hidden className="relative block size-8 shrink-0 overflow-clip">
      {layers.map(([name, width, height, layerInset, fileInset]) => (
        <span key={name} className="absolute block" style={{ inset: layerInset }}>
          <span className="absolute block" style={{ inset: fileInset ?? "0" }}>
            <Asset name={name} width={width} height={height} />
          </span>
        </span>
      ))}
    </span>
  );
}

/** Clinician ("A quick, clinically backed asthma check-in"). Figma node 0:22930. */
export function ClinicianIcon() {
  return <LayeredIcon layers={[["score-icon-clinician", 21.6416, 30.0163, "5% 19.53% 4.32% 15.96%", "-1.72% -2.42%"]]} />;
}

/** Checklist ("Includes the Asthma Control Test..."). Figma node 0:22946. */
export function QuestionnaireIcon() {
  return <LayeredIcon layers={[["score-icon-questionnaire", 22.3333, 29.8391, "5% 16.67% 4.88% 16.67%", "-1.73% -2.34%"]]} />;
}

/** Hands holding a heart ("You'll get your ACT score..."). Figma node 0:22968, exported by Figma as 6 vectors. */
export function MedicalSupportIcon() {
  return (
    <LayeredIcon
      layers={[
        ["score-icon-support-1", 20.2257, 18.2217, "10.91% 19.43% 35.27% 20.49%", "-2.9% -2.6%"],
        ["score-icon-support-2", 13.0596, 16.9906, "45.03% 7.46% 5% 54.86%", "-3.13% -4.15% -3.13% -4.16%"],
        ["score-icon-support-3", 13.0596, 16.9906, "45.03% 53.98% 5% 8.33%", "-3.13% -4.16% -3.13% -4.15%"],
        ["score-icon-support-4", 7.52599, 7.52362, "27.55% 39.28% 52.06% 40.33%", "-7.66%"],
        ["score-icon-support-5", 5.21481, 6.53899, "5.16% 74.04% 77.54% 12.79%", "-9.03% -11.87%"],
        ["score-icon-support-6", 6.36942, 8.38046, "5% 9.57% 71.94% 73.65%", "-6.78% -9.31%"],
      ]}
    />
  );
}

/** Red "i" next to the disclaimer. Figma node 0:22988. */
export function InfoIcon() {
  return <LayeredIcon layers={[["score-icon-info", 8.36205, 19.7647, "17.65% 35.63% 20.59% 38.24%"]]} />;
}
