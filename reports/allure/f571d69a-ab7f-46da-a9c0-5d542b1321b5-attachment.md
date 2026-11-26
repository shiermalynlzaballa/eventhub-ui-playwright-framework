# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\playwright\auth.setup.js >> Authenticate as admin
- Location: playwright\auth.setup.js:9:1

# Error details

```
Error: browserType.launch: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\shiezaballa\AppData\Local\ms-playwright\chromium-1255\chrome-win64\chrome.exe --disable-field-trial-config --disable-background-networking --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-back-forward-cache --disable-breakpad --disable-component-extensions-with-background-pages --disable-component-update --no-default-browser-check --disable-default-apps --disable-dev-shm-usage --disable-edgeupdater --disable-extensions --disable-features=AvoidUnnecessaryBeforeUnloadCheckSync,DestroyProfileOnBrowserClose,HttpsUpgrades,HttpsFirstBalancedModeAutoEnable,LensOverlay,MediaRouter,PaintHolding,ThirdPartyStoragePartitioning,AvoidCorsURLLoaderRestartOnRedirect,TcpPortRandomizationWin,OptimizationHints,NetworkTimeServiceQuerying,AimEnabled,PreconnectToSearch,msForceBrowserSignIn,msEdgeUpdateLaunchServicesPreferredVersion --enable-features=CDPScreenshotNewSurface,SkipListAccountsWithoutGaiaCookies --allow-pre-commit-input --disable-hang-monitor --disable-ipc-flooding-protection --disable-popup-blocking --disable-prompt-on-repost --disable-renderer-backgrounding --disable-updater-scheduler --force-color-profile=srgb --metrics-recording-only --no-first-run --password-store=basic --use-mock-keychain --no-service-autorun --disable-search-engine-choice-screen --unsafely-disable-devtools-self-xss-warnings --enable-unsafe-swiftshader --edge-skip-compat-layer-relaunch --disable-stack-profiler --disable-infobars --disable-sync --do-not-de-elevate --no-sandbox --user-data-dir=C:\Users\SHIEZA~1\AppData\Local\Temp\playwright_chromiumdev_profile-fZbUYB --remote-debugging-pipe --no-startup-window
<launched> pid=30764
[pid=30764][err] [1123/113132.159:ERROR:chrome\app\main_dll_loader_win.cc:269] Failed to load Chrome DLL from C:\Users\shiezaballa\AppData\Local\ms-playwright\chromium-1255\chrome-win64\chrome.dll: An Application Control policy has blocked this file. (0x11C7)
Call log:
  - <launching> C:\Users\shiezaballa\AppData\Local\ms-playwright\chromium-1255\chrome-win64\chrome.exe --disable-field-trial-config --disable-background-networking --disable-background-timer-throttling --disable-backgrounding-occluded-windows --disable-back-forward-cache --disable-breakpad --disable-component-extensions-with-background-pages --disable-component-update --no-default-browser-check --disable-default-apps --disable-dev-shm-usage --disable-edgeupdater --disable-extensions --disable-features=AvoidUnnecessaryBeforeUnloadCheckSync,DestroyProfileOnBrowserClose,HttpsUpgrades,HttpsFirstBalancedModeAutoEnable,LensOverlay,MediaRouter,PaintHolding,ThirdPartyStoragePartitioning,AvoidCorsURLLoaderRestartOnRedirect,TcpPortRandomizationWin,OptimizationHints,NetworkTimeServiceQuerying,AimEnabled,PreconnectToSearch,msForceBrowserSignIn,msEdgeUpdateLaunchServicesPreferredVersion --enable-features=CDPScreenshotNewSurface,SkipListAccountsWithoutGaiaCookies --allow-pre-commit-input --disable-hang-monitor --disable-ipc-flooding-protection --disable-popup-blocking --disable-prompt-on-repost --disable-renderer-backgrounding --disable-updater-scheduler --force-color-profile=srgb --metrics-recording-only --no-first-run --password-store=basic --use-mock-keychain --no-service-autorun --disable-search-engine-choice-screen --unsafely-disable-devtools-self-xss-warnings --enable-unsafe-swiftshader --edge-skip-compat-layer-relaunch --disable-stack-profiler --disable-infobars --disable-sync --do-not-de-elevate --no-sandbox --user-data-dir=C:\Users\SHIEZA~1\AppData\Local\Temp\playwright_chromiumdev_profile-fZbUYB --remote-debugging-pipe --no-startup-window
  - <launched> pid=30764
  - [pid=30764][err] [1123/113132.159:ERROR:chrome\app\main_dll_loader_win.cc:269] Failed to load Chrome DLL from C:\Users\shiezaballa\AppData\Local\ms-playwright\chromium-1255\chrome-win64\chrome.dll: An Application Control policy has blocked this file. (0x11C7)
  - [pid=30764] <gracefully close start>
  - [pid=30764] <kill>
  - [pid=30764] <will force kill>
  - [pid=30764] <process did exit: exitCode=7, signal=null>
  - [pid=30764] starting temporary directories cleanup
  - [pid=30764] finished temporary directories cleanup
  - [pid=30764] <gracefully close end>

```