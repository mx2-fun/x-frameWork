import { _decorator, CCBoolean, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 分层渲染组件
 * 挂载的节点将不再按照节点树顺序渲染，而是按照层级顺序渲染
 */
@ccclass('LayerRender')
export class LayerRender extends Component {
    renderChildren: Map<number, Node[]>;

    protected onLoad(): void {
        this.renderChildren = new Map();
    }
}


