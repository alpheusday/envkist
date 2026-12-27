import { createResolve } from "#/functions/resolve";

declare global {
    // oxlint-disable-next-line typescript/consistent-type-definitions
    interface ImportMeta {
        env: Record<string, string | undefined>;
    }
}

const accessor = (name: string): string | undefined => {
    return (
        import.meta.env as Record<string, string | undefined> | undefined
    )?.[name];
};

const resolve = createResolve(accessor);

export { accessor, resolve };
