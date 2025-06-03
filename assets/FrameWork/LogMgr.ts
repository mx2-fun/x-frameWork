import { DEV } from "cc/env";

export class Log {

    public static log(...args: any[]): void {
        if (DEV) {
            console.log(...args);
        }
    }

    public static warn(...args: any[]): void {
        if (DEV) {
            console.warn(...args);
        }
    }

    public static error(...args: any[]): void {
        if (DEV) {
            console.error(...args);
        }
    }

    public static time(title: string): void {
        if (DEV) {
            console.time(`${title}`);
        }
    }

    public static timeEnd(title: string): void {
        if (DEV) {
            console.timeEnd(`${title}`);
        }
    }
}