import React from "react";
import { Button } from "./Button.jsx";

export function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="glass rounded-2xl p-6 text-left">
      <div className="text-base font-semibold text-white">{title}</div>
      <div className="mt-1 text-sm text-white/65">{description}</div>
      {actionLabel ? (
        <div className="mt-4">
          <Button onClick={onAction} type="button">
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

