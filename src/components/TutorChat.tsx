import { useEffect, useRef, useState } from "react";
import type { TutorMessage } from "../../shared/types";
import { errorMessage, postEvidence, postTutor } from "../api";
import { tutorEvidence } from "../lib/evidence";

/**
 * AI tutor for one item: it asks questions, and when it judges the learner passed,
 * the learner saves the summary as evidence with one click (ADR-008: nothing is saved by the AI).
 */
export function TutorChat({ itemId, onSaved, onClose }: { itemId: number; onSaved: () => void; onClose: () => void }) {
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [passed, setPassed] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  const ask = (history: TutorMessage[]) => {
    setBusy(true);
    setError(null);
    postTutor({ itemId, messages: history })
      .then((turn) => {
        setMessages([...history, { role: "tutor", text: turn.reply }]);
        if (turn.passed) setPassed(turn.reply);
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setBusy(false));
  };

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    ask([]);
  });

  const send = () => {
    const text = draft.trim();
    if (!text || busy) return;
    const history: TutorMessage[] = [...messages, { role: "learner", text }];
    setMessages(history);
    setDraft("");
    ask(history);
  };

  const save = () => {
    if (!passed) return;
    setBusy(true);
    postEvidence(tutorEvidence(itemId, passed))
      .then(() => {
        onSaved();
        onClose();
      })
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setBusy(false));
  };

  return (
    <div className="tutor">
      <ol className="tutor-log">
        {messages.map((m, i) => (
          <li key={i} className={`tutor-msg ${m.role}`}>
            {m.text}
          </li>
        ))}
        {busy && <li className="tutor-msg tutor pending">생각하는 중…</li>}
      </ol>
      {error && <p className="error">AI 응답을 받지 못했어요: {error}</p>}
      {passed ? (
        <div className="mark-actions">
          <button type="button" className="ink-button" disabled={busy} onClick={save}>
            학습 완료로 저장
          </button>
          <button type="button" className="outline-button small" onClick={onClose}>
            저장 안 함
          </button>
        </div>
      ) : (
        <div className="mark-form">
          <textarea
            rows={2}
            value={draft}
            placeholder="답을 적어줘 (Enter 전송, Shift+Enter 줄바꿈)"
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
          />
          <div className="mark-actions">
            <button type="button" className="ink-button" disabled={busy || !draft.trim()} onClick={send}>
              보내기
            </button>
            <button type="button" className="outline-button small" onClick={onClose}>
              그만하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
