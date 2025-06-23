import { _decorator, CCBoolean, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 分层渲染根节点
 * 挂载的节点将不再按照节点树顺序渲染，而是按照层级顺序渲染
 */
@ccclass('LayerRenderRoot')
export class LayerRenderRoot extends Component {

    protected onEnable(): void {
        this.node["LayerRenderRoot"] = this;
    }

    protected onDisable(): void {
        this.node["LayerRenderRoot"] = null;
    }
}


