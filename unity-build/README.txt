Place Unity WebGL export here renamed exactly:
build.loader.js
build.data (or build.data.br/.gz with server headers)
build.framework.js
build.wasm
StreamingAssets/ (if used)
The site auto-detects build.loader.js; otherwise Three.js fallback lab runs.
Unity side: GameObject "WorkshopManager" with method LoadWorkshop(string scene)
receiving RoboticsScene / ElectricCarScene / NetworkScene.
