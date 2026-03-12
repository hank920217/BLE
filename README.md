# MAHO 藍牙控制器

一個使用 **React + Vite** 建構的 Web 專案，可透過 **Web Bluetooth** 連線控制多台 ESP32 裝置。系統提供「使用者模式」與「管理者模式」，並支援 Progressive Web App（PWA）安裝。專案結構模組化，方便維護與擴充，可部署於 GitHub Pages。

## 功能特色

- 透過 Web Bluetooth API 掃描並連線名為 `maho` 開頭的裝置，支援多裝置同時連線。
- 裝置列表顯示連線、驗證狀態、角色與最後回應時間，可選擇單台或多台裝置進行控制。
- 使用者模式需輸入驗證碼才能操作裝置；管理者模式免驗證即可操控。
- 提供文字訊息發送與三種「閃燈」快捷指令，群發錯誤不會中斷其他裝置。
- 操作紀錄面板記錄連線、驗證與發送事件，可清空或保留最近 100 筆。
- 內建共用 Modal 系統用於提示、確認與輸入驗證碼。
- UI 採響應式設計，適用手機與桌機；管理者頁面另有預留功能區塊。
- 支援 PWA，使用者可在手機或桌面安裝為應用程式並離線開啟基本 UI。

## 安裝依賴

專案使用 [Node.js](https://nodejs.org/) 及 [npm](https://www.npmjs.com/) 進行開發與建置。建議 Node 版本 16 以上。

```bash
git clone <repository-url>
cd project
npm install
```

## 開發模式

啟動開發伺服器以在本地測試專案，Vite 預設會在 `localhost:5173` 提供服務。

```bash
npm run dev
```

開發時修改檔案會自動重新載入。由於 Web Bluetooth 只能在 HTTPS 或 `localhost` 執行，因此開發環境使用 `localhost` 是安全的。

## 建置與產出

要建置生產版請執行：

```bash
npm run build
```

產生的檔案將會輸出至 `dist` 目錄。您可以使用 `npm run preview` 在本地模擬生產環境：

```bash
npm run preview
```

## GitHub Pages 部署

本專案預設 `vite.config.js` 已設定 `base` 為相對路徑，以支援 GitHub Pages 靜態檔案部署。部署步驟如下：

1. 確認您的 GitHub 儲存庫已啟用 GitHub Pages（通常使用 `gh-pages` 分支或 `docs/` 目錄）。
2. 建置專案：

   ```bash
   npm run build
   ```

3. 將 `dist` 目錄內容推送至 `gh-pages` 分支或指定的 pages 來源。例如，可以使用 [gh-pages 套件](https://www.npmjs.com/package/gh-pages) 自動部署：

   ```bash
   npm install --save-dev gh-pages
   npm run build
   npx gh-pages -d dist
   ```

4. 部署完成後，於 GitHub Pages 網址即可訪問應用程式。

由於 GitHub Pages 為純靜態服務，需使用 **HashRouter** 避免重整時出現 404，路由已在 `src/App.jsx` 中設定。

## Web Bluetooth 注意事項

使用 Web Bluetooth 時請注意以下限制：

- 只能在安全的環境下運行（HTTPS 或 `localhost`）。
- 支援度主要在桌面版與 Android 版 Chrome；iOS Safari 不支援 Web Bluetooth。
- 使用者需要手動同意配對裝置，且裝置名稱需以 `maho` 開頭，服務 UUID 為 `000000ff-0000-1000-8000-00805f9b34fb`，特徵 UUID 為 `0000ff01-0000-1000-8000-00805f9b34fb`。
- 瀏覽器配對後仍可能因系統節能策略而中斷連線，可重新連接。

## PWA 說明

本專案提供基本的 PWA 支援：

- `public/manifest.json` 定義了應用程式名稱、圖示、主題色與啟動 URL，瀏覽器會自動提示安裝。
- `public/service-worker.js` 快取靜態資源，當網路斷線時仍可載入基本 UI（無法進行藍牙連線）。
- 在支援的瀏覽器中，您可以從地址列或瀏覽器選單選擇「安裝」將本應用加入桌面或主畫面。

請注意，藍牙連線需硬體支援且必須在線上狀態才能使用；離線模式僅供查看靜態介面。

## 檔案結構

主要檔案與資料夾說明如下：

- `index.html`：應用程式入口 HTML。
- `vite.config.js`：Vite 組態，設定 base 路徑等。
- `public/`：公開資源，包含 PWA 的 manifest 與 service worker。
- `src/main.jsx`：React 入口，掛載 App 並註冊 service worker。
- `src/App.jsx`：設定路由與各種 Context Provider。
- `src/components/`：共用元件（版面、藍牙控制、登入表單、Modal、紀錄等）。
- `src/pages/`：各頁面，包括 User、Admin Login、Admin 與 NotFound。
- `src/context/`：Context 定義，用於管理 Modal、Admin 認證、日誌及藍牙狀態。
- `src/hooks/`：自訂 hooks，例如藍牙邏輯 (`useProvideBluetooth.js`) 與取用 Context 的簡化 hook。
- `src/services/`：封裝 Web Bluetooth、訊息格式化與認證相關服務。
- `src/styles/`：樣式檔，依各功能模組化。
- `src/utils/`：輔助函式，如格式化時間、常數定義等。

## 貢獻與授權

此專案僅作為技術示範使用，歡迎依照需要修改與擴充。若發現任何問題或建議，歡迎提 issue 或發送 pull request。