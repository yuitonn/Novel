修正点

- インポートの修正

```
// ❌ 推奨されない（階層が深い）
import { Button } from '../../../components/ui/Button';

// ✅ 推奨（一目で場所がわかる）
import { Button } from '@/components/ui/Button';
```

2. Barrel Export（index.ts による集約）
ディレクトリごとに index.ts を作成し、外部から参照したいコンポーネントを再エクスポートします。
メリット: インポート文が簡潔になり、機能の「カプセル化」が実現できます。
tsx
// features/auth/index.ts
export * from './components/LoginForm';
export * from './hooks/useAuth';
export * from './types';

// 利用側
import { LoginForm, useAuth } from '@/features/auth';


3. インポート順序の整理（自動整形）
インポートの並び順を「外部ライブラリ → 内部エイリアス → 相対パス → CSS」の順に統一します。
ツール: eslint-plugin-import や Prettierのプラグイン を導入して自動化します。
tsx
// 1. Reactや外部ライブラリ
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';

// 2. プロジェクト内の絶対パス（@/）
import { BaseLayout } from '@/layouts';
import { Button } from '@/components/ui';

// 3. 同一ディレクトリ内の相対パス
import { LocalComponent } from './LocalComponent';


4. import type の明示
TypeScriptを使用している場合、型のみのインポートには type 修飾子を付けます。
メリット: ビルド時にJavaScriptコードとして出力されないことが保証され、依存関係がクリーンになります。
tsx
import type { User, AuthConfig } from '@/types';




1. 条件分岐の書き方：三項演算子の使い分け
三項演算子は「AかBか」を返す場合には最適ですが、条件が増えると可読性が一気に落ちます。
2択の場合: 三項演算子を使用。
3択以上の場合: if-else または Early Return を検討。
表示・非表示のみ: &&（論理積）を使用。
tsx
// ✅ 良い例：シンプルな2択
const statusBadge = isActive ? <ActiveBadge /> : <InactiveBadge />;

// ❌ 悪い例：ネストした三項演算子（読みにくい）
return isError ? <Error /> : isLoading ? <Loader /> : <Data />;

// ✅ 改善：Early Return（早期リターン）でスッキリさせる
if (isError) return <Error />;
if (isLoading) return <Loader />;
return <Data />;
コードは注意してご使用ください。

2. 「&&」演算子の注意点（数値の0問題）
数値の 0 が画面に表示されてしまうバグを防ぐため、数値の評価には注意が必要です。
tsx
// ❌ 0が表示される可能性がある（items.length が 0 の時）
{items.length && <List items={items} />}

// ✅ 確実な方法：Booleanに変換するか比較演算子を使う
{items.length > 0 && <List items={items} />}
{!!items.length && <List items={items} />}
コードは注意してご使用ください。

3. Props の渡し方：スプレッド構文を控える
{...props} は便利ですが、何のプロパティが渡されているか不明透明になり、意図しない属性がHTMLに渡される原因になります。
tsx
// ❌ 悪い例：中身がブラックボックス
<UserProfile {...userData} />

// ✅ 良い例：必要なものだけ明示的に渡す
<UserProfile 
  name={userData.name} 
  email={userData.email} 
/>
コードは注意してご使用ください。

4. useState の更新は関数型を使う
現在の状態に基づいて更新する場合は、必ず関数型のアップデートを使用します。
tsx
// ❌ 直前の値が反映されないリスクがある
setCount(count + 1);

// ✅ 正解：最新の状態を引数で受け取る
setCount((prev) => prev + 1);
コードは注意してご使用ください。

5. useEffect の依存配列を嘘つかない
ESLintのルール（react-hooks/exhaustive-deps）に従い、使用している変数はすべて依存配列に入れます。もし無限ループが発生するなら、それは設計（依存関係）の見直しサインです。
6. コンポーネント分割の基準
「再利用するかどうか」ではなく、「1つのコンポーネントが肥大化していないか」で分割します。
目安: 1ファイルが 150〜200行 を超えたら、内部のUIパーツを小さなコンポーネントとして切り出す。
配置: その画面でしか使わない子コンポーネントは、共通の components/ に入れず、同じディレクトリ内に置くのがモダンな流儀です。
7. 文字列の連結はテンプレートリテラル
クラス名の動的な切り替えなどは、テンプレートリテラルを使うか、clsx や tailwind-merge を使うのが標準です。
tsx
// ✅ テンプレートリテラル
<div className={`base-style ${isActive ? 'active' : 'inactive'}`} />

