"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Headset,
  DoorOpen,
  GitBranch,
  Pause,
  Play,
  MessageSquareReply,
  RotateCcw,
  BedDouble,
  Zap,
} from "lucide-react";
import styles from "./diagram.module.css";
import ui from "./ui.module.css";

const stages = [
  {
    label: "Guest request",
    caption: "Voice or chat",
    Icon: Headset,
    title: "A guest speaks or types",
    detail: "The concierge accepts voice and chat requests in real time and keeps enough conversation context to understand a follow-up.",
    note: "Conversation history is scoped to the room and stay.",
  },
  {
    label: "Room context",
    caption: "Room & stay",
    Icon: BedDouble,
    title: "Identify the room and stay",
    detail: "The room and stay determine which conversation history to load and where to route the request.",
    note: "AI evaluations tested that conversations stay isolated between rooms.",
  },
  {
    label: "Tool routing",
    caption: "LLM tool calls",
    Icon: GitBranch,
    title: "Choose the right tool",
    detail: "The model turns the guest’s request into a tool call. Event-driven workers run the tool and handle automation.",
    note: "Workers limit retries and reconcile failed jobs.",
  },
  {
    label: "Hotel action",
    caption: "Controls & services",
    Icon: DoorOpen,
    title: "Carry out the request",
    detail: "The tool can control a connected device in the room or hand off the request to a hotel service.",
    note: "The wider platform connects to hotel systems through Oracle OPERA/OHIP.",
  },
  {
    label: "Guest update",
    caption: "Acknowledgement",
    Icon: MessageSquareReply,
    title: "Acknowledge the request",
    detail: "Batching commits cut peak guest acknowledgement from 3.7 seconds to about 0.6 seconds in a simulation of 2,000 requests.",
    note: "The metric tracks when the guest receives an acknowledgement.",
  },
];

const stageDuration = 2200;
const hopDuration = 410;
const lastStep = stages.length - 1;

