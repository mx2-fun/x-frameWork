import { Log } from "../log/Log";
import { UIBase } from "./component/UIBase";


export function RegUIConfig<T extends typeof UIBase>(config: IUIConfig): (ui: T) => void {
    return function (target: T): void {
        if (!target) {
            Log.error("Invalid UI:", target);
            return;
        }
        UIConfigCenter.add(config.id, config);
        Log.log(`Register UI Config: ${config.name} with ID: ${config.id}`);
    }
}


export class UIConfigCenter {
    static s_configs: Map<number, IUIConfig> = new Map();

    static add(id: number, config: IUIConfig): void {
        if (!config || !config.path) {
            Log.error("Invalid UI config:", config);
            return;
        }
        UIConfigCenter.s_configs.set(id, config);
    }

    static get(id: number): IUIConfig | undefined {
        return UIConfigCenter.s_configs.get(id);
    }

    static getByName(name: string): IUIConfig | undefined {
        for (let config of UIConfigCenter.s_configs.values()) {
            if (config.name === name) {
                return config;
            }
        }
        return undefined;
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