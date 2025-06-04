// import { _decorator, Component, Node } from "cc";
// import { RedotComponent } from "./RedotComponent";
// const { ccclass, property } = _decorator;

// //动态红点使用（防止收入对象池监听错误）
// @ccclass("RedotListener")
// export class RedotListener extends Component {
//     private _redotComponent: RedotComponent = null;
//     private _redotKey: string = "";

//     public init(redotCom: RedotComponent, key: string) {
//         this._redotComponent = redotCom;
//         this._redotKey = key;
//     }

//     protected onDisable(): void {
//         if (this._redotComponent && this._redotKey) {
//             this._redotComponent.RemoveRedotListen(this._redotKey);
//         }
//     }
// }
