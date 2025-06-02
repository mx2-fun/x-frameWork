import { _decorator, Component, JsonAsset, Node } from 'cc';
import { Singleton } from './Singleton';
const { ccclass, property } = _decorator;
import * as cfg from "../Config/schema";
import { BaseCache } from '../Game/Cache/BaseCache';

/**
 * 缓存管理器
 */
@ccclass('CacheMgr')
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

export interface ICacheData {
    name: string; //缓存数据名
    data: any; //缓存源数据
    dataList: any[]; //缓存数据列表
    dataMap: Map<any, any>; //缓存数据映射表
}