// ✅ clsx を使う（より複雑な時）
<div className={clsx('base-style', isActive ? 'active' : 'inactive')} />
コードは注意してご使用ください。

8. 型定義：interface よりも type
Reactチームや多くのモダンプロジェクトでは、拡張性が高く記述が簡潔な type が好まれる傾向にあります。
tsx
type ButtonProps = {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary'; // Union型が使える
};


1. JSXの中を「変数名」で説明する
JSXの中に複雑な条件式や map を直接書くと、何を表示しようとしているのか読み取りにくくなります。変数に切り出すことで、コードがドキュメント化されます。
tsx
// ❌ 何の条件か読み解く必要がある
return (
  <div>
    {(user.age >= 18 && user.hasLicense && !user.isBanned) && <DrivingPanel />}
  </div>
);

// ✅ 変数名で「なぜ表示するか」を説明する
const canDrive = user.age >= 18 && user.hasLicense && !user.isBanned;

return (
  <div>
    {canDrive && <DrivingPanel />}
  </div>
);
コードは注意してご使用ください。

2. リストレンダリングでの key に index を使わない
配列のインデックスを key に使うと、要素の並び替えや削除時に再レンダリングのバグやパフォーマンス低下の原因になります。
原則: IDなどの「不変で一意な値」を使う。
例外: 配列が完全に静的（並び替えや追加が一生起きない）な場合のみ index も許容。
3. イベントハンドラの命名規則
Propとして渡すときは on[Event]、受け取って処理する関数は handle[Event] と命名すると、役割が明確になります。
tsx
// 呼び出し側
<CustomButton onClick={handleClick} />

// コンポーネント側
const CustomButton = ({ onClick }: Props) => {
  const handleClick = () => {
    // 内部ロジック
    onClick();
  };
  return <button onClick={handleClick}>Click</button>;
};
コードは注意してご使用ください。

4. 「巨大なContext」を作らない
useContext は便利ですが、1つの大きなContextに全ての状態（ユーザー情報、設定、カート内容など）を詰め込むと、一部が更新されただけで関係ないコンポーネントまで全て再レンダリングされます。
対策: コンテキストは機能ごとに細かく分けるか、Zustand などの軽量な状態管理ライブラリを使って「必要な分だけセレクト」して使うのが2025年の主流です。
5. Fragment (<>) の適切な使用
不要な <div> でDOM階層を深くするのを避け、<> (Fragment) を活用します。ただし、map の中で使う場合は key が必要なため、短縮記法ではなく import { Fragment } from 'react' を使って <Fragment key={id}> と書く必要があります。
6. 早期リターン（Early Return）の徹底
関数のメインロジックをネスト（if の中）に入れず、例外ケースを先に排除します。
tsx
// ❌ 読みづらい
const Component = ({ data }) => {
  return (
    <div>
      {data ? (
        <ul>{data.map(item => <li key={item.id}>{item.name}</li>)}</ul>
      ) : (
        <p>データがありません</p>
      )}
    </div>
  );
};

// ✅ スッキリする
const Component = ({ data }) => {
  if (!data) return <p>データがありません</p>;

  return (
    <ul>
      {data.map(item => <li key={item.id}>{item.name}</li>)}
    </ul>
  );
};
コードは注意してご使用ください。

7. 外部ライブラリに依存しすぎない「薄いラッパー」
UIコンポーネントライブラリ（MUI, Headless UI等）を直接プロジェクト全体で使い込むと、ライブラリを乗り換える時に詰みます。
対策: src/components/ui/Button.tsx のような自前コンポーネントの中でライブラリを使い、他の画面からはその自前コンポーネントを呼ぶようにします。これにより、ライブラリの変更を一箇所で吸収できます。
8. マジックナンバー・マジック文字列の排除
status === 1 や role === 'admin' のようなコードは避け、定数オブジェクトや as const を使います。
tsx
const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
} as const;

