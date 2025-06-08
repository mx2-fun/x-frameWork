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
    }
}


