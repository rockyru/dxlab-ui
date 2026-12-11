import * as React from "react";
import { DxButton } from "./button";
import { DxCard } from "./card";
import { DxInput } from "./input";

export function DxAuthCard({
  heading = "Sign in",
  kicker = "Workspace access",
  providerLabel = "Continue with GitHub",
  submitLabel = "Send magic link",
  onSubmit,
  onProvider,
}: {
  heading?: string;
  kicker?: string;
  providerLabel?: string;
  submitLabel?: string;
  onSubmit?: (email: string) => void;
  onProvider?: () => void;
}) {
  const [email, setEmail] = React.useState("");
  return (
    <DxCard kicker={kicker} title={heading}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(email);
        }}
        className="flex flex-col gap-3"
      >
        {providerLabel && (
          <DxButton type="button" variant="dark" block onClick={onProvider}>
            {providerLabel}
          </DxButton>
        )}
        <DxInput value={email} onValueChange={setEmail} type="email" label="Work email" placeholder="you@company.com" required />
        <DxButton variant="primary" type="submit" block>
          {submitLabel}
        </DxButton>
      </form>
    </DxCard>
  );
}
