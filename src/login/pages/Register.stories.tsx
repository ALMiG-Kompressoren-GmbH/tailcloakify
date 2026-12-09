import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";
import type { Attribute } from "keycloakify/login";

const { KcPageStory } = createKcPageStory({ pageId: "register.ftl" });

const meta = {
    title: "login/register.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

function setStoryUrlQuery(search: string) {
    if (typeof window === "undefined") {
        return;
    }

    const url = new URL(window.location.href);
    const currentParams = new URLSearchParams(url.search);
    const prefillParams = new URLSearchParams(search);

    // Preserve Storybook routing params (for example id/path/viewMode)
    // and only upsert the prefill params needed for this story.
    for (const key of new Set(prefillParams.keys())) {
        currentParams.delete(key);
        for (const value of prefillParams.getAll(key)) {
            currentParams.append(key, value);
        }
    }

    url.search = currentParams.toString();
    window.history.replaceState({}, "", url.toString());
}

export const Default: Story = {
    render: () => <KcPageStory />
};

export const WithEmailAlreadyExists: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                profile: {
                    attributesByName: {
                        username: {
                            value: "johndoe"
                        },
                        email: {
                            value: "jhon.doe@gmail.com"
                        },
                        firstName: {
                            value: "John"
                        },
                        lastName: {
                            value: "Doe"
                        }
                    }
                },
                messagesPerField: {
                    // NOTE: The other functions of messagesPerField are derived from get() and
                    // existsError() so they are the only ones that need to mock.
                    existsError: (fieldName: string, ...otherFieldNames: string[]) => [fieldName, ...otherFieldNames].includes("email"),
                    get: (fieldName: string) => (fieldName === "email" ? "Email already exists." : undefined)
                }
            }}
        />
    )
};

export const WithRestrictedToMITStudents: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                profile: {
                    attributesByName: {
                        email: {
                            validators: {
                                pattern: {
                                    pattern: "^[^@]+@([^.]+\\.)*((mit\\.edu)|(berkeley\\.edu))$",
                                    "error-message": "${profile.attributes.email.pattern.error}"
                                }
                            },
                            annotations: {
                                inputHelperTextBefore: "${profile.attributes.email.inputHelperTextBefore}"
                            }
                        }
                    }
                },
                "x-keycloakify": {
                    messages: {
                        "profile.attributes.email.inputHelperTextBefore": "Please use your MIT or Berkeley email.",
                        "profile.attributes.email.pattern.error":
                            "This is not an MIT (<strong>@mit.edu</strong>) nor a Berkeley (<strong>@berkeley.edu</strong>) email."
                    }
                }
            }}
        />
    )
};

export const WithFavoritePet: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                profile: {
                    attributesByName: {
                        favoritePet: {
                            name: "favorite-pet",
                            displayName: "${profile.attributes.favoritePet}",
                            validators: {
                                options: {
                                    options: ["cat", "dog", "fish"]
                                }
                            },
                            annotations: {
                                inputOptionLabelsI18nPrefix: "profile.attributes.favoritePet.options"
                            },
                            required: false,
                            readOnly: false
                        } satisfies Attribute
                    }
                },
                "x-keycloakify": {
                    messages: {
                        "profile.attributes.favoritePet": "Favorite Pet",
                        "profile.attributes.favoritePet.options.cat": "Fluffy Cat",
                        "profile.attributes.favoritePet.options.dog": "Loyal Dog",
                        "profile.attributes.favoritePet.options.fish": "Peaceful Fish"
                    }
                }
            }}
        />
    )
};

export const WithNewsletter: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                profile: {
                    attributesByName: {
                        newsletter: {
                            name: "newsletter",
                            displayName: "Sign up to the newsletter",
                            validators: {
                                options: {
                                    options: ["yes"]
                                }
                            },
                            annotations: {
                                inputOptionLabels: {
                                    yes: "I want my email inbox filled with spam"
                                },
                                inputType: "multiselect-checkboxes"
                            },
                            required: false,
                            readOnly: false
                        } satisfies Attribute
                    }
                }
            }}
        />
    )
};

export const WithEmailAsUsername: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                realm: {
                    registrationEmailAsUsername: true
                },
                profile: {
                    attributesByName: {
                        username: undefined
                    }
                }
            }}
        />
    )
};

export const WithRecaptcha: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                scripts: ["https://www.google.com/recaptcha/api.js?hl=en"],
                recaptchaRequired: true,
                recaptchaSiteKey: "6LfQHvApAAAAAE73SYTd5vS0lB1Xr7zdiQ-6iBVa"
            }}
        />
    )
};

export const WithRecaptchaFrench: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                locale: {
                    currentLanguageTag: "fr"
                },
                scripts: ["https://www.google.com/recaptcha/api.js?hl=fr"],
                recaptchaRequired: true,
                recaptchaSiteKey: "6LfQHvApAAAAAE73SYTd5vS0lB1Xr7zdiQ-6iBVa"
            }}
        />
    )
};

export const WithPasswordMinLength8: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                passwordPolicies: {
                    length: 8
                }
            }}
        />
    )
};

