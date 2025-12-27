# Implementation Plan: Auth Reload Fix

## Overview

`onAuthStateChange`内でのSupabase操作を排除し、リロード時のデータ取得問題を修正する。

## Tasks

- [x] 1. AuthProviderの修正
  - [x] 1.1 onAuthStateChange内のfetchProfile呼び出しをsetTimeoutで遅延実行
    - `setTimeout(() => { fetchProfile(...) }, 0)` でコールバック外に移動
    - _Requirements: 1.1, 1.2_
  - [x] 1.2 プロフィール作成ロジックも同様に遅延実行
    - 新規ユーザーのプロフィール作成もsetTimeout内で実行
    - _Requirements: 1.2, 1.3_

- [x] 2. SWRフックの簡素化
  - [x] 2.1 useProjectsからgetSession/setSession呼び出しを削除
    - シンプルにAPIを呼ぶだけにする
    - _Requirements: 2.1, 2.2_
  - [x] 2.2 useHobbitsからgetSession/setSession呼び出しを削除
    - _Requirements: 2.2_
  - [x] 2.3 useDesignsからgetSession/setSession呼び出しを削除
    - _Requirements: 2.2_
  - [x] 2.4 useNovelsからgetSession/setSession呼び出しを削除
    - _Requirements: 2.2_

- [x] 3. デバッグログの整理
  - [x] 3.1 不要なデバッグログを削除
    - 開発中に追加したconsole.logを削除
    - _Requirements: N/A_

- [x] 4. 動作確認
  - [x] 4.1 リロード時のデータ取得を確認
    - ログイン後にリロードしてデータが表示されることを確認
    - _Requirements: 2.1, 2.2, 2.3_

## Notes

- 根本原因: supabase/auth-js#762 - onAuthStateChange内でのSupabase操作がデッドロックを引き起こす
- 修正方針: setTimeout(fn, 0)でコールバック外に処理を移動
