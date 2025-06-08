import { _decorator, CCInteger, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

/**
 * 自定义层级(分层渲染子组件)
 * 用于定义节点渲染层级信息
 */
@ccclass('CustomLayer')
export class CustomLayer extends Component {
    @property({ serializable: true })
    _layer: number = 0; // 渲染层级，数字越小越先渲染
    @property({ serializable: true })
    _order: number = 0; // 渲染顺序，数字越小越先渲染

    @property({ type: CCInteger, tooltip: '渲染层级，数字越小越先渲染' })
    get layer(): number {
        return this._layer;
    }
    set layer(value: number) {
        if (this._layer === value) {
            return; // 如果层级没有变化，则不做任何操作
        }
        this._layer = value;
        this.node["renderLayer"] = this._layer; // 更新节点上的 layerRender 引用
    }

    @property({ type: CCInteger, tooltip: '渲染顺序，相同渲染层级下，数字越小越先渲染' })
    get order(): number {
        return this._order;
    }
    set order(value: number) {
        if (this._order === value) {
            return; // 如果顺序没有变化，则不做任何操作
        }
        this._order = value;
        this.node["renderOrder"] = this._order; // 更新节点上的 renderOrder 引用
    }

    protected onLoad(): void {
        this.node["customLayer"] = this; // 将自身挂载到节点上，方便其他组件访问
        this.node["renderLayer"] = this._layer; // 初始化节点上的 layerRender 引用
        this.node["renderOrder"] = this._order; // 初始化节点上的 renderOrder 引用
    }
}