export const WithPasswordPolicies: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                passwordPolicies: {
                    length: 10,
                    maxLength: 64,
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

export const WithPasswordPoliciesAndPasswordError: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                passwordPolicies: {
                    length: 10,
                    maxLength: 64,
                    upperCase: 2,
                    lowerCase: 2,
                    digits: 2,
                    specialChars: 1,
                    notUsername: true,
                    notEmail: true
                },
                messagesPerField: {
                    existsError: (fieldName: string, ...otherFieldNames: string[]) =>
                        [fieldName, ...otherFieldNames].includes("password"),
                    get: (fieldName: string) =>
                        fieldName === "password" ? "Password does not satisfy the password policies." : ""
                }
            }}
        />
    )
};

export const WithPasswordError: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                messagesPerField: {
                    existsError: (fieldName: string, ...otherFieldNames: string[]) =>
                        [fieldName, ...otherFieldNames].includes("password"),
                    get: (fieldName: string) => (fieldName === "password" ? "Password does not meet the requirements." : "")
                }
            }}
        />
    )
};

export const WithTermsAcceptance: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                termsAcceptanceRequired: true,
                "x-keycloakify": {
                    messages: {
                        termsText: "<a href='https://example.com/terms'>Service Terms of Use</a>"
                    }
                }
            }}
        />
    )
};
export const WithTermsNotAccepted: Story = {
    render: args => (
        <KcPageStory
            {...args}
            kcContext={{
                termsAcceptanceRequired: true,
                messagesPerField: {
                    existsError: (fieldName: string) => fieldName === "termsAccepted",
                    get: (fieldName: string) => (fieldName === "termsAccepted" ? "You must accept the terms." : undefined)
                }
            }}
        />
    )
};
export const WithFieldErrors: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                profile: {
                    attributesByName: {
                        username: { value: "" },
                        email: { value: "invalid-email" }
                    }
                },
                messagesPerField: {
                    existsError: (fieldName: string) => ["username", "email"].includes(fieldName),
                    get: (fieldName: string) => {
                        if (fieldName === "username") return "Username is required.";
                        if (fieldName === "email") return "Invalid email format.";
                    }
                }
            }}
        />
    )
};
export const WithReadOnlyFields: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                profile: {
                    attributesByName: {
                        username: { value: "johndoe", readOnly: true },
                        email: { value: "jhon.doe@gmail.com", readOnly: false }
                    }
                }
            }}
        />
    )
};
export const WithAutoGeneratedUsername: Story = {
    render: () => (
        <KcPageStory
            kcContext={{
                profile: {
                    attributesByName: {
                        username: { value: "autogenerated_username" }
                    }
                }
            }}
        />
    )
};

export const WithSocialProviders: Story = {
    render: () => (
        <KcPageStory
            kcContext={
                {
                    properties: {
                        TAILCLOAKIFY_SHOW_SOCIAL_PROVIDERS_ON_REGISTER: "TRUE"
                    },
                    social: {
                        providers: [
                            {
                                alias: "google",
                                providerId: "google",
                                displayName: "Google",
                                loginUrl: "/auth/realms/master/broker/google/login",
                                iconClasses: "fa fa-google"
                            },
                            {
                                alias: "github",
                                providerId: "github",
                                displayName: "GitHub",
                                loginUrl: "/auth/realms/master/broker/github/login",
                                iconClasses: "fa fa-github"
                            },
                            {
                                alias: "facebook",
                                providerId: "facebook",
                                displayName: "Facebook",
                                loginUrl: "/auth/realms/master/broker/facebook/login",
                                iconClasses: "fa fa-facebook"
                            }
                        ]
                    }
                } as any
            }
        />
    )
};

export const WithRegistrationUrlPrefillSnakeCase: Story = {
    render: () => {
        setStoryUrlQuery(
            "login_hint=%7B%22first_name%22%3A%22Max%22%2C%22last_name%22%3A%22Mustermann%22%2C%22email%22%3A%22max%40example.com%22%2C%22username%22%3A%22max-user%22%7D"
        );

        return (
            <KcPageStory
                kcContext={{
                    properties: {
                        TAILCLOAKIFY_ENABLE_REGISTRATION_URL_PREFILL: "TRUE"
                    },
                    realm: {
                        registrationEmailAsUsername: false
                    },
                    profile: {
                        attributesByName: {
                            username: { value: "" },
                            firstName: { value: "" },
                            lastName: { value: "" },
                            email: { value: "" }
                        }
                    }
                }}
            />
        );
    }
};

export const WithRegistrationUrlPrefillDoesNotOverrideExistingValues: Story = {
    render: () => {
        setStoryUrlQuery(
            "login_hint=%7B%22first_name%22%3A%22Max%22%2C%22last_name%22%3A%22Mustermann%22%2C%22email%22%3A%22max%40example.com%22%2C%22username%22%3A%22max-user%22%7D"
        );

        return (
            <KcPageStory
                kcContext={{
                    properties: {
                        TAILCLOAKIFY_ENABLE_REGISTRATION_URL_PREFILL: "TRUE"
                    },
                    realm: {
                        registrationEmailAsUsername: false
                    },
                    profile: {
                        attributesByName: {
                            username: { value: "existing-user" },
                            firstName: { value: "Existing" },
                            lastName: { value: "Person" },
                            email: { value: "existing@example.com" }
                        }
                    }
                }}
            />
        );
    }
};
