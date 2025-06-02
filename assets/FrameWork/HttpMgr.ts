import { _decorator, Component, JsonAsset, Node } from 'cc';
import { Singleton } from './Singleton';
const { ccclass, property } = _decorator;
import * as cfg from "../Config/schema";
import { Log } from './LogMgr';

/**
 * Http请求管理器
 * 主要用于处理Http请求的发送和接收
 */
@ccclass('HttpMgr')
export class HttpMgr extends Singleton {

    private static URL: string = "http://localhost:3000/"; //服务器地址

    // 注册账号
    public RegisterAccount(username: string, password: string, callback: (any) => void, target: any): void {
        let url = HttpMgr.URL + "api/account/register";
        let body = {
            username: username,
            password: password
        }
        this.request(url, "POST", body, callback, target);
    }

    
    // 登录账号
    public LoginAccount(username: string, password: string, callback: (any) => void, target: any): void {
        let url = HttpMgr.URL + "api/account/login";
        let body = {
            username: username,
            password: password
        }
        this.request(url, "POST", body, callback, target);
    }

    // 获取游戏数据
    public GetGameInfo(playerId: string, callback: (any) => void, target: any): void {
        let url = HttpMgr.URL + "login";
        let body = {
            playerId: playerId
        }
        this.request(url, "GET", body, callback, target);
    }

    private request(url: string, method: string, body: any, receiveFunc: (rsp: any) => void, target: any): void {
        const xhr = new XMLHttpRequest();
        xhr.open(method, url);
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.timeout = 5000; // 设置超时时间为5秒

        xhr.onload = function () {
            let response = JSON.parse(xhr.responseText);
            receiveFunc?.call(target, response);
        };

        xhr.ontimeout = function () {
            Log.error('请求超时');
        };

        xhr.onerror = function () {
            Log.error('网络错误');
        };

        xhr.send(body ? JSON.stringify(body) : null);
    }
}

