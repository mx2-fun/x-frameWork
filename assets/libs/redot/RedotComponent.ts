// import {
//     _decorator,
//     CCBoolean,
//     ccenum,
//     CCInteger,
//     CCString,
//     Component,
//     Enum,
//     EventHandler,
//     instantiate,
//     Label,
//     Layers,
//     Node,
//     NodeEventType,
//     Sprite,
//     UITransform,
//     Vec3,
// } from "cc";
// import { RedotListener } from "./RedotListener";
// import { CCFloat } from "cc";
// import { Button } from "cc";
// import { RedotKey } from "./RedotContext";
// const { ccclass, property } = _decorator;

// /**
//  * 红点ID类型
//  */
// export enum KeyType {
//     Number = 1,
//     String = 2,
// }
// Enum(KeyType);

// /**
//  * 红点显示类型
//  */
// export enum RedotType {
//     Redot = 1,
//     NumRedot = 2,
//     UpArrow = 3,
//     CircleNew = 4,
// }
// Enum(RedotType);

// /**
//  * 红点显示位置
//  */
// export enum PosType {
//     Left = 1,
//     Right = 2,
//     Up = 3,
//     Bottom = 4,
//     Top_Left = 5,
//     Top_Right = 6,
//     Bottom_Left = 7,
//     Bottom_Right = 8,
// }
// Enum(PosType);

// @ccclass("RedotItem")
// class RedotItem {
//     @property({
//         type: RedotType,
//         tooltip: "红点显示类型",
//     })
//     RedotType: RedotType = RedotType.Redot;

//     @property({
//         type: Node,
//         tooltip: "红点父物体(以该物体的坐标为参照点)",
//     })
//     Parent: Node;

//     @property({
//         type: PosType,
//         tooltip: "红点位置",
//     })
//     RedotPos: PosType = PosType.Top_Right;

//     @property({
//         type: Vec3,
//         tooltip: "红点位置偏移",
//     })
//     RedotOffset: Vec3 = new Vec3(0, 0, 0);

//     @property({
//         type: CCFloat,
//         tooltip: "红点缩放",
//     })
//     scale: number = 1;
// }

// interface IRedotEntity {
//     Key: string;
//     ItemList: RedotItem[];
//     KeyType?: KeyType;
//     IsLoadByConfig?: boolean;
//     ID?: number;
//     RedotType?: RedotType;
//     PriorityDisplay?: boolean;
//     priority?: number;
//     FunctionList?: boolean;
//     functionID?: number;
//     isDynamic?: boolean;
//     CustomEvent?: boolean;
//     activeEvent?: EventHandler;
//     updateEvent?: EventHandler;
//     closeEvent?: EventHandler;
// }

// @ccclass("RedotEntity")
// export class RedotEntity {

//     constructor(data?: IRedotEntity) {
//         this.KeyType = data?.KeyType || KeyType.Number;
//         this.RedotItemList = data?.ItemList || [];
//         this.ID = data?.ID || 0;
//         this.Key = data?.Key || "";
//         this.IsLoadByConfig = data?.IsLoadByConfig || false;
//         this.PriorityDisplay = data?.PriorityDisplay || false;
//         this.priority = data?.priority || 0;
//         this.FunctionList = data?.FunctionList || false;
//         this.functionID = data?.functionID || 0;
//         this.isDynamic = data?.isDynamic || false;
//         this.CustomEvent = data?.CustomEvent || false;
//         this.activeEvent = data?.activeEvent || null;
//         this.updateEvent = data?.updateEvent || null;
//         this.closeEvent = data?.closeEvent || null;
//     }

//     @property({
//         type: KeyType,
//         tooltip: "红点ID类型",
//     })
//     KeyType: KeyType = KeyType.Number;

//     @property({
//         type: Number,
//         tooltip: "红点表ID",
//         visible() {
//             return this.KeyType == KeyType.Number;
//         },
//     })
//     ID: number;

//     @property({
//         type: CCString,
//         tooltip: "红点关键字",
//         visible() {
//             return this.KeyType == KeyType.String;
//         },
//     })
//     Key: string = "";

//     @property({
//         type: CCBoolean,
//         tooltip: "读表配置加载",
//     })
//     IsLoadByConfig: boolean = false;

