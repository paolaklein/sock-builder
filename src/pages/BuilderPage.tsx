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
type PatternOptions = {
  cuffRib: "1x1" | "2x2";
  heel: "flapGusset" | "shortRow" | "afterthought";
  toe: "wedge" | "star";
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
  const [options, setOptions] = useState<PatternOptions>({
    cuffRib: "1x1",
    heel: "flapGusset",
    toe: "wedge",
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
        <select id="cuffRib" value={options.cuffRib} onChange={(e) => setOptions({
          ...options, cuffRib: e.target.value as
            PatternOptions["cuffRib"]
        })}>
          <option value="1x1">1x1 rib</option>
          <option value="2x2">2x2 rib</option>
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="heelType">Heel Type</label>
        <select id="heelType" value={options.heel} onChange={(e) => setOptions({
          ...options, heel: e.target.value as PatternOptions["heel"]
        })}>
          <option value="flapGusset">Heel flap and gusset</option>
          <option value="shortRow">Short-row heel</option>
          <option value="afterthought">Afterthought</option>
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="toeType">Toe Type</label>
        <select id="toeType" value={options.toe} onChange={(e) => setOptions({
          ...options, toe: e.target.value as PatternOptions["toe"]
        })}>
          <option value="wedge">Wedge toe</option>
          <option value="star">Star toe</option>
        </select>
      </div>
    </fieldset>

    <fieldset className={styles.result}>
      <legend>Results</legend>
      <dl className={styles.resultList}>
        <dt>Stitches</dt>
        <dd id="result-stitches">–</dd>
        <dt>Leg length</dt>
        <dd id="result-legLength">–</dd>
        <dt>Foot length</dt>
        <dd id="result-footLength">–</dd>
      </dl>
    </fieldset>

    <button type="button" className={styles.download} disabled>
      Download PDF
    </button>

    <section>
      <h3>Pattern preview</h3>
      <p>Fill in the fields above to see your pattern.</p>
    </section>

  </div>
}