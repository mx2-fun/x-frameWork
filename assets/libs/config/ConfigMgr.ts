// import { _decorator, Component, JsonAsset, Node } from 'cc';
// import { Singleton } from './Singleton';
// const { ccclass, property } = _decorator;
// import * as cfg from "../Config/schema";

// /**
//  * 表管理器
//  * 需配合Luban工具
//  */
// @ccclass('ConfigMgr')
// export class ConfigMgr extends Singleton {

//     private _configMap: Map<string, JsonAsset> = new Map(); //表数据集合<表名，表数据>
//     private _dataBase: cfg.Tables; //Luban工具分装好的表数据
//     get DataBase(): cfg.Tables { return this._dataBase; } //获取表数据
    

//     Init(datas:JsonAsset[]): void {
//         //初始化表数据
//         this._configMap.clear();
//         for (let i = 0; i < datas.length; i++) {
//             let data = datas[i];
//             if (data) {
//                 this._configMap.set(data.name, data);
//             }
//         } 

//         let loader = (file: string) => {
//             return this._configMap.get(file).json;
//         }
//         this._dataBase = new cfg.Tables(loader);
//     }

// }

