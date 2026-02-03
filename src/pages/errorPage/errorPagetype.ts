import type { ComponentType, ReactNode } from "react";

export type errorPageProps = {
  title: ReactNode;
  errorCode: string;
  icon: ComponentType<{ className?: string }>;
};
