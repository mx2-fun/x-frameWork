import { ICacheData } from "../../FrameWork/CacheMgr";
import { Log } from "../../FrameWork/LogMgr";

export abstract class BaseCache<K, T> implements ICacheData {
    readonly name = this.constructor.name; 

    private _data: any; //缓存源数据
    public get data(): any {
        return this._data;
    }

    private _dataList: T[]; //缓存数据列表
    public get dataList(): T[] {
        return this._dataList;
    }

    private _dataMap: Map<K, T>; //缓存数据映射表
    public get dataMap(): Map<K, T> {
        return this._dataMap;
    }

    private _isInit: boolean = false; //是否初始化完成
    public get isInit(): boolean {
        return this._isInit;
    }

    constructor(data: any) {
        this._data = data;

        this._dataList = [];
        this._dataMap = new Map<K, T>();
        this._isInit = this.Init();
    }

    public abstract Analyse(): [K, T][]; 

    public Init(): boolean {
        if (this._data) {
            const dataList = this.Analyse();
            for (const [key, value] of dataList) {
                this._dataList.push(value);
                this._dataMap.set(key, value);
            }
            Log.log(`Cache ${this.name} initialized with ${this._dataList.length} items.`);
            return true;
        } else {
            Log.warn(`Cache ${this.name} has no data to initialize.`);
            return false;
        }
    };

    public Get(key: K): T | null {
        if (!this._isInit) {
            Log.warn(`Cache ${this.name} is not initialized.`);
            return null;
        }
        return this.dataMap.get(key) || null;
    }

    public Set(key: K, value: T): void {
        if (!this._isInit) {
            Log.warn(`Cache ${this.name} is not initialized.`);
            return;
        }
        this.dataMap.set(key, value);
    }
}