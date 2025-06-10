import { _decorator, Component, Label, Sprite, SpriteFrame, SpriteAtlas, Button, EventHandler, Node } from "cc";
import { IUIBase } from "./IUIBase";
import { EventMgr } from "../../event/EventMgr";
import { ResTracker, ResMgr } from "../../res";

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

    // 初始化
    public init(): void {
        this.m_view = {};
        this.m_events = new Map<string, IUIEvent[]>();
        this._bindNode(this.node);
        this.registerEvent();
    }

    // 初始化视图
    public initView(params?: any): void { }

    // 刷新视图
    public refreshView(params?: any): void { }

    // 注册/监听事件
    public registerEvent(): void { }

    // 绑定节点
    private _bindNode(root: Node): void {
        for (let i = 0; i < root.children.length; i++) {
            const child = root.children[i];
            if (child.name.startsWith("_")) {
                this.m_view[child.name] = child;
            }
            this._bindNode(child);
        }
    }

    //设置文本
    public SetLabel(target: string | Node | Label, text: string): void {
        let lbCom = this._getComponent(target, Label);

        if (!lbCom) return;
        lbCom.string = text;
    }

    //设置精灵
    public SetSprite(target: string | Node | Sprite, atlasPath: string, iconName: string): void {
        let spCom = this._getComponent(target, Sprite);

        let completeFun = (spriteFrame: SpriteFrame, spriteAtlas: SpriteAtlas) => {
            if (!spriteFrame) return;
            spCom.spriteFrame = spriteFrame;
            EventMgr.getIns().emit(ResTracker.Event.TRACK, [this.node, spriteFrame]);
            EventMgr.getIns().emit(ResTracker.Event.TRACK, [this.node, spriteAtlas]);
        }

        ResMgr.getIns().loadSpriteFrameBySpriteAltas(atlasPath, iconName, completeFun);
    }

    //注册点击事件
    protected onBtnEvent(
        target: string | Node | Button,
        callBack: Function,
        targetClz: any,
        once: boolean = false,
        clear: boolean = true,
    ): void {
        let btnCom = this._getComponent(target, Button, true);
        let viewNode = btnCom.node;

        if (clear) viewNode.off(Button.EventType.CLICK);

        let handler = new EventHandler();
        handler.component = targetClz.name;
        handler.handler = callBack.name;
        handler.target = targetClz.node;

        once ? viewNode.once(Button.EventType.CLICK, callBack, targetClz) : viewNode.on(Button.EventType.CLICK, callBack, targetClz);
    }

    //注销按钮事件
    protected offBtnEvent(
        target: string | Node | Button,
        callBack: Function,
        targetClz: any,
    ): void {
        let btnCom = this._getComponent(target, Button);
        if (!btnCom) return;
        let viewNode = btnCom.node;

        viewNode.off(Button.EventType.CLICK, callBack, targetClz);
        viewNode.off(Button.EventType.CLICK, callBack, targetClz);
    }

    //获取组件
    _getComponent<T extends Component>(target: string | Node | T, component: new () => T, autoAdd: boolean = false): T | null {
        let targetCom: T = null;
        if (target instanceof Node) {
            targetCom = target.getComponent(component);
            if (!targetCom && autoAdd) {
                targetCom = target.addComponent(component);
            }
        } else if (target instanceof Component) {
            return target;
        } else {
            let viewNode = this.m_view[target];
            if (!viewNode) return null;
            targetCom = viewNode.getComponent(component);
            if (!targetCom && autoAdd) {
                targetCom = viewNode.addComponent(component);
            }
        }
        return targetCom;
    }

    protected OnClose(): void {
        EventMgr.getIns().emit(ResTracker.Event.FREEALL, [this.node]);
        this.node.destroy();
    }
}


