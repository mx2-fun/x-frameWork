import { Singleton } from "../base/Singleton";
import { ICacheData } from "./BaseCache";

/**
 * 缓存管理器
 */
export class CacheMgr extends Singleton {

    _cacheMap: Map<string, ICacheData> = new Map(); //缓存数据集合<缓存名，缓存数据>

    public Register(data: ICacheData): void {
        if (this._cacheMap.has(data.name)) {
            console.warn(`CacheMgr: Cache with name ${data.name} already exists. Overwriting.`);
        }
        this._cacheMap.set(data.name, data);
    }

    public UnRegister(data: ICacheData): void {
        if (this._cacheMap.has(data.name)) {
            this._cacheMap.delete(data.name);
        } else {
            console.warn(`CacheMgr: Cache with name ${data.name} does not exist.`);
        }
    }

    public Get<T extends ICacheData>(cacheClass: new (data: any) => T): T | null {
        return this._cacheMap.get(cacheClass.name) as T ?? null;
    }
}