//     @property({
//         type: [RedotItem],
//         tooltip: "显示的红点",
//     })
//     RedotItemList: RedotItem[] = [];

//     @property({
//         type: CCBoolean,
//         tooltip: "开启优先显示(相同优先组下，优先级越大，越优先显示，其余不显示)",
//     })
//     PriorityDisplay: boolean = false;

//     @property({
//         type: CCInteger,
//         tooltip: "优先级",
//         visible() {
//             return this.PriorityDisplay;
//         },
//     })
//     priority: number = 0;

//     @property({
//         type: CCInteger,
//         tooltip: "优先级组",
//         visible() {
//             return this.PriorityDisplay;
//         },
//     })
//     priorityGroup: number = 0;

//     @property({
//         type: CCBoolean,
//         tooltip: "功能限制(未开启的功能则不显示红点)",
//     })
//     FunctionList: boolean = false;

//     @property({
//         type: CCInteger,
//         tooltip: "功能id",
//         visible() {
//             return this.FunctionList;
//         },
//     })
//     functionID: number = 0;

//     @property({
//         type: CCBoolean,
//         tooltip: "功能解锁时显示红点，点击后消失",
//         visible() {
//             return this.FunctionList;
//         },
//     })
//     UnlockShowRedot: boolean = false;

//     @property({
//         type: CCInteger,
//         tooltip: "功能解锁时读取的红点配置ID,不填默认读取当前配置",
//         visible() {
//             return this.UnlockShowRedot;
//         },
//     })
//     UnlockRedotID: number = 0;

//     @property({
//         type: CCBoolean,
//         tooltip: "动态红点(动态列表需要开启)",
//     })
//     isDynamic: boolean = false;

//     @property({
//         type: CCInteger,
//         tooltip: "动态红点组(同一父节点上挂有多个红点则要分组)",
//         visible() {
//             return this.isDynamic;
//         },
//     })
//     dynamicGroup: number = 0;

//     @property({
//         type: CCBoolean,
//         tooltip: "自定义事件",
//     })
//     CustomEvent: boolean = false;

//     @property({
//         type: EventHandler,
//         tooltip: "激活红点触发事件",
//         visible() {
//             return this.CustomEvent;
//         },
//     })
//     activeEvent: EventHandler;

//     @property({
//         type: EventHandler,
//         tooltip: "更新红点触发事件",
//         visible() {
//             return this.CustomEvent;
//         },
//     })
//     updateEvent: EventHandler;

//     @property({
//         type: EventHandler,
//         tooltip: "关闭红点触发事件",
//         visible() {
//             return this.CustomEvent;
//         },
//     })
//     closeEvent: EventHandler;

//     @property({
//         type: CCBoolean,
//         tooltip: "禁用世界缩放",
//     })
//     disableWorldScale: boolean = false;

//     @property({
//         type: CCBoolean,
//         tooltip: "点击触发",
//     })
//     clickbool: boolean = false;

//     @property({
//         type: CCString,
//         tooltip: "点击触发名字",
//         visible() {
//             return this.clickbool;
//         },
//     })
//     clickName: string = "";

//     isHide: boolean = false;

//     curShowType: RedotType = RedotType.Redot;
//     isSpawnRedot: boolean = false;
//     isPriorityShowing: boolean = true; //正在优先显示
// }

// @ccclass("RedotComponent")
// export class RedotComponent extends Component {
//     @property([RedotEntity])
//     RedotList: RedotEntity[] = [];

//     private _redotItemList: Map<string, Node[]> = new Map<string, Node[]>();

//     start() {
//         this.RegisterListen();
//         this.InitRedotEntity();
//     }

//     _findRedot(key: number | string): RedotEntity {
//         if (!this.RedotList || this.RedotList.length <= 0) return null;

//         if (typeof key == "number") {
//             for (let redot of this.RedotList) {
//                 if (redot.ID == key) {
//                     return redot;
//                 }
//             }
//         } else if (typeof key == "string") {
//             for (let redot of this.RedotList) {
//                 if (redot.Key == key) {
//                     return redot;
//                 }
//             }
//         }
//         return null;
//     }

