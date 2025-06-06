import { Log } from "../log/Log";

export class UIConfigCenter {
    private _configs: Map<number, IUIConfig> = new Map();

    Add(id: number, config: IUIConfig): void {
        if (!config || !config.path) {
            Log.error("Invalid UI config:", config);
            return;
        }
        this._configs.set(id, config);
        Log.log(`UI Config added with ID: ${id}`);
    }

    Get(id: number): IUIConfig | undefined {
        return this._configs.get(id);
    }
}

export interface IUIConfig {
    id: number; // UI唯一标识
    name: string; // UI名称
    path: string;
    layer?: number; // 层级
    bgBlockInput?: boolean;
    bgClickClose?: boolean;
}