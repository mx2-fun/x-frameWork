/*
 * @Author: mxmx
 * @Date: 2025-06-03 00:40:00
 * @LastEditors: mxmx
 * @LastEditTime: 2025-06-03 08:56:29
 */
// import { _decorator, assetManager, Component, gfx, instantiate, Node, Prefab, Sprite, SpriteAtlas, Texture2D } from 'cc';
// import { Singleton } from './Singleton';
// import { Log } from './LogMgr';
// import { ResTracker } from '../UI/Base/ResTracker';
// const { ccclass, property } = _decorator;

// /**
//  * 资源管理器
//  * 功能：
//  * 1. 加载资源
//  * 2. 加载UI
//  */
// @ccclass('ResMgr')
// export class ResMgr extends Singleton {

//     public loadRes(bName: string, resPath: string, callback: Function) {
//         assetManager.loadBundle(bName, (err, bundle) => {
//             if (err) {
//                 Log.error(err);
//                 return;
//             }
//             bundle.load(resPath, (err, asset) => {
//                 if (err) {
//                     Log.error(err);
//                     return;
//                 }
//                 callback.apply(this, asset);
//             });
//         });
//     }

//     public async loadUI(uiPath: string, args?: any, callback?: Function): Promise<void> {
//         return new Promise((resolve, reject) => {
//             const bundle = assetManager.getBundle("Res");
//             if (!bundle) {
//                 assetManager.loadBundle("Res", (err, bundle) => {
//                     if (err) {
//                         Log.error(err);
//                         reject();
//                         return;
//                     }

//                     bundle.load(uiPath, (err, asset) => {
//                         if (err) {
//                             Log.error(err);
//                             reject();
//                             return;
//                         }
//                         //UI预制体生成
//                         const prefab = asset as Prefab;
//                         let ui = instantiate(prefab);

//                         //资源管理组件
//                         let resTracker = ui.addComponent(ResTracker);
//                         resTracker.init(ui.uuid);
//                         resTracker.track(prefab);

//                         if (callback) callback.apply(this, [ui]);
//                         resolve();
//                     });
//                 });
//             } else {
//                 bundle.load(uiPath, (err, asset) => {
//                     if (err) {
//                         Log.error(err);
//                         reject();
//                         return;
//                     }
//                     //UI预制体生成
//                     const prefab = asset as Prefab;
//                     let ui = instantiate(prefab);

//                     //资源管理组件
//                     let resTracker = ui.addComponent(ResTracker);
//                     resTracker.init(ui.uuid);
//                     resTracker.track(prefab);

//                     if (callback) callback.apply(this, [ui]);
//                     resolve();
//                 });
//             }
//         });
//     }

//     public loadSpriteFrameBySpriteAltas(atlas: string, iconName: string, callback?: Function, ABName: string = "Res") {
//         let loadFunc = () => {
//             bundle.load(atlas, (err, asset) => {
//                 if (err) {
//                     Log.error(err);
//                     return;
//                 }

//                 const spriteAtlas = asset as SpriteAtlas;
//                 let spriteFrame = spriteAtlas.getSpriteFrame(iconName);

//                 if (!spriteFrame) return;
//                 if (callback) callback.apply(this, [spriteFrame, spriteAtlas]);
//             });
//         }

//         const bundle = assetManager.getBundle(ABName);
//         if (!bundle) {
//             assetManager.loadBundle(ABName, (err, bundle) => {
//                 if (err) {
//                     Log.error(err);
//                     return;
//                 }

//                 loadFunc();
//             });
//         }

//         loadFunc();
//     }

//     public loadAllConfigs(callback: Function): Promise<void> {
//         return new Promise((resolve, reject) => {
//             const bundle = assetManager.getBundle("Config");
//             if (!bundle) {
//                 assetManager.loadBundle("Config", (err, bundle) => {
//                     if (err) {
//                         Log.error(err);
//                         return;
//                     }

//                     bundle.loadDir("", (err, assets) => {
//                         if (err) {
//                             Log.error(err);
//                             return;
//                         }
//                         resolve();
//                         callback.apply(this, [assets]);
//                     });
//                 });
//             } else {
//                 bundle.loadDir("", (err, assets) => {
//                     if (err) {
//                         Log.error(err);
//                         return;
//                     }
//                     resolve();
//                     callback.apply(this, [assets]);
//                 });
//             }
//         });
//     }

//     public LoadPrefab(bundleName: string, path: string, callback: Function, target: any) {
//         assetManager.loadBundle(bundleName, (err, bundle) => {
//             if (err) {
//                 Log.error(err);
//                 return;
//             }
//             bundle.load(path, (err, asset) => {
//                 if (err) {
//                     Log.error(err);
//                     return;
//                 }
//                 callback.apply(this, [asset]);
//             });
//         });
//     }

// }


