import type { KcContext } from "./KcContext";
import type { I18n } from "./i18n";

type PasswordPolicies = Extract<KcContext, { pageId: "register.ftl" }>["passwordPolicies"];

export function getPasswordPolicyHints(props: { passwordPolicies: PasswordPolicies; i18n: I18n }): string[] {
    const { passwordPolicies, i18n } = props;
    const { msgStr } = i18n;

    if (passwordPolicies === undefined) {
        return [];
    }

    const { length, maxLength, upperCase, lowerCase, digits, specialChars, notUsername, notEmail } = passwordPolicies;

    return [
        length ? msgStr("passwordPolicyHintLength", `${length}`) : undefined,
        maxLength ? msgStr("passwordPolicyHintMaxLength", `${maxLength}`) : undefined,
        upperCase ? msgStr("passwordPolicyHintUpperCase", `${upperCase}`) : undefined,
        lowerCase ? msgStr("passwordPolicyHintLowerCase", `${lowerCase}`) : undefined,
        digits ? msgStr("passwordPolicyHintDigits", `${digits}`) : undefined,
        specialChars ? msgStr("passwordPolicyHintSpecialChars", `${specialChars}`) : undefined,
        notUsername ? msgStr("passwordPolicyHintNotUsername") : undefined,
        notEmail ? msgStr("passwordPolicyHintNotEmail") : undefined
    ].filter(hint => hint !== undefined);
}

export default function PasswordPolicyHints(props: { hints: string[]; i18n: I18n }) {
    const { hints, i18n } = props;

    if (hints.length === 0) {
        return null;
    }

    return (
        <div id="password-policy-hints" className="mt-2 text-xs text-secondary-600">
            <span>{i18n.msg("passwordPolicyHintTitle")}</span>
            <ul className="list-disc pl-5">
                {hints.map(hint => (
                    <li key={hint}>{hint}</li>
                ))}
            </ul>
        </div>
    );
}