//     QuickAddRedotListen(key: string, parent: Node): void {
//         let entity = new RedotEntity({
//             Key: key,
//             ItemList: [{
//                 RedotType: RedotType.Redot,
//                 Parent: parent,
//                 RedotPos: PosType.Top_Right,
//                 RedotOffset: new Vec3(0, 0, 0),
//                 scale: 1,
//             }],
//         });


//         this._addRedotListen(entity);
//     }

//     AddRedotListen(data: IRedotEntity): void {
//         let entity = new RedotEntity(data);
//         this._addRedotListen(entity);
//     }

//     _addRedotListen(entity: RedotEntity) {
//         let redot = null;
//         //移除相同实体红点
//         if (entity.KeyType == KeyType.Number) {
//             redot = this._findRedot(entity.ID);
//         } else if (entity.KeyType == KeyType.String) {
//             redot = this._findRedot(entity.Key);
//         }

//         if (redot) {
//             if (redot.KeyType == KeyType.Number) {
//                 this.RemoveRedotListen(redot.ID);
//             } else if (redot.KeyType == KeyType.String) {
//                 this.RemoveRedotListen(redot.Name);
//             }
//         }

//         this.RedotList.push(entity);
//         this.CheckDynamicRedot(entity);
//         this.InitRedot(entity);
//         this.UpdateRedotItem(entity);
//     }

//     // 如果存在红点Key相同的红点，则移除红点监听（防止动态加载）
//     CheckDynamicRedot(entity: RedotEntity) {
//         if (entity.isDynamic) {
//             //找到相同的Key红点
//             let redotList = this.RedotList.filter((redot) => {
//                 if (entity.Key == redot.Key) return false;
//                 if (entity.dynamicGroup != 0) {
//                     return (
//                         redot.isDynamic && redot.dynamicGroup == entity.dynamicGroup
//                     );
//                 } else {
//                     return redot.isDynamic;
//                 }
//             });

//             //如果存在，则将其监听移除
//             if (redotList && redotList.length > 0) {
//                 for (let redot of redotList) {
//                     if (redot.KeyType == KeyType.Number) {
//                         this.RemoveRedotListen(redot.ID);
//                     } else if (redot.KeyType == KeyType.String) {
//                         this.RemoveRedotListen(redot.Key);
//                     }
//                 }
//             }
//         }
//     }

//     RemoveRedotListen(key: number | string) {
//         let redot = this._findRedot(key);
//         if (redot) {
//             this.RedotList.splice(this.RedotList.indexOf(redot), 1);
//             let redotItem = this._redotItemList.get(redot.Key);
//             if (redotItem) {
//                 for (let i = redotItem.length - 1; i >= 0; i--) {
//                     let redot = redotItem[i];
//                     redot.destroy();
//                 }
//                 this._redotItemList.delete(redot.Key);
//             }
//         }
//     }

//     RegisterListen() {

//     }

//     UnRegisterListen() {

//     }

//     onDestroy(): void {
//         this.UnRegisterListen();
//     }

//     /**
//      * 点击红点回调
//      * @param str
//      * @returns
//      */
//     ClickRedCallBack(str: string): void {
//         if (!this.RedotList || this.RedotList.length <= 0) return;
//         //米有红点无需做逻辑

//         for (let i = this.RedotList.length; i >= 0; i--) {
//             let entity = this.RedotList[i];
//             if (entity?.clickbool) {
//                 if (entity.clickName == str) {
//                     entity.isHide = true;
//                 } else {
//                     entity.isHide = false;
//                 }
//                 let redotNode = this._redotItemList.get(entity.Key);
//                 if (!redotNode) continue;
//                 this.UpdateRedotItem(entity);
//             }
//         }
//     }

//     InitRedot(entity: RedotEntity) {
//         if (entity.IsLoadByConfig) {
//             let redotConfig = null;
//             if (redotConfig) {
//                 if (entity.Key == "") {
//                     entity.Key = RedotKey[entity.ID];
//                 }
//                 //TODO:读表初始化
//             }
//         }

//         if (entity.Key == "" && entity.ID > 0) {
//             entity.Key = RedotKey[entity.ID];
//         }
//     }

//     InitRedotEntity() {
//         if (this.RedotList.length > 0) {
//             for (let redot of this.RedotList) {
//                 // 读表配置初始化红点数据
//                 this.InitRedot(redot);

