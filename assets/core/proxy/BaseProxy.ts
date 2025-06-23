export interface IProxyData {
    name: string; //缓存数据名
    data: any; //缓存源数据
    dataList: any[]; //缓存数据列表
    dataMap: Map<any, any>; //缓存数据映射表
}

export abstract class BaseProxy<K, T> implements IProxyData {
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
        this._isInit = this.init();
    }

    public abstract Analyse(): [K, T][]; 

    public init(): boolean {
        if (this._data) {
            const dataList = this.Analyse();
            for (const [key, value] of dataList) {
                this._dataList.push(value);
                this._dataMap.set(key, value);
            }
            return true;
        } else {
            return false;
        }
    };

    public get(key: K): T | null {
        if (!this._isInit) {
            return null;
        }
        return this.dataMap.get(key) || null;
    }

    public set(key: K, value: T): void {
        if (!this._isInit) {
            return;
        }
        this.dataMap.set(key, value);
    }
}