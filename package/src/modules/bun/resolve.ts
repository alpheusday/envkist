import { createResolve } from "#/functions/resolve";

declare const Bun: {
    env: Record<string, string | undefined>;
};

const accessor = (name: string): string | undefined => {
    return Bun.env[name];
};

const resolve = createResolve(accessor);

export { accessor, resolve };
