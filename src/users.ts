// describes the fields stored for each user.
export type User = {
    id: number;
    name: string;
    email: string;
    address: {
        city: string | null;
        country: string | null;
    };
    skills: string[];
    avatar: string | null;
};

// defines the information required to create a user.
type UserInput = {
    name: string;
    email: string;
    address?: {
        city?: string | null;
        country?: string | null;
    };
    skills?: string[];
    avatar?: string | null;
};

// assigns each new user an increasing id within this module.
let nextId = 1;

// creates a user with a new id and default values for optional fields.
export function createUser(input: UserInput): User {
    return {
        id: nextId++,
        name: input.name,
        email: input.email,
        address: {
            city: input.address?.city ?? null,
            country: input.address?.country ?? null,
        },
        skills: [...(input.skills ?? [])],
        avatar: input.avatar ?? null,
    };
}