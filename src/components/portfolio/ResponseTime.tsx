import styles from "./diagram.module.css";

const BEFORE_SECONDS = 3.7;
const AFTER_SECONDS = 0.6;

export default function ResponseTime() {
  return (
    <figure className={styles.response}>
      <figcaption>
        <strong>Peak guest acknowledgement time</strong>
        <span>Measured in a simulation of 2,000 guest requests, before and after batching commits.</span>
      </figcaption>
      <dl>
        <div>
          <dt>Before</dt>
          <dd><span style={{ width: "100%" }} aria-hidden="true" /> {BEFORE_SECONDS}s</dd>
        </div>
        <div data-after>
          <dt>After</dt>
          <dd><span style={{ width: `${(AFTER_SECONDS / BEFORE_SECONDS) * 100}%` }} aria-hidden="true" /> ~{AFTER_SECONDS}s</dd>
        </div>
      </dl>
    </figure>
  );
}
