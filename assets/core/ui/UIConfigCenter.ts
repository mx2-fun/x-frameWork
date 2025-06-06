export class UIConfigCenter {
    private _configs: Map<number, IUIConfig> = new Map();

    Add(id: number, config: IUIConfig): void {
        if (!config || !config.name || !config.path) {
            console.error("Invalid UI config:", config);
            return;
        }
        this._configs.set(id, config);
        console.log(`UI Config added: ${config.name} with ID ${id}`);
    }

    Get(id: number): IUIConfig | undefined {
        return this._configs.get(id);
    }
}

export interface IUIConfig {
    name: string;
    path: string;
    layer?: number; // 层级
}

export interface IUI {
    id: number;
    name: string;
    path: string;
    bgBlockInput?: boolean;
    bgClickClose?: boolean;
}


