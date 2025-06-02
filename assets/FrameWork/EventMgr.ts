import { _decorator, Component, Node } from 'cc';
import { Singleton } from './Singleton';
const { ccclass, property } = _decorator;

interface IEvent {
    name: string;
    callBack: Function;
    target: any,
    isOnce: boolean;
}

/**
 * 事件管理器
 * 功能：
 * 1. 注册事件
 * 2. 触发事件
 * 3. 移除事件 
 * 4. 派发事件
 */
@ccclass('EventMgr')
export class EventMgr extends Singleton {

    private m_events: Map<string, IEvent[]>; //所有事件

    constructor() {
        super();
        this.m_events = new Map<string, IEvent[]>();
    }

    public on(name: string, callBack: Function, target: any, isOnce: boolean = false): void {
        if (!this.m_events.has(name)) {
            this.m_events.set(name, []);
        }
        let event = { name, callBack, target, isOnce };
        this.m_events.get(name).push(event);
    }

    public once(name: string, callBack: Function, target: any): void {
        this.on(name, callBack, target, true);
    }

    public off(name: string, target: any): void {
        if (!this.m_events.has(name)) return;
        let events = this.m_events.get(name);
        for (let i = events.length - 1; i >= 0; i--) {
            if (events[i].target === target) {
                events.splice(i, 1);
            }
        }
    }

    public offAll(target: any): void {
        this.m_events.forEach((events) => {
            for (let i = events.length - 1; i >= 0; i--) {
                if (events[i].target === target) {
                    events.splice(i, 1);
                }
            }
        });
    }

    public emit(name: string, ...args: any[]): void {
        if (!this.m_events.has(name)) return;
        let events = this.m_events.get(name);
        for (let i = events.length - 1; i >= 0; i--) {
            let event = events[i];
            event.callBack.apply(event.target, args);
            if (event.isOnce) {
                events.splice(i, 1);
            }
        }
    }
}


