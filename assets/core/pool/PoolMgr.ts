import { Singleton } from "../base/Singleton";

export class PoolMgr extends Singleton {

    private _pools: Map<string, Pool<any>> = new Map<string, Pool<any>>(); //对象池集合<池的唯一标识，池>

    public register<T>(key: string, template: T, maxSize: number = 10): Pool<T> {
        if (this._pools.has(key)) {
            console.warn(`PoolMgr: Pool with key ${key} already exists. Overwriting.`);
        }
        const pool = new Pool<T>(key, maxSize);
        pool.template = template;
        this._pools.set(key, pool);
        return pool;
    }

    public unRegister(key: string): void {
        if (this._pools.has(key)) {
            this._pools.delete(key);
        } else {
            console.warn(`PoolMgr: Pool with key ${key} does not exist.`);
        }
    }

    public get<T>(key: string): T | null {
        return this._pools.get(key)?.get() ?? null;
    }

    public free<T>(obj: T): void {
        for (const pool of this._pools.values()) {
            if (pool.template && obj instanceof pool.template.constructor) {
                pool.free(obj);
                return;
            }
        }
        console.warn(`PoolMgr: No suitable pool found for object of type ${(obj as new(...args:any[])=>T).prototype.name}.`);
    }
}

export class Pool<T> {
    private _key: string; //池的唯一标识
    private _template: T; //池的模板对象，用于创建新对象
    private _pool: T[]; //对象池
    private _maxSize: number; //池的最大容量
    private _size: number; //当前池的大小

    constructor(key: string, maxSize: number = 10) {
        this._key = key;
        this._pool = [];
        this._maxSize = maxSize;
        this._size = 0;
    }

    public get key(): string {
        return this._key;
    }

    public get size(): number {
        return this._size;
    }

    public get template(): T {
        return this._template;
    }

    public set template(value: T) {
        this._template = value;
    }

    public init(): void {
        this._pool = [];
        this._size = 0;
    }

    public get(): T {
        if (this._pool.length > 0) {
            this._size--;
            return this._pool.pop() as T;
        } else {
            return this.create();
        }
    }

    public free(obj: T): void {
        if (this._size < this._maxSize) {
            this._pool.push(obj);
            this._size++;
        } else {
            console.warn(`Pool ${this._key} is full. Object will not be added.`);
        }
    }

    private create(): T {
        if (this._template) {
            return Object.assign({}, this._template);
        } else {
            throw new Error(`Pool ${this._key} has no template set.`);
        }
    }

    public clear(): void {
        this._pool = [];
        this._size = 0;
    }
}