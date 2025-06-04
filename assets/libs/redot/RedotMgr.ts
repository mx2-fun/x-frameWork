// import { RedotSystem, RedotContext, RedotNode, RedotKey } from ".";

// /**
//  * 红点管理器
//  *
//  */
// export class RedotMgr {
//     private _system: RedotSystem;
//     private _context: RedotContext;

//     /**
//      * 启动
//      */
//     public Init(): void {
//         this._context = new RedotContext();
//         this._system = new RedotSystem();
        
//         this._system.Init("Redot");
//     }

//     public Clear(): void {
//         this._system.Clear();
//     }

//     /**
//      * 添加功能红点
//      * @param functionID
//      */
//     public AddFunctionRedot(functionID: number): void {
//         let functionRedot = this._context.functionRedot.get(functionID);
//         if (functionRedot) {
//             for (let id of functionRedot) {
//                 let key = this._findKeyByNumber(id);
//                 this._system.Add(key);
//             }
//             this._context.functionRedot.delete(functionID);
//             EventMgr.getIns().emit("");
//         } else {
//             this._updateRedot();
//         }
//     }

//     /**
//      * 红点是否激活
//      * @param id  红点ID(对应RedotKey)
//      */
//     public IsRedotActive(id: number): boolean;
//     public IsRedotActive(name: string): boolean;
//     public IsRedotActive(key: number | string): boolean {
//         let node: RedotNode = null;
//         if (typeof key == "number") {
//             let _key = this._findKeyByNumber(key);
//             node = this._system.Find(_key);
//         } else if (typeof key == "string") {
//             node = this._system.Find(key);
//         }

//         return node != null;
//     }

//     /**
//      * 获取红点数量
//      * @param id  红点ID(对应RedotKey)
//      */
//     public GetRedotNum(id: number): number;
//     public GetRedotNum(name: string): number;
//     public GetRedotNum(key: number | string): number {
//         let node: RedotNode = null;
//         if (typeof key == "number") {
//             let _key = this._findKeyByNumber(key);
//             node = this._system.Find(_key);
//         } else if (typeof key == "string") {
//             node = this._system.Find(key);
//         }

//         return node.redotNum;
//     }


//     /**
//      * 添加红点
//      * @param id 红点ID(对应RedotKey)
//      */
//     public AddRedot(id: number): boolean;
//     public AddRedot(name: string): boolean;
//     public AddRedot(key: number | string): boolean {
//         let result: boolean = false;

//         if (typeof key == "number") {
//             let _key = this._findKeyByNumber(key);
//             result = this._system.Add(_key);
//         } else if (typeof key == "string") {
//             result = this._system.Add(key);
//         }

//         if (!result) {
//             return false;
//         }

//         //通知界面
//         EventMgr.getIns().emit("");
//         return true;
//     }

//     /**
//      * 删除红点
//      * @param name  红点ID(对应RedotKey)
//      */
//     public DeleteRedot(name: string): boolean;
//     public DeleteRedot(id: number): boolean;
//     public DeleteRedot(key: number | string): boolean {
//         let result: boolean = false;
//         if (typeof key == "number") {
//             let _key = this._findKeyByNumber(key);
//             result = this._system.Delete(_key);
//         } else if (typeof key == "string") {
//             result = this._system.Delete(key);
//         }

//         if (!result) {
//             return false;
//         }

//         //通知界面
//         EventMgr.getIns().emit("");
//         return true;
//     }

//     private _findKeyByNumber(id: number): string {
//         let key = RedotKey[id];
//         return key;
//     }   

//     /**
//      * 更新红点数据(红点数据全部在这处理)
//      */
//     private _updateRedot(): void {


//     }
// }