if (role === USER_ROLES.ADMIN) { ... }

1. 「コンポーネントを外に出さない」という選択
全てのコンポーネントを別ファイルにする必要はありません。
ベストプラクティス: そのファイル内でしか使わない小さなパーツは、同じファイル内の下の方に const SubComponent = () => { ... } として定義します。
メリット: ファイルの行き来が減り、コードの可読性が上がります。必要になったタイミングで初めて src/components へ昇格させれば十分です。
2. Propsの分割代入とデフォルト値
引数の部分で分割代入を行い、デフォルト値を設定するのが今の標準です。
tsx
// ✅ 推奨：何を受け取るか一目で分かり、デフォルト値も明確
type Props = {
  title: string;
  size?: 'small' | 'large';
};

const Header = ({ title, size = 'small' }: Props) => {
  return <h1 className={size}>{title}</h1>;
};
コードは注意してご使用ください。

3. 計算コストの高い処理は useMemo ではなく「外」へ
関数がレンダリングのたびに再定義されるのを嫌って useMemo や useCallback を乱用しがちですが、PropsやStateに依存しない関数であれば、コンポーネントの外側に定義するだけで解決します。
tsx
// ✅ コンポーネントの外に置けば、再レンダリングの影響を受けない
const formatData = (data: RawData) => {
  /* 重い処理 */
};

const MyComponent = ({ data }) => {
  const formatted = formatData(data);
  return <div>{formatted}</div>;
};
コードは注意してご使用ください。

4. Array.from({ length: n }) によるスケルトン表示
データ取得中のローディング（スケルトン）を作る際、マジックナンバーでコンポーネントを並べるのではなく、スマートに生成します。
tsx
// ✅ 5個のスケルトンを表示
{Array.from({ length: 5 }).map((_, i) => (
  <SkeletonItem key={i} />
))}
コードは注意してご使用ください。

5. コンポーネントの「責任」を1つに絞る（単一責任原則）
1つのコンポーネントで「データの取得」と「複雑な表示」の両方をやらせないようにします。
Container/Presentationalパターン（現代版）:
UserContainer.tsx: APIを叩いてデータを管理する。
UserView.tsx: 渡されたデータを表示するだけ（見た目）。
こう分けることで、UIの修正時にロジックを壊すリスクが減り、テストも書きやすくなります。
6. カスタムフックから「オブジェクト」ではなく「配列」を返す
もしそのフックが useStateのように1〜2個の変数しか返さない 場合、配列で返すと利用側で自由に名前を付けられます。
tsx
// フック側
const useToggle = () => {
  const [state, setState] = useState(false);
  const toggle = () => setState(prev => !prev);
  return [state, toggle] as const; // as const が必須
};

// 利用側（好きな名前で受け取れる）
const [isModalOpen, toggleModal] = useToggle();
const [isMenuOpen, toggleMenu] = useToggle();
コードは注意してご使用ください。

7. boolean型のPropsの渡し方
true の場合は値を省略するのが慣習です。
tsx
// ❌ 冗長
<Button isPrimary={true} disabled={false} />

// ✅ スッキリ
<Button isPrimary disabled={false} />
コードは注意してご使用ください。

8. useEffect の中でのクリーンアップ
タイマーやイベントリスナーを使う場合は必ずクリーンアップを返します。2025年、React 18/19環境では Strict Mode により、これを忘れるとイベントが二重に登録されるバグが顕著に出ます。
tsx
useEffect(() => {
  const timer = setInterval(() => console.log('tick'), 1000);
  return () => clearInterval(timer); // ✅ これを忘れない
}, []);
コードは注意してご使用ください。

9. フォーム管理は react-hook-form
自前で useState を使って全入力項目を管理するのは、再レンダリングのパフォーマンスとバリデーションの実装コストの面から、現代では非推奨に近いです。特別な理由がない限り React Hook Form を使うのがベストプラクティスです。
これらを取り入れると、コードが「プロっぽく」なり、チーム開発でのレビュー指摘も劇的に減るはずです。
