import { _decorator, Component, director, js, Node, Vec3, view } from 'cc';
import { Singleton } from "./Singleton";
import { ResMgr } from './ResMgr';
import { UIBase } from '../UI/Base/UIBase';
import { Log } from './LogMgr';
import { UILayer } from '../Game/Generic/GameEnum';
import { UITip } from '../UI/UITip';
const { ccclass, property } = _decorator;

@ccclass('UIMgr')
export class UIMgr extends Singleton {

    private m_layers: Node[] = [];

    constructor(layers: Node[]) {
        super();
        this.m_layers = layers;
    }

    public ShowUI(uiPath: string, args?: any, layer?: number): void {
        ResMgr.getIns().loadUI(uiPath, null, (ui: Node) => {
            if (ui == null) {
                Log.error("UI加载失败！", uiPath);
                return;
            }

            //UI组件添加
            let uiCom: UIBase = null;
            if (js.getClassByName(ui.name)) {
                uiCom = ui.addComponent(ui.name) as UIBase;
            }

            if (uiCom) {
                uiCom.init();
                uiCom.initView(args);
            }

            let uiRoot = this.m_layers[UILayer.UI];
            if (layer) {
                uiRoot = this.m_layers[layer];
            }
            uiRoot.addChild(ui);
        });
    }

    //浮动文字
    public ShowSceneText(content: string) {
        this.ShowText(content, null, {
            fadeInDuration: 0.1,
            delayTime: 2,
            fadeOutDuration: 0.1,
        });
    }

    /**
 * 弹出小墨条
 */
    private async ShowText(
        content: string,
        pos: Vec3,
        animationConfig: { fadeInDuration: number; delayTime: number; fadeOutDuration: number }
    ): Promise<UITip> {
        let uiCom: UITip = await this.ShowTip(UITip.PATH, content);
        if (uiCom == null) {
            return;
        }

        // 设置位置
        if (pos == null) {
            let designSize = view.getDesignResolutionSize();
            uiCom.node.setPosition(0, designSize.height * 0.15);
        } else {
            uiCom.node.setPosition(pos.x, pos.y);
        }

        // 设置内容
        uiCom.init(content);

        // 播放动画
        uiCom.playFloat(animationConfig);

        return uiCom;
    }

    public ShowTip(uiPath: string, args?: any): Promise<UITip> {
        return new Promise((resolve, reject) => {
            ResMgr.getIns().loadUI(uiPath, null, (ui: Node) => {
                if (ui == null) {
                    Log.error("UI加载失败！", uiPath);
                    return;
                }

                // 设置父节点
                let uiRoot = director.getScene().getChildByName("Canvas");
                uiRoot.addChild(ui);

                let uiCom: UITip = ui.getComponent(UITip);
                resolve(uiCom);
            });
        });
    }
}