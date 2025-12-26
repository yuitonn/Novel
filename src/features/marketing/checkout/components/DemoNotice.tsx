export function DemoNotice() {
  return (
    <div className="container mx-auto max-w-5xl px-4 pb-8 md:px-8">
      <div className="mt-8 rounded-2xl border-2 border-yellow-300 bg-yellow-50 p-4 text-center md:rounded-3xl md:p-6">
        <p className="mb-2 text-sm text-yellow-800 md:text-base">
          ⚠️ デモ版のお知らせ
        </p>
        <p className="text-xs text-yellow-700 md:text-sm">
          これはデモ画面です。実際の決済は行われません。テストカード番号: 4242
          4242 4242 4242
        </p>
      </div>
    </div>
  );
}
