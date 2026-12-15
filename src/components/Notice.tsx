import { NOTICE_TONE } from "@/shared/constants";

const TONE_CLASSES = {
  [NOTICE_TONE.error]: "border-accent",
  [NOTICE_TONE.success]: "border-primary",
};

type NoticeProps = {
  tone: keyof typeof TONE_CLASSES;
  message: string;
};

export function Notice({ tone, message }: NoticeProps) {
  return (
    <p role="status" className={`border-l-4 bg-field px-3 py-2 text-sm ${TONE_CLASSES[tone]}`}>
      {message}
    </p>
  );
}
