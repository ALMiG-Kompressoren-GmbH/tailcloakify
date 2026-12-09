import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "login-update-password.ftl" });

const meta = {
    title: "login/login-update-password.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => <KcPageStory />
};

/**
 * WithPasswordPolicies:
 * - Purpose: Tests the list of password requirements under the new password field.
 * - Scenario: The realm has password policies, which Keycloak passes to the page.
 * - Key Aspect: Ensures the user sees the requirements before the first attempt.
 */
export const WithPasswordPolicies: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                passwordPolicies: {
                    length: 10,
                    upperCase: 2,
                    lowerCase: 2,
                    digits: 2,
                    specialChars: 1,
                    notUsername: true,
                    notEmail: true
                }
            }}
        />
    )
};

/**
 * WithPasswordError:
 * - Purpose: Tests when there is an error in the password input (e.g., invalid password).
 * - Scenario: Simulates the case where the user enters an invalid password, and an error message is displayed.
 * - Key Aspect: Ensures the password input field shows an error message when validation fails.
 */
export const WithPasswordError: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                url: {
                    loginAction: "/mock-login-action"
                },
                messagesPerField: {
                    existsError: (field: string) => field === "password",
                    get: () => "Password must be at least 8 characters long."
                },
                isAppInitiatedAction: false
            }}
        />
    )
};

/**
 * WithPasswordPoliciesAndPasswordError:
 * - Purpose: Shows password policy hints alongside a password validation error.
 * - Scenario: The submitted password does not satisfy the realm's policies.
 */
export const WithPasswordPoliciesAndPasswordError: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                passwordPolicies: {
                    length: 10,
                    upperCase: 2,
                    lowerCase: 2,
                    digits: 2,
                    specialChars: 1,
                    notUsername: true,
                    notEmail: true
                },
                url: {
                    loginAction: "/mock-login-action"
                },
                messagesPerField: {
                    existsError: (field: string) => field === "password",
                    get: () => "Password does not satisfy the password policies."
                },
                isAppInitiatedAction: false
            }}
        />
    )
};

/**
 * WithPasswordConfirmError:
 * - Purpose: Tests when there is an error in the password confirmation input (e.g., passwords do not match).
 * - Scenario: Simulates the case where the user enters mismatching passwords, and an error message is displayed in the confirmation field.
 * - Key Aspect: Ensures that the password confirmation field shows an error when passwords do not match.
 */
export const WithPasswordConfirmError: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                url: {
                    loginAction: "/mock-login-action"
                },
                messagesPerField: {
                    existsError: (field: string) => field === "password-confirm",
                    get: () => "Passwords do not match."
                },
                isAppInitiatedAction: false
            }}
        />
    )
};
