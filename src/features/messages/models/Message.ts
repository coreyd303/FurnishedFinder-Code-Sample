export type Message = {
  id: string;
  senderName: string;
  preview: string;
  timestamp: number; // unix ms
};

const SAMPLE_NAMES = [
  'Alex',
  'Jordan',
  'Taylor',
  'Morgan',
  'Casey',
  'Riley',
  'Avery',
  'Skyler',
  'Parker',
  'Quinn',
  'Rowan',
  'Emerson',
  'Kai',
  'Harper',
  'Blake',
];

const SAMPLE_PREVIEWS = [
  'Hey — are we still on for today?',
  'Saw this and thought of you.',
  "I'll send the files over in a bit.",
  'Love the idea — let’s discuss tomorrow.',
  'Can you review this when you have time?',
  'Thanks! That worked perfectly.',
  'Quick question about the spec.',
  'Running a bit late — sorry!',
  'Congrats on the launch 🎉',
  'Meet at 3pm or 4pm?',
  'I pushed a fix to the branch.',
  'That screenshot helped a lot.',
  'Let me know your thoughts.',
  'Do you want to pair on this?',
  'Nice work on the demo!'
];

export function generateMockMessages(count = 15): Message[] {
  const now = Date.now();
  return Array.from({ length: count }).map((_, i) => {
    const idx = i % SAMPLE_NAMES.length;
    const previewIdx = i % SAMPLE_PREVIEWS.length;
    return {
      id: `msg_${i + 1}`,
      senderName: SAMPLE_NAMES[idx],
      preview: SAMPLE_PREVIEWS[previewIdx],
      timestamp: now - i * 1000 * 60 * 60, // spaced by an hour
    } as Message;
  });
}

export default generateMockMessages;
