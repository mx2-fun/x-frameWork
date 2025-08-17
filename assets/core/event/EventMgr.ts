import { Constructor } from "../base/Define";
import { Singleton } from "../base/Singleton";

interface IEventListener {
    typedEvent: IEvent;
    callBack: Function;
    target: any,
    isOnce: boolean;
}

export interface IEvent { }


/**
 * 事件管理器
 * 功能：
 * 1. 注册事件
 * 2. 触发事件
 * 3. 移除事件 
 * 4. 派发事件
 */
export class EventMgr extends Singleton {

    private m_events: Map<Constructor<IEvent>, IEventListener[]> = new Map<Constructor<IEvent>, IEventListener[]>(); //所有事件

    constructor() {
        super();
        this.m_events = new Map<Constructor<IEvent>, IEventListener[]>();
    }

    public on<T extends IEvent>(event: Constructor<T>, callBack: (event: T) => void, target: any, isOnce: boolean = false): void {
        let listeners = this.m_events.get(event);
        if (!listeners) {
            listeners = [];
            this.m_events.set(event, listeners);
        }

        let listener: IEventListener = {
            typedEvent: event,
            callBack: callBack,
            target: target,
            isOnce: isOnce
        };
        listeners.push(listener);
    }

    public once<T extends IEvent>(event: Constructor<T>, callBack: (event: T) => void, target: any): void {
        this.on(event, callBack, target, true);
    }

    public off<T extends IEvent>(event: Constructor<T>, target: any): void {
        if (!this.m_events.has(event)) return;

        let listeners = this.m_events.get(event);
        if (!listeners || listeners.length <= 0) return;

        for (let i = listeners.length - 1; i >= 0; i--) {
            if (listeners[i].target === target) {
                listeners.splice(i, 1);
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

    public emit<T extends IEvent>(event: Constructor<T>, args: Partial<T>): void {
        if (!this.m_events.has(event)) return;
        let events = this.m_events.get(event);
        if (!events || events.length <= 0) return;

        let evt: IEvent = Object.assign(new (event as any)(), args);
        for (let i = events.length - 1; i >= 0; i--) {
            let event = events[i];
            event.callBack.call(event.target, evt);
            if (event.isOnce) {
                events.splice(i, 1);
            }
        }
    }
}


