import { _decorator, Component, director, js, Node, Vec3, view, Widget } from 'cc';
import { Singleton } from '../base/Singleton';
import { Log } from '../log/Log';
import { IResourceLoader } from '../res/IResourceLoader';
import { UIBase } from './component/UIBase';
import { IUIConfig, UIConfigCenter } from './UIConfigCenter';

const { ccclass, property } = _decorator;

export enum UILayer {
    UI = 0, //UI层
    Popup = 1, //弹窗层
    Toast = 2, //提示层
    Loading = 3, //加载层
    Top = 4, //顶层
    Max = 5, //最大层级
}

@ccclass('UIMgr')
export class UIMgr extends Singleton {

    private m_resLoader: IResourceLoader; // 加载器
    private m_configCenter: UIConfigCenter; // UI配置中心
    private m_layers: Node[]; //层级节点
    private m_canvas: Node; // Canvas节点

    constructor() {
        super();
        this.m_resLoader = null;
        this.m_configCenter = new UIConfigCenter();
        this.m_layers = [];
        this.m_canvas = null;
    }

    public Inject(resLoader: IResourceLoader, canvas: Node): void {
        this.m_resLoader = resLoader;
        this.m_canvas = canvas;
    }

    public Init(): void {
        if (!this.m_resLoader) {
            Log.error("UIMgr未注入资源加载器");
            return;
        }

        // 初始化层级节点
        for (let i = 0; i < UILayer.Max; i++) {
            let layer = this._createFullScreenNode(`layer_${UILayer[i]}`, this.m_canvas);
            this.m_layers.push(layer);
        }
    }

    private _createFullScreenNode(name: string, parent?: Node): Node {
        let fullScreenNode = new Node(name);
        if (parent) fullScreenNode.setParent(parent);
        let widgetCom = fullScreenNode.addComponent(Widget);
        widgetCom.isAlignLeft = true;
        widgetCom.isAlignRight = true;
        widgetCom.isAlignTop = true;
        widgetCom.isAlignBottom = true;
        widgetCom.left = 0;
        widgetCom.right = 0;
        widgetCom.top = 0;
        widgetCom.bottom = 0;
        fullScreenNode.setPosition(Vec3.ZERO);
        return fullScreenNode;
    }

    public AddConfig(id: number, config: IUIConfig): void {
        this.m_configCenter.Add(id, config);
    }


    public ShowUI(id: number, args?: any, layer?: number): void {
        if (!id || id <= 0) return;

        let uicfg: IUIConfig = this.m_configCenter.Get(id);
        if (!uicfg) Log.error(`id:${id}的UI配置未找到！`);

        let uiPath = uicfg.path;
        this.m_resLoader.loadUI(uiPath, null, (ui: Node) => {
            if (ui == null) {
                Log.error("UI加载失败！", uiPath);
                return;
            }

            //UI组件添加
            let uiCom: UIBase = null;
            let uiClazz = js.getClassByName(ui.name);
            if (uiClazz) {
                uiCom = ui.addComponent(ui.name) as UIBase;
            }

            if (uiCom) {
                uiCom.init();
                uiCom.initView(args);
            }

            let uiRoot = uicfg.layer ? this.m_layers[uicfg.layer] : this.m_layers[UILayer.UI];
            if (layer) {
                uiRoot = this.m_layers[layer];
            }
            uiRoot.addChild(ui);
        });
    }

    // //浮动文字
    // public ShowSceneText(content: string) {
    //     this.ShowText(content, null, {
    //         fadeInDuration: 0.1,
    //         delayTime: 2,
    //         fadeOutDuration: 0.1,
    //     });
    // }

    //     /**
    //  * 弹出小墨条
    //  */
    //     private async ShowText(
    //         content: string,
    //         pos: Vec3,
    //         animationConfig: { fadeInDuration: number; delayTime: number; fadeOutDuration: number }
    //     ): Promise<UITip> {
    //         let uiCom: UITip = await this.ShowTip(UITip.PATH, content);
    //         if (uiCom == null) {
    //             return;
    //         }

    //         // 设置位置
    //         if (pos == null) {
    //             let designSize = view.getDesignResolutionSize();
    //             uiCom.node.setPosition(0, designSize.height * 0.15);
    //         } else {
    //             uiCom.node.setPosition(pos.x, pos.y);
    //         }

    //         // 设置内容
    //         uiCom.init(content);

    //         // 播放动画
    //         uiCom.playFloat(animationConfig);

    //         return uiCom;
    //     }

    // public ShowTip(uiPath: string, args?: any): Promise<UITip> {
    //     return new Promise((resolve, reject) => {
    //         this.m_resLoader.loadUI(uiPath, null, (ui: Node) => {
    //             if (ui == null) {
    //                 Log.error("UI加载失败！", uiPath);
    //                 return;
    //             }

    //             // 设置父节点
    //             let uiRoot = director.getScene().getChildByName("Canvas");
    //             uiRoot.addChild(ui);

    //             let uiCom: UITip = ui.getComponent(UITip);
    //             resolve(uiCom);
    //         });
    //     });
    // }
}


export function RegUIConfig<T extends typeof UIBase>(config: IUIConfig): (ui: T) => void {
    return function (target: T): void {
        if (!target) {
            Log.error("Invalid UI:", target);
            return;
        }
        UIMgr.getIns().AddConfig(config.id, config);
    }
}