//                 // 初始化红点
//                 this.UpdateRedotItem(redot);
//             }
//         }
//     }

//     UpdateRedotView() {
//         if (!this.RedotList || this.RedotList.length <= 0) return;

//         for (let i = this.RedotList.length; i >= 0; i--) {
//             this.UpdateRedotItem(this.RedotList[i]);
//         }
//     }

//     //优先显示
//     _priorityShow(entity: RedotEntity): void {
//         //优先级显示红点物体筛选
//         let RedotList: RedotEntity[] = [];
//         if (entity.priorityGroup > 0) {
//             RedotList = this.RedotList.filter((redot) => {
//                 //红点激活
//                 return (
//                     RedotMgr.getIns().IsRedotActive(redot.Key) &&
//                     //优先显示
//                     redot.PriorityDisplay &&
//                     //优先组相同
//                     redot.priorityGroup == entity.priorityGroup
//                 );
//             });
//         }
//         if (RedotList.length <= 0) return;

//         //有竞争红点,找到最大优先级的红点
//         let maxPriorityEntity = RedotList[0];
//         for (let redot of RedotList) {
//             if (redot.priority > maxPriorityEntity.priority) {
//                 maxPriorityEntity = redot;
//             }
//         }
//         maxPriorityEntity.isPriorityShowing = true;

//         //关闭所有竞争红点
//         for (let redot of RedotList) {
//             if (redot.Key != maxPriorityEntity.Key) {
//                 let redotNode = this._redotItemList.get(redot.Key);
//                 if (redotNode) {
//                     this._hideRedot(redot, redotNode);
//                 }
//                 redot.isPriorityShowing = false;
//             }
//         }
//     }

//     _checkFunction(entity: RedotEntity): boolean {
//         if (entity.FunctionList) {
//             // 功能检测
//             if (entity.functionID > 0) {
//                 // return RedotMgr.getIns().CheckFunctionOpen(entity.functionID);
//             }
//         }
//         return true;
//     }

//     UpdateRedotItem(entity: RedotEntity) {
//         if (!this.RedotList || this.RedotList.length <= 0 || !entity) return;

//         let isActive = false;
//         if (entity.KeyType == KeyType.Number) {
//             isActive = RedotMgr.getIns().IsRedotActive(entity.ID);
//         } else if (entity.KeyType == KeyType.String) {
//             isActive = RedotMgr.getIns().IsRedotActive(entity.Key);
//         }

//         if (!this._redotItemList) return;
//         let redotNode = this._redotItemList.get(entity.Key);

//         // 功能检测
//         if (entity.FunctionList) {
//             if (!this._checkFunction(entity)) return;
//         }

//         if (isActive) {
//             // 生成
//             if (redotNode == null) {
//                 this._spawnRedot(entity);
//             }

//             // 激活更新
//             if (redotNode) {
//                 this._updateRedot(entity, redotNode);
//             }
//         } else {
//             // 隐藏红点
//             if (redotNode) {
//                 this._hideRedot(entity, redotNode);
//             }
//         }

//         // 优先显示
//         if (entity.PriorityDisplay) {
//             this._priorityShow(entity);
//             return;
//         }
//     }

//     _spawnRedot(entity: RedotEntity) {
//         if (entity.isSpawnRedot) return;
//         for (let index = 0; index < entity.RedotItemList.length; index++) {
//             let redotItem = entity.RedotItemList[index];
//             ResMgr.getIns().LoadPrefab(
//                 "GUI",
//                 `Prefabs/Redot/${RedotType[redotItem.RedotType]}`,
//                 (prefab) => {
//                     let parent = redotItem.Parent;
//                     if (this._findRedot(entity.Key) == null || parent == null || !parent.isValid) {
//                         prefab.destroy();
//                         return;
//                     }

//                     if (entity.PriorityDisplay && !entity.isPriorityShowing) {
//                         prefab.destroy();
//                         entity.isSpawnRedot = false;
//                         return;
//                     }
//                     // entity.curShowType = type;

//                     if (entity.isDynamic) {
//                         let com: RedotListener = prefab.addComponent(RedotListener);
//                         com.init(this, entity.Key);
//                     }

//                     this._updateRedotPos(entity, prefab, index);

