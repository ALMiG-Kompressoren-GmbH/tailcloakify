import type { JSX } from "keycloakify/tools/JSX";
import { useState } from "react";
import { clsx } from "keycloakify/tools/clsx";
import type { KcClsx } from "keycloakify/login/lib/kcClsx";
import type { I18n } from "./i18n";

export default function PasswordWrapper(props: {
    kcClsx: KcClsx;
    i18n: I18n;
    passwordInputId: string;
    children: (passwordInputType: "password" | "text") => JSX.Element;
}) {
    const { kcClsx, i18n, passwordInputId, children } = props;
    const { msgStr } = i18n;
    const [isPasswordRevealed, setIsPasswordRevealed] = useState(false);
    const passwordInputType = isPasswordRevealed ? "text" : "password";

    const hidePassword = () => setIsPasswordRevealed(false);

    return (
        <div className={clsx(kcClsx("kcInputGroup"), "password-input-group relative")} onSubmitCapture={hidePassword}>
            {children(passwordInputType)}
            <button
                type="button"
                className="absolute right-0.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-secondary-500 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-600"
                aria-label={msgStr(isPasswordRevealed ? "hidePassword" : "showPassword")}
                aria-controls={passwordInputId}
                onClick={() => setIsPasswordRevealed(isRevealed => !isRevealed)}
            >
                <i
                    className={clsx(
                        kcClsx(isPasswordRevealed ? "kcFormPasswordVisibilityIconHide" : "kcFormPasswordVisibilityIconShow"),
                        "password-toggle-icon h-5 w-5",
                        isPasswordRevealed ? "password-toggle-icon-revealed" : "password-toggle-icon-hidden"
                    )}
                    aria-hidden="true"
                />
            </button>
        </div>
    );
}