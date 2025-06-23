// import { _decorator, Component, JsonAsset, Node } from 'cc';
// const { ccclass, property } = _decorator;
// import * as cfg from "db://assets/Scripts/Config/schema";

// /**
//  * 表管理器
//  * 需配合Luban工具
//  * Luban工具导出的类默认在db://assets/Scripts/Config中
//  */
// @ccclass('ConfigMgr')
// export class ConfigMgr  {
//     private _configMap: Map<string, JsonAsset> = new Map(); //表数据集合<表名，表数据>
//     private _dataBase: cfg.Tables; //Luban工具分装好的表数据
//     get DataBase(): cfg.Tables { return this._dataBase; } //获取表数据
    

//     init(datas:JsonAsset[]): void {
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