//                     let data = this._redotItemList.get(entity.Key);
//                     if (!data) {
//                         this._redotItemList.set(entity.Key, [prefab]);
//                     } else {
//                         data.push(prefab);
//                     }
//                 },
//                 this,
//             );
//         }

//         if (entity.activeEvent) {
//             entity.activeEvent.emit([entity]);
//         }
//         entity.isSpawnRedot = true;
//     }

//     _updateRedot(entity: RedotEntity, redotNode: Node[]) {
//         if (!redotNode || redotNode.length <= 0) return;

//         for (let i = 0; i < redotNode.length; i++) {
//             let redot = redotNode[i];
//             this._updateRedotPos(entity, redot);
//             let redotData = entity.RedotItemList[i];
//             if (redotData.RedotType == RedotType.NumRedot) {
//                 redot.getComponentInChildren(Label).string = RedotMgr.getIns().GetRedotNum(entity.ID).toString();
//             }
//         }

//         if (entity.updateEvent) {
//             entity.updateEvent.emit([entity]);
//         }
//     }

//     _hideRedot(entity: RedotEntity, redotNode: Node[]) {
//         if (!redotNode || redotNode.length <= 0) return;

//         for (let i = 0; i < redotNode.length; i++) {
//             let redot = redotNode[i];
//             redot.active = false;
//             //闪光效果关闭
//             let flash_node = redot.parent.getChildByName("flash");
//             if (flash_node) {
//                 flash_node.active = false;
//             }
//         }

//         if (entity.closeEvent) {
//             entity.closeEvent.emit([entity]);
//         }
//     }

//     _updateRedotPos(entity: RedotEntity, redotNode: Node, index: number = 0) {
//         let redotItem = entity.RedotItemList[index];
//         if (!redotItem.Parent || !redotItem.Parent.isValid) return;
//         redotItem.Parent.addChild(redotNode);
//         let localPos = this._getLocalPostion(entity, index);
//         redotNode.setPosition(localPos);

//         if (!entity.disableWorldScale) {
//             if (
//                 redotItem.Parent.worldScale.x > 0 &&
//                 redotItem.Parent.worldScale.y > 0 &&
//                 redotItem.Parent.worldScale.z > 0
//             )
//                 redotNode.worldScale = new Vec3(redotItem.scale, redotItem.scale, redotItem.scale);
//         }

//         redotNode.active = true && !entity.isHide;
//     }

//     _getLocalPostion(entity: RedotEntity, index: number = 0) {
//         let redotItem = entity.RedotItemList[index];
//         let parentNode = redotItem.Parent;
//         let pos = new Vec3();

//         const parentWidth = parentNode.getComponent(UITransform).width;
//         const parentHeight = parentNode.getComponent(UITransform).height;
//         const anchorX = parentNode.getComponent(UITransform).anchorX;
//         const anchorY = parentNode.getComponent(UITransform).anchorY;
//         // 计算基础位置
//         switch (redotItem.RedotPos) {
//             case PosType.Left:
//                 pos.set(-parentWidth / 2, 0, 0);
//                 break;
//             case PosType.Right:
//                 pos.set(parentWidth / 2, 0, 0);
//                 break;
//             case PosType.Up:
//                 pos.set(0, parentHeight / 2, 0);
//                 break;
//             case PosType.Bottom:
//                 pos.set(0, -parentHeight / 2, 0);
//                 break;
//             case PosType.Top_Left:
//                 pos.set(-parentWidth / 2, parentHeight / 2, 0);
//                 break;
//             case PosType.Top_Right:
//                 pos.set(parentWidth / 2, parentHeight / 2, 0);
//                 break;
//             case PosType.Bottom_Left:
//                 pos.set(-parentWidth / 2, -parentHeight / 2, 0);
//                 break;
//             case PosType.Bottom_Right:
//                 pos.set(parentWidth / 2, -parentHeight / 2, 0);
//                 break;
//         }

//         // 计算相对于锚点的本地坐标
//         pos.x -= parentWidth * (anchorX - 0.5);
//         pos.y -= parentHeight * (anchorY - 0.5);

//         // 加上偏移量
//         pos.add(redotItem.RedotOffset);
//         return pos; // 返回计算出的本地位置
//     }

//     protected update(dt: number): void { }
// }
