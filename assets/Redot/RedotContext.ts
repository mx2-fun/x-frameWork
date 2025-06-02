import { _decorator } from "cc";
const { ccclass, property } = _decorator;

@ccclass("RedotContext")
export class RedotContext {
    private _functionRedot: Map<number, number[]>;  // Map<functionId, redotId[]>
    public get functionRedot(): Map<number, number[]> {
        return this._functionRedot;
    }

    private _initServerRedot: boolean = false;
    public get initServerRedot(): boolean {
        return this._initServerRedot;
    }
    public set initServerRedot(value: boolean) {
        this._initServerRedot = value;
    }

    constructor() {
        this._functionRedot = new Map<number, number[]>();
    }
}


@ccclass("RedotKey")
export class RedotKey {
    public static readonly RedotKey_1: number = 1;
    public static readonly RedotKey_2: number = 2;
    public static readonly RedotKey_3: number = 3;
    public static readonly RedotKey_4: number = 4;
    public static readonly RedotKey_5: number = 5;
}