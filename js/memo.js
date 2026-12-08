"use strict";

// ★ 音声再生用の共通関数 (Plays the sound files)
function playSound(filePath) {
  const audio = new Audio(filePath);
  audio.play().catch(function (err) {
    console.log("Audio play prevented:", err);
  });
}

// ページ本体が読み込まれたタイミングで実行するコード
window.addEventListener(
  "DOMContentLoaded",
  function () {
    // 1.localStorageが使えるか確認
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage(); // localStorageからのデータの取得(しゅとく)とテーブルへ表示(ひょうじ)
      saveLocalStorage(); // 2.localStorageへの保存(ほぞん)
      delLocalStorage(); // 3.localStorageから選択されている行を削除(さくじょ)
      allClearLocalStorage(); // 4.localStorageからすべて削除(さくじょ)
      selectTable(); // 5.データ選択(せんたく)
    }
  },
  false
);

// 2.localStorageへの保存 (ほぞん)
function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      // 値の入力チェック
      if (key == "" || value == "") {
        playSound("sound/error.mp3"); // ★ エラー音
        Swal.fire({
          title: "Memo app",
          html: "Key、Memoはいずれも必須です。",
          type: "error",
          allowOutsideClick: false,
        });
        return;
      } else {
        let w_msg =
          "LocalStorageに\n「" +
          key +
          " " +
          value +
          "」\nを保存 (save) しますか?";
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          //確認(かくにん) ダイアログで「OK」を押されたとき、保存(ほぞん)する
          if (result.value === true) {
            localStorage.setItem(key, value);
            viewStorage();
            playSound("sound/save.mp3"); // ★ 保存音
            let w_msg =
              "LocalStorageに" +
              key +
              " " +
              value +
              "を保存 (ほぞん) しました。";
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

// 3.localStorageから選択されている行を削除(さくじょ)
function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");
      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        let w_msg =
          "LocalStorageから選択されている" +
          w_cnt +
          "件を削除 (delete) しますか?";
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();
            playSound("sound/delete.mp3"); // ★ 削除音
            let w_msg =
              "LocalStorageから" + w_cnt + "件を削除 (delete) しました。";
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

// 4.localStorageからすべて削除(さくじょ)
function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");
  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      let w_msg =
        "LocalStorageのデータをすべて削除 (all clear) します。\nよろしいですか?";
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          localStorage.clear();
          viewStorage();
          playSound("sound/delete.mp3"); // ★ 全削除音
          let w_msg = "LocalStorageのデータをすべて削除 (all clear) しました。";
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}

// 5.データ選択(せんたく)
function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      let w_cnt = selectCheckBox("select");
      if (w_cnt === 1) {
        playSound("sound/select.mp3"); // ★ 選択音
      }
    },
    false
  );
}

// テーブルからデータ選択(せんたく)
function selectCheckBox(mode) {
  let w_cnt = 0;
  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
      }
      w_cnt++;
    }
  }

  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      playSound("sound/error.mp3"); // ★ エラー音
      Swal.fire({
        title: "Memo app",
        html: "1つ選択 (select) してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }

  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      playSound("sound/error.mp3"); // ★ エラー音
      Swal.fire({
        title: "Memo app",
        html: "1つ以上選択 (select) してください。",
        type: "error",
        allowOutsideClick: false,
      });
    }
  }
}

// localStorageからのデータの取得(しゅとく)とテーブルへ表示(ひょうじ)
function viewStorage() {
  const list = document.getElementById("list");
  while (list.rows[0]) list.deleteRow(0);

  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);
    let w_val = localStorage.getItem(w_key);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    td1.innerHTML = "<input name='chkbox1' type='checkbox'>";
    td2.innerHTML = w_key;
    td3.innerHTML = w_val;
    td4.innerHTML = `<span class="trash" title="削除"><img src="img/kokushibo.png" alt="削除"></span>`;

    // アイコンクリック時の個別削除処理
    td4.querySelector(".trash").addEventListener("click", function () {
      let w_msg =
        "LocalStorageから\n「" +
        w_key +
        " " +
        w_val +
        "」\nを削除 (delete) しますか?";
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        showCancelButton: true,
      }).then(function (result) {
        if (result.value === true) {
          localStorage.removeItem(w_key);
          viewStorage();
          playSound("sound/delete.mp3"); // ★ 個別削除音
          let w_msg =
            "LocalStorageから" + w_key + " " + w_val + "を削除 (delete) しました。";
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    });
  }

  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}