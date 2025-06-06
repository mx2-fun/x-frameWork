import { _decorator, Component, Label, Sprite, SpriteFrame, SpriteAtlas, Button, EventHandler, Node } from "cc";
import { ResMgr, ResTracker } from "../res";
import { EventMgr } from "../event/EventMgr";
import { IUIBase } from "./IUIBase";

const { ccclass } = _decorator;

interface IUIEvent {
    name: string;
    callBack: Function;
    target: any,
    isOnce: boolean;
}

@ccclass('UIBase')
export class UIBase extends Component implements IUIBase {
    
    //UI事件
    m_view: { [key: string]: Node };  //存放所有名字前缀带_的节点
    m_events: Map<string, IUIEvent[]>; //该UI的所有事件

    public init(): void {
        this.m_view = {};
        this.m_events = new Map<string, IUIEvent[]>();
        this._bindNode(this.node);
        this._registerEvent();
    }

    public initView(params?: any): void { }

    public refreshView(params?: any): void { }

    private _registerEvent(): void { }

    private _bindNode(root: Node): void {
        for (let i = 0; i < root.children.length; i++) {
            const child = root.children[i];
            if (child.name.startsWith("_")) {
                this.m_view[child.name] = child;
            }
            this._bindNode(child);
        }
    }

    public SetLabel(viewName: string, text: string): void {
        let view = this.m_view[viewName];
        if (!view) return;
        let label = view.getComponent(Label);
        if (!label) return;
        label.string = text;
    }

    public SetSprite(viewName: string, atlasPath: string, iconName: string): void {
        let view = this.m_view[viewName];
        if (!view) return;
        let sprite = view.getComponent(Sprite);
        if (!sprite) return;

        let completeFun = (spriteFrame: SpriteFrame, spriteAtlas: SpriteAtlas) => {
            if (!spriteFrame) return;
            sprite.spriteFrame = spriteFrame;
            EventMgr.getIns().emit(ResTracker.Event.TRACK, [this.node, spriteFrame]);
            EventMgr.getIns().emit(ResTracker.Event.TRACK, [this.node, spriteAtlas]);
        }

        ResMgr.getIns().loadSpriteFrameBySpriteAltas(atlasPath, iconName, completeFun);
    }

    protected AddButtonEvent(
        viewName: string,
        callBack: Function,
        target: any,
        once: boolean = false,
        clear: boolean = true,
    ): void {
        const view = this.m_view[viewName];
        if (!view) {
            console.error("AddButtonWithScale error: view is null");
            return;
        }

        let btnCom = view.getComponent(Button);
        if (!btnCom) {
            btnCom = view.addComponent(Button);
        }

        if (clear) {
            view.off(Button.EventType.CLICK);
        }

        let handler = new EventHandler();
        handler.component = target.name;
        handler.handler = callBack.name;
        handler.target = target.node;

        view.on(Button.EventType.CLICK, callBack, target);
    }

    protected OnClose(): void {
        EventMgr.getIns().emit(ResTracker.Event.FREEALL, [this.node]);
        this.node.destroy();
    }
}


