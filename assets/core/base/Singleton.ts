export class Singleton {
    protected constructor() { }

    public static getIns<T>(this: new (...args: any[]) => T, param?: any): T {
        let Class: any = this;
        if (!Class.instance) {
            Class.instance = new Class(param);
        }
        return Class.instance;
    }
}