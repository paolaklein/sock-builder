import styles from "./BuilderPage.module.css";
import { useState } from "react";

type Mode = "known" | "calculate";
type SizeMode = "shoe" | "measurements";
type KnownFields = {
  stitches: string;
  legLength: string;
  footLength: string;
};
type CalculateFields = {
  stitchGauge: string;
  shoeSize: string;
  footLength: string;
  footCircumference: string;
  legLength: string;
  ease: string;
};

export default function BuilderPage() {
  const [mode, setMode] = useState<Mode>("known");
  const [size, setSize] = useState<SizeMode>("shoe");
  const [known, setKnown] = useState<KnownFields>({
    stitches: "",
    legLength: "",
    footLength: "",
  });
  const [calculate, setCalculate] = useState<CalculateFields>({
    stitchGauge: "",
    shoeSize: "",
    footLength: "",
    footCircumference: "",
    legLength: "",
    ease: "10",
  });
  return <div className={styles.page}>
    <h2>Builder</h2>
    <fieldset className={styles.choice}>
      <legend>Choose your Mode</legend>
      <span>
        <input type="radio" id="mode-known" name="mode" value="known" checked={mode === "known"} onChange={() => setMode("known")} />
        <label htmlFor="mode-known">I know my stitch count</label>
      </span>
      <span>
        <input type="radio" id="mode-calculate" name="mode" value="calculate" checked={mode === "calculate"} onChange={() => setMode("calculate")} />
        <label htmlFor="mode-calculate">I only have measurements</label>
      </span>
    </fieldset>

    {mode === "known" && (
      <div id="known-mode" className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="stitches">Total stitches</label>
          <input type="number" id="stitches" value={known.stitches} onChange={(e) => setKnown({ ...known, stitches: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label htmlFor="known-legLength">Leg Length (cm)</label>
          <input type="number" id="known-legLength" value={known.legLength} onChange={(e) => setKnown({ ...known, legLength: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label htmlFor="known-footLength">Foot Length (cm)</label>
          <input type="number" id="known-footLength" value={known.footLength} onChange={(e) => setKnown({ ...known, footLength: e.target.value })} />
        </div>
      </div>)}

    {mode === "calculate" && (
      <div id="calculate-mode" className={styles.fields}>
        <div className={styles.field}>
          <label htmlFor="stitchGauge">Stitch gauge (sts/10cm)</label>
          <input type="number" id="stitchGauge" value={calculate.stitchGauge} onChange={(e) => setCalculate({ ...calculate, stitchGauge: e.target.value })} />
        </div>
        <fieldset className={styles.choice}>
          <legend>Choose your Size</legend>
          <span>
            <input type="radio" id="shoe-size" name="size" value="shoe" checked={size === "shoe"} onChange={() => setSize("shoe")} />
            <label htmlFor="shoe-size">Shoe Size</label>
          </span>
          <span>
            <input type="radio" id="measurements-size" name="size" value="measurements" checked={size === "measurements"} onChange={() => setSize("measurements")} />
            <label htmlFor="measurements-size">Measurements</label>
          </span>
        </fieldset>
        {size === "shoe" && (
          <div className={styles.field}>
            <label htmlFor="shoeSize">Shoe Size (EU)</label>
            <input type="number" id="shoeSize" value={calculate.shoeSize} onChange={(e) => setCalculate({ ...calculate, shoeSize: e.target.value })} />
          </div>
        )}

        {size === "measurements" && (
          <>
            <div className={styles.field}>
              <label htmlFor="measurements-footLength">Foot Length (cm)</label>
              <input type="number" id="measurements-footLength" value={calculate.footLength} onChange={(e) => setCalculate({ ...calculate, footLength: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label htmlFor="measurements-footCircumference">Foot Circumference (cm)</label>
              <input type="number" id="measurements-footCircumference" value={calculate.footCircumference} onChange={(e) => setCalculate({ ...calculate, footCircumference: e.target.value })} />
            </div>
          </>
        )}

        <div className={styles.field}>
          <label htmlFor="calculate-legLength">Leg Length (cm)</label>
          <input type="number" id="calculate-legLength" value={calculate.legLength} onChange={(e) => setCalculate({ ...calculate, legLength: e.target.value })} />
        </div>
        <div className={styles.field}>
          <label htmlFor="ease">Ease (%)</label>
          <input type="number" id="ease" value={calculate.ease} onChange={(e) => setCalculate({ ...calculate, ease: e.target.value })} />
        </div>
      </div>
    )}

    <fieldset className={styles.options}>
      <legend>Pattern</legend>
      <div className={styles.field}>
        <label htmlFor="cuffRib">Cuff rib</label>
        <select id="cuffRib">
          <option value="1x1">1x1 rib</option>
          <option value="2x2">2x2 rib</option>
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="heelType">Heel Type</label>
        <select id="heelType">
          <option value="1">Short row</option>
          <option value="2">Flap and gusset</option>
          <option value="3">Afterthought</option>
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="toeType">Toe Type</label>
        <select id="toeType">
          <option value="1">Wedge</option>
          <option value="2">Round</option>
          <option value="3">Square</option>
        </select>
      </div>
    </fieldset>

    <div className={styles.result}>
      Results:
      Stitches: <span id="result-stitches"></span>
      Leg Length: <span id="result-legLength"></span>
      Foot Length: <span id="result-footLength"></span>
    </div>
    <button>Download PDF</button>
    <div>
      Pattern preview
    </div>

  </div>
}