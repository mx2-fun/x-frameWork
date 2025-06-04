// import { Asset, Component, isValid } from "cc";
// import { EventMgr } from "../event/EventMgr";
// import { LoaderMgr } from "./LoaderMgr";

// //资源追踪
// export class ResTracker extends Component {
//     // m_trackUuid: string;      //追踪资源的uuid
//     // m_assets: Array<Asset>;      //追踪资源列表

//     // static Event = {
//     //     TRACK: "ResTracker_track",
//     //     FREE: "ResTracker_free",
//     //     FREEALL: "ResTracker_free_all",
//     // };

//     // public init(trackUuid: string): void {
//     //     this.m_assets = new Array<Asset>();
//     //     this.m_trackUuid = trackUuid;

//     //     this._registerEvent();
//     // }

//     // public track(asset: Asset): void {
//     //     this.m_assets.push(asset);
//     //     LoaderMgr.getIns().track(asset);
//     // }

//     // private _free(asset: Asset): void {
//     //     let index = this.m_assets.indexOf(asset);
//     //     LoaderMgr.getIns().tryFree(asset.uuid);
//     //     if (index !== -1) {
//     //         this.m_assets.splice(index, 1);
//     //     }
//     // }

//     // private _freeAll(): void {
//     //     this.m_assets.forEach((asset) => {
//     //         if (isValid(asset)) {
//     //             LoaderMgr.getIns().tryFree(asset.uuid);
//     //         }
//     //     });
//     // }

//     // public onDestroy(): void {
//     //     EventMgr.getIns().offAll(this);
//     // }

//     // private _registerEvent(): void {
//     //     EventMgr.getIns().on(ResTracker.Event.TRACK, this._onTrackHandler, this);
//     //     EventMgr.getIns().on(ResTracker.Event.FREEALL, this._onFreeAllHandler, this);
//     //     EventMgr.getIns().on(ResTracker.Event.FREE, this._onFreeHandler, this);
//     // }

//     // private _onTrackHandler(args: any): void {
//     //     let target = args[0];
//     //     let targetUuid = target?.uuid;
//     //     let asset = args[1];

//     //     if (targetUuid === this.m_trackUuid && isValid(asset)) {
//     //         this.track(asset);
//     //     }
//     // }

//     // private _onFreeHandler(args: any): void {
//     //     let target = args[0];
//     //     let targetUuid = target?.uuid;
//     //     let asset = args[1];

//     //     if (targetUuid === this.m_trackUuid) {
//     //         this._free(asset);
//     //     }
//     // }

//     // private _onFreeAllHandler(args: any): void {
//     //     let target = args[0];
//     //     let targetUuid = target?.uuid;

//     //     if (targetUuid === this.m_trackUuid) {
//     //         this._freeAll();
//     //     }
//     // }
// }