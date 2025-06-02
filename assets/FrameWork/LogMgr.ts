import { dev } from "cc/userland/macro";

export class Log {

    public static log(...args: any[]): void {
        if (dev) {
            console.log(...args);
        }
    }

    public static warn(...args: any[]): void {
        if (dev) {
            console.warn(...args);
        }
    }

    public static error(...args: any[]): void {
        if (dev) {
            console.error(...args);
        }
    }

    public static time(title: string): void {
        if (dev) {
            console.time(`${title}`);
        }
    }

    public static timeEnd(title: string): void {
        if (dev) {
            console.timeEnd(`${title}`);
        }
    }
}