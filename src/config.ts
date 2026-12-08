/**
 * レピちゃん集会サイトの設定ファイル。
 *
 * 合言葉（パスワード）はここだけを変えれば OK。
 * ※これは開発中の目隠しであって本物のセキュリティではない。
 *   パスワードはブラウザに届くコードの中に平文で入っているため、
 *   ソースを見れば誰でも分かってしまう。公開するときは外すこと。
 */
export const SITE_PASSWORD = 'repi2026'

/** sessionStorage に「開錠済み」を記録するキー */
export const GATE_SESSION_KEY = 'repi-gate-unlocked'

/** 集会のルール */
export const GATHERING = {
  /** 毎月第2土曜日 */
  weekday: 6, // 0=日 … 6=土
  weekOfMonth: 2,
  startHour: 22,
  endHour: 23,
  timezone: 'Asia/Tokyo',
  place: 'VRChat',
  hashtag: '#Repi3D',
} as const

/** BOOTH — レピ Repi（元のサイトと同じリンク） */
export const BOOTH_URL = 'https://booth.pm/ja/items/9016663'

/**
 * VRChat グループの URL は未確認のため載せない。
 * 識別子（グループ名）だけ表示する。
 */
export const VRCHAT_GROUP_NAME = 'Group REPI.9762'
