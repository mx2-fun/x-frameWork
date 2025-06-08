import { _decorator, CCBoolean, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 分层渲染组件
 * 挂载的节点将不再按照节点树顺序渲染，而是按照层级顺序渲染
 */
@ccclass('LayerRender')
export class LayerRender extends Component {

    protected onLoad(): void {
        this.node["layerRender"] = this; // 将自身挂载到节点上，方便其他组件访问
    }
}


