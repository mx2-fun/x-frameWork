@echo off
md extensions
cd extensions

if exist "x-framework" (
	goto update
) else (
	goto clone
)

:clone
git clone git@github.com:mxmx-fun/X-FrameWork.git

:update
git pull 

pause