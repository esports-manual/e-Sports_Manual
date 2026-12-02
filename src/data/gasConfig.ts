// ★単一HTMLファイル内で直接使用する場合は、exportSingleHtml.ts の GAS_WEB_APP_URL 定数、
// またはアプリ内の「GAS連携設定」モーダルからウェブアプリURLを設定してください。
export const DEFAULT_GAS_WEB_APP_URL = '';

export const CLOUD_URL_STORAGE_KEY = 'hs_esports_gas_url_v1';
export const CLOUD_PASSCODE_STORAGE_KEY = 'hs_esports_club_passcode_v1';
export const CLOUD_EDITKEY_STORAGE_KEY = 'hs_esports_edit_key_v1';

export const GAS_CODE_GS = `/**
 * 高校eスポーツ部 活動・運営マニュアル（第6章 マンダラチャート）
 * Googleスプレッドシート クラウド同期用 Google Apps Script (コード.gs)
 *
 * 【セキュリティ方針】
 * - メールアドレス・本名などの個人情報は一切収集しません。
 * - 「学年＋活動名（ニックネーム）」のみを識別名として扱います。
 * - 部員と顧問だけが知る「部内共通パスコード」でアクセスを制御します。
 * - 各部員の「4桁編集キー」が一致した場合のみ上書き更新を許可し、他人のデータ改変を防ぎます。
 */

// ★1. 必ず部内専用のパスコードに変更してからデプロイしてください（英数字推奨）
const CLUB_PASSCODE = "esports2026";

// データを保存するシート名（自動作成されます）
const SHEET_NAME = "部員目標データ";

const HEADERS = [
  "更新日時",
  "活動名",
  "編集キー",
  "メインタイトル",
  "目標期限",
  "中心目標",
  "8マスJSONデータ",
  "達成数",
  "達成率(%)",
  "シートJSON全体"
];

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setValues([HEADERS]);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0f172a");
    headerRange.setFontColor("#ffffff");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 155);
    sheet.setColumnWidth(2, 150);
    sheet.setColumnWidth(3, 95);
    sheet.setColumnWidth(4, 180);
    sheet.setColumnWidth(5, 160);
    sheet.setColumnWidth(6, 220);
    sheet.setColumnWidth(7, 260);
    sheet.setColumnWidth(8, 85);
    sheet.setColumnWidth(9, 95);
    sheet.setColumnWidth(10, 260);
  }

  const maxRows = Math.max(sheet.getMaxRows(), 2);
  sheet.getRange(2, 2, maxRows - 1, 2).setNumberFormat("@");

  return sheet;
}

function createJsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatNow_() {
  return Utilities.formatDate(new Date(), "Asia/Tokyo", "yyyy-MM-dd HH:mm");
}

function doGet(e) {
  try {
    const passcode = (e && e.parameter && e.parameter.passcode)
      ? String(e.parameter.passcode).trim()
      : "";

    if (!passcode || passcode !== CLUB_PASSCODE) {
      return createJsonResponse_({
        ok: false,
        code: "PASSCODE_INVALID",
        error: "部内共通パスコードが一致しません。正しいパスコードを入力してください。"
      });
    }

    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();
    if (lastRow <= 1) {
      return createJsonResponse_({
        ok: true,
        sheets: [],
        syncedAt: formatNow_()
      });
    }

    const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
    const sheets = [];

    for (let i = 0; i < values.length; i++) {
      const row = values[i];
      const updatedAt = row[0] ? String(row[0]) : "";
      const authorName = row[1] ? String(row[1]).trim() : "";
      const mainTitle = row[3] ? String(row[3]) : "";
      const deadline = row[4] ? String(row[4]) : "";
      const centerGoal = row[5] ? String(row[5]) : "";
      const cellsJsonStr = row[6] ? String(row[6]) : "{}";
      const fullJsonStr = row[9] ? String(row[9]) : "";

      if (!authorName) continue;

      let parsedCells = {};
      try {
        parsedCells = JSON.parse(cellsJsonStr);
      } catch (err) {
        parsedCells = {};
      }

      let fullObj = {};
      try {
        if (fullJsonStr) fullObj = JSON.parse(fullJsonStr);
      } catch (err) {
        fullObj = {};
      }

      sheets.push({
        id: fullObj.id || ("cloud-" + authorName),
        authorName: authorName,
        mainTitle: mainTitle,
        deadline: deadline,
        centerGoal: centerGoal,
        pillars: Array.isArray(parsedCells.pillars) ? parsedCells.pillars : (fullObj.pillars || []),
        completedPillars: Array.isArray(parsedCells.completedPillars) ? parsedCells.completedPillars : (fullObj.completedPillars || []),
        actions: parsedCells.actions || fullObj.actions || {},
        updatedAt: updatedAt,
        isSample: false,
        isCloud: true
      });
    }

    sheets.reverse();

    return createJsonResponse_({
      ok: true,
      sheets: sheets,
      syncedAt: formatNow_()
    });
  } catch (err) {
    return createJsonResponse_({
      ok: false,
      code: "SERVER_ERROR",
      error: "一覧データの取得中にエラーが発生しました: " + err.message
    });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse_({
        ok: false,
        code: "BAD_REQUEST",
        error: "送信データが空です。"
      });
    }

    const body = JSON.parse(e.postData.contents);
    const passcode = body.passcode ? String(body.passcode).trim() : "";

    if (!passcode || passcode !== CLUB_PASSCODE) {
      return createJsonResponse_({
        ok: false,
        code: "PASSCODE_INVALID",
        error: "部内共通パスコードが一致しません。保存できませんでした。"
      });
    }

    const authorName = body.authorName ? String(body.authorName).trim() : "";
    const editKey = body.editKey ? String(body.editKey).trim() : "";

    if (!authorName) {
      return createJsonResponse_({
        ok: false,
        code: "MISSING_AUTHOR",
        error: "「学年＋活動名（例：1年_ハル）」を入力してください。"
      });
    }

    if (!/^\\d{4}$/.test(editKey)) {
      return createJsonResponse_({
        ok: false,
        code: "INVALID_EDIT_KEY",
        error: "「4桁編集キー」は半角数字4桁（例：1234）で入力してください。"
      });
    }

    const mainTitle = body.mainTitle ? String(body.mainTitle).trim() : "";
    const deadline = body.deadline ? String(body.deadline).trim() : "";
    const centerGoal = body.centerGoal ? String(body.centerGoal) : "";
    const pillars = Array.isArray(body.pillars) ? body.pillars.slice(0, 8) : [];
    const completedPillars = Array.isArray(body.completedPillars)
      ? body.completedPillars.slice(0, 8).map(Boolean)
      : [false, false, false, false, false, false, false, false];
    const actions = (body.actions && typeof body.actions === "object") ? body.actions : {};

    let completedCount = 0;
    for (let i = 0; i < 8; i++) {
      if (completedPillars[i]) completedCount++;
    }
    const achievementRate = Number(((completedCount / 8) * 100).toFixed(1));

    const cellsJson = JSON.stringify({
      pillars: pillars,
      completedPillars: completedPillars,
      actions: actions
    });

    const fullSnapshot = JSON.stringify({
      id: body.id || ("cloud-" + authorName),
      authorName: authorName,
      mainTitle: mainTitle,
      deadline: deadline,
      centerGoal: centerGoal,
      pillars: pillars,
      completedPillars: completedPillars,
      actions: actions,
      updatedAt: formatNow_()
    });

    const sheet = getOrCreateSheet_();
    const lastRow = sheet.getLastRow();
    let targetRowIndex = -1;

    if (lastRow > 1) {
      const existingNamesAndKeys = sheet.getRange(2, 2, lastRow - 1, 2).getDisplayValues();
      for (let i = 0; i < existingNamesAndKeys.length; i++) {
        const rowAuthor = String(existingNamesAndKeys[i][0] || "").trim();
        if (rowAuthor === authorName) {
          const rowKey = String(existingNamesAndKeys[i][1] || "").trim();
          if (rowKey !== editKey) {
            return createJsonResponse_({
              ok: false,
              code: "EDIT_KEY_MISMATCH",
              error: "「" + authorName + "」は既に登録されており、4桁編集キーが一致しません。他人のデータ上書き防止のため保存を中止しました。"
            });
          }
          targetRowIndex = i + 2;
          break;
        }
      }
    }

    const nowStr = formatNow_();
    const rowValues = [
      nowStr,
      authorName,
      editKey,
      mainTitle,
      deadline,
      centerGoal,
      cellsJson,
      completedCount + "/8",
      achievementRate,
      fullSnapshot
    ];

    if (targetRowIndex > 0) {
      const range = sheet.getRange(targetRowIndex, 1, 1, HEADERS.length);
      sheet.getRange(targetRowIndex, 2, 1, 2).setNumberFormat("@");
      range.setValues([rowValues]);
      return createJsonResponse_({
        ok: true,
        action: "updated",
        updatedAt: nowStr,
        message: "「" + authorName + "」の目標データをクラウドに上書き保存しました。"
      });
    } else {
      const nextRow = lastRow + 1;
      sheet.getRange(nextRow, 2, 1, 2).setNumberFormat("@");
      sheet.getRange(nextRow, 1, 1, HEADERS.length).setValues([rowValues]);
      return createJsonResponse_({
        ok: true,
        action: "created",
        updatedAt: nowStr,
        message: "「" + authorName + "」の目標データをクラウドに新規登録しました。"
      });
    }
  } catch (err) {
    return createJsonResponse_({
      ok: false,
      code: "SERVER_ERROR",
      error: "保存処理中にエラーが発生しました: " + err.message
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (e2) {}
  }
}`;

export const GAS_SETUP_STEPS = [
  {
    step: '1',
    title: 'Googleスプレッドシートを新規作成',
    detail: '顧問または部の共有Googleドライブでスプレッドシートを新規作成し、「eスポーツ部_目標進捗管理」などの名前を付けます（シートの1行目ヘッダーは自動生成されるため空のままOKです）。',
  },
  {
    step: '2',
    title: 'Apps Script エディタを開く',
    detail: 'スプレッドシート上部メニューの「拡張機能」＞「Apps Script」をクリックします。',
  },
  {
    step: '3',
    title: 'コード.gs を貼り付けてパスコードを変更',
    detail: '初期コードをすべて消して「コード.gs」を貼り付け、上部の CLUB_PASSCODE（初期値 "esports2026"）を部員と顧問だけが知る共通パスコードへ書き換えて保存（Ctrl+S）します。',
  },
  {
    step: '4',
    title: 'ウェブアプリとしてデプロイ（アクセス：全員）',
    detail: '右上の「デプロイ」＞「新しいデプロイ」＞種類の選択「ウェブアプリ」を選び、「次のユーザーとして実行：自分」「アクセスできるユーザー：全員」に設定してデプロイ・承認します。',
  },
  {
    step: '5',
    title: '発行されたウェブアプリURLを設定',
    detail: '表示された「ウェブアプリ URL（https://script.google.com/macros/s/.../exec）」をコピーし、単一HTML内の定数 GAS_WEB_APP_URL に貼り付けるか、下の設定欄へ登録して保存します。',
  },
];

export const extractGradeCategory = (authorName: string): '1年' | '2年' | '3年' | 'その他' => {
  const normalized = authorName
    .replace(/[１]/g, '1')
    .replace(/[２]/g, '2')
    .replace(/[３]/g, '3')
    .trim();
  if (/^1年|1年生|1_/.test(normalized) || normalized.includes('1年')) return '1年';
  if (/^2年|2年生|2_/.test(normalized) || normalized.includes('2年')) return '2年';
  if (/^3年|3年生|3_/.test(normalized) || normalized.includes('3年')) return '3年';
  return 'その他';
};
