"use client";

import ErrorScreen from "./ErrorScreen";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <html lang="ru"><body><ErrorScreen title="Страница временно недоступна" reset={reset} /></body></html>;
}
