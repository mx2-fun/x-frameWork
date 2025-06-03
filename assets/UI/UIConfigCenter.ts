import { _decorator } from 'cc';
import { Singleton } from '../FrameWork/Singleton';
const { ccclass, property } = _decorator;

@ccclass('UIConfigCenter')
export class UIConfigCenter extends Singleton {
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

interface IUIConfig {
    name: string;
    path: string;
}

interface IUI {
    id: number;
    name: string;
    path: string;
    unique?: boolean;
}

export function RegUIConfig(config: IUIConfig): (ui: IUI) => void {
    return function (ui: IUI): void {
        if (!ui || !ui.name || !ui.path) {
            console.error("Invalid UI:", ui);
            return;
        }
        UIConfigCenter.getIns().Add(ui.id, config);
    }
}