export default function ConciergeDiagram({ title }: { title: string }) {
  const [index, setIndex] = useState(0);
  const [playbackRun, setPlaybackRun] = useState(0);
  const playing = playbackRun !== 0;
  const diagram = useRef<HTMLDivElement>(null);
  const packet = useRef<HTMLSpanElement>(null);
  const nodes = useRef<Array<HTMLButtonElement | null>>([]);
  const animation = useRef<Animation | null>(null);
  const stage = stages[index];

  const moveRequest = useCallback((from: number, next: number) => {
    animation.current?.cancel();
    setIndex(next);

    if (from === next || !diagram.current || !packet.current ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const board = diagram.current.getBoundingClientRect();
    const path = nodes.current.slice(Math.min(from, next), Math.max(from, next) + 1);
    if (next < from) path.reverse();

    const points = path.map((node) => {
      if (!node) return null;
      const rect = node.getBoundingClientRect();
      const x = rect.left - board.left + rect.width / 2;
      const y = rect.top - board.top + rect.height / 2;
      return `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    });
    const hops = points.length - 1;
    const keyframes = points.slice(0, -1).flatMap((start, hop) => {
      const end = points[hop + 1];
      if (!start || !end) return [];
      const edge = next > from ? from + hop : from - hop - 1;
      const color = edge === lastStep - 1 ? "var(--pf-response)" : "var(--pf-request)";
      return [
        { transform: start, offset: hop / hops, color, opacity: 1 },
        { transform: end, offset: (hop + 1) / hops, color, opacity: 1 },
      ];
    });

    if (keyframes.length === 0) return;
    animation.current = packet.current.animate(keyframes, {
      duration: hopDuration + (hops - 1) * 210,
      easing: "ease-in-out",
    });
  }, []);

  useEffect(() => {
    if (playbackRun === 0) return;

    const timer = window.setTimeout(() => {
      if (index === lastStep) setPlaybackRun(0);
      else moveRequest(index, index + 1);
    }, index === lastStep ? hopDuration : stageDuration);

    return () => window.clearTimeout(timer);
  }, [index, moveRequest, playbackRun]);

  const chooseStep = useCallback((next: number) => {
    setPlaybackRun(0);
    moveRequest(index, next);
  }, [index, moveRequest]);

  const replay = useCallback(() => {
    moveRequest(0, 0);
    setPlaybackRun((run) => run + 1);
  }, [moveRequest]);

  const togglePlayback = useCallback(() => {
    if (playing) {
      if (animation.current?.playState === "running") animation.current.pause();
      setPlaybackRun(0);
    } else if (animation.current?.playState === "paused") {
      animation.current.play();
      setPlaybackRun(1);
    } else if (index === lastStep) {
      replay();
    } else {
      setPlaybackRun(1);
    }
  }, [index, playing, replay]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    if (event.key === "ArrowLeft" && index > 0) chooseStep(index - 1);
    else if (event.key === "ArrowRight" && index < lastStep) chooseStep(index + 1);
    else if (event.key.toLowerCase() === "r") replay();
    else return;

    event.preventDefault();
  }

  return (
    <section className={styles.case} aria-labelledby="diagram-title" onKeyDown={handleKeyDown}>
      <div className={styles.frame}>
        <div ref={diagram} className={styles.board}>
          <div className={styles.grid} aria-hidden="true" />
          <div className={styles.boardHeader}>
            <h2 id="diagram-title">{title}</h2>
            <div className={styles.playback} role="group" aria-label="Walkthrough playback">
              <button type="button" className={ui.button} onClick={replay}>
                <RotateCcw size={15} aria-hidden="true" /> Replay
              </button>
              <button type="button" className={ui.primary} onClick={togglePlayback}>
                {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                {playing ? "Pause" : "Play"}
              </button>
            </div>
          </div>

          <ol className={styles.nodes} aria-label="Request flow">
            {stages.map(({ label, caption, Icon }, itemIndex) => (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => chooseStep(itemIndex)}
                  aria-current={index === itemIndex ? "step" : undefined}
                  className={styles.node}
                  ref={(node) => { nodes.current[itemIndex] = node; }}
                >
                  <span className={styles.nodeIcon} aria-hidden="true"><Icon size={25} strokeWidth={1.7} /></span>
                  <strong>{label}</strong>
                  <small>{caption}</small>
                </button>
                {itemIndex < lastStep && (
                  <span
                    className={styles.connector}
                    data-flow={itemIndex === lastStep - 1 ? "response" : "request"}
                    data-traversed={itemIndex < index}
                    aria-hidden="true"
                  />
                )}
              </li>
            ))}
          </ol>

          <span ref={packet} className={styles.packet} aria-hidden="true" />
          <div className={styles.boardFooter}>
            <ul className={styles.legend} aria-label="Flow legend">
              <li><span data-flow="request" /> Request</li>
              <li><span data-flow="response" /> Response</li>
            </ul>
            <p className={styles.hints}>Select a step, then use <kbd>←</kbd> <kbd>→</kbd></p>
          </div>
        </div>

        <div className={styles.step}>
          <div aria-live="polite">
            <p className={styles.stepCount}>Step {index + 1} of {stages.length}</p>
            <h3>{stage.title}</h3>
            <p>{stage.detail}</p>
            <p className={styles.note}><Zap size={16} aria-hidden="true" /> <span>{stage.note}</span></p>
          </div>
          <div className={styles.stepActions}>
            <button type="button" className={ui.button} disabled={index === 0} onClick={() => chooseStep(index - 1)}>
              <ArrowLeft size={15} aria-hidden="true" /> Back
            </button>
            <button type="button" className={ui.button} onClick={() => chooseStep(index === lastStep ? 0 : index + 1)}>
              {index === lastStep ? "Start again" : "Next step"}
              {index === lastStep ? <RotateCcw size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
