"use client";

import ErrorScreen from "./ErrorScreen";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorScreen title="Страница временно недоступна" reset={reset} />;
}
