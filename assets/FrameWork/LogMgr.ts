export class Log {

    static s_enable: boolean = true;

    public static log(...args: any[]): void {
        if(!Log.s_enable) return;
        console.log(...args);
    }

    public static warn(...args: any[]): void {
        if(!Log.s_enable) return;
        console.warn(...args);
    }

    public static error(...args: any[]): void {
        if(!Log.s_enable) return;
        console.error(...args);
    }

    public static time(title: string): void {
        if(!Log.s_enable) return;
        console.time(`${title}`);
    }

    public static timeEnd(title: string): void {
        if(!Log.s_enable) return;
        console.timeEnd(`${title}`);
    }
}