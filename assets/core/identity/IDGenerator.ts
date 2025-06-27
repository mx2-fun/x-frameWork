export class IDGenerator {
    private _idMap: Map<string, number>; // Key: Type, Value: Current ID

    constructor() {
        this._idMap = new Map<string, number>();
    }

    getID<T>(type: string | (new (...args: any[]) => T)): number {
        const key = typeof type === "string" ? type : type.name;
        if (!this._idMap.has(key)) {
            this._idMap.set(key, 1);
        }

        let currentId = this._idMap.get(key);
        this._idMap.set(key, currentId + 1);
        return currentId;
    }

    clear(): void {
        this._idMap.clear();
    }
    
}