import { _decorator, Component, JsonAsset, Node } from 'cc';
const { ccclass, property } = _decorator;
import * as cfg from "db://assets/Scripts/Game/Config/schema";

export class ConfigHelper {
    private _data: cfg.Tables;

    constructor() { }

    inject(data: cfg.Tables) {
        this._data = data;
    }

    GetAnimByName(animName: string) {
        let data = this._data.TbRoleAnimation.getDataList();
        for (let i = 0; i < data.length; i++) {
            const roleAnims = data[i];
            if (!roleAnims.anim || roleAnims.anim.length === 0) continue;

            for (let j = 0; j < roleAnims.anim.length; j++) {
                const anim = roleAnims.anim[j];
                if (anim.name === animName) {
                    return anim;
                }
            }
        }
        return null;
    }
}