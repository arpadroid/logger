declare module 'figlet' {
    type Layout = 'default' | 'full' | 'fitted' | 'controlled smushing' | 'universal smushing';

    type FigletOptions = {
        font?: string;
        horizontalLayout?: Layout;
        verticalLayout?: Layout;
    };

    const figlet: {
        parseFont(fontName: string, fontData: string): unknown;
        textSync(text: string, options?: FigletOptions): string;
    };

    export default figlet;
}

declare module '@arpadroid/tools-iso' {
    export function formatBytes(bytes: number): string;
}
