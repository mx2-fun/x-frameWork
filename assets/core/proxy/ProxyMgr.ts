import { Singleton } from "../base/Singleton";
import { IProxyData } from "./BaseProxy";

/**
 * 数据代理管理器
 */
export class ProxyMgr extends Singleton {

    _cacheMap: Map<string, IProxyData> = new Map(); //代理数据集合<代理名，代理数据>

    public register(data: IProxyData): void {
        if (this._cacheMap.has(data.name)) {
            console.warn(`CacheMgr: Cache with name ${data.name} already exists. Overwriting.`);
        }
        this._cacheMap.set(data.name, data);
    }

    public unRegister(data: IProxyData): void {
        if (this._cacheMap.has(data.name)) {
            this._cacheMap.delete(data.name);
        } else {
            console.warn(`CacheMgr: Cache with name ${data.name} does not exist.`);
        }
    }

    public get<T extends IProxyData>(cacheClass: new (data: any) => T): T | null {
        return this._cacheMap.get(cacheClass.name) as T ?? null;
    }
}

