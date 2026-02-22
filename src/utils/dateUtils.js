import { format, startOfWeek, addDays, isWeekend, lastDayOfMonth, subDays } from 'date-fns';
import holiday from '@holiday-jp/holiday_jp';

/**
 * 当日の日付を取得
 */
export const getToday = () => {
  return new Date();
};

/**
 * 指定した日が祝日かどうかを判定
 */
export const isHoliday = (date) => {
  return holiday.isHoliday(date);
};

/**
 * 指定した日の「次の平日（営業日）」を取得
 */
export const getNextBusinessDay = (baseDate = new Date()) => {
  let date = addDays(baseDate, 1);
  while (isWeekend(date) || isHoliday(date)) {
    date = addDays(date, 1);
  }
  return date;
};

/**
 * 今週の最終平日（土日・祝日を除く）を取得（日曜開始）
 */
export const getLastBusinessDayOfWeek = (baseDate = new Date()) => {
  const start = startOfWeek(baseDate, { weekStartsOn: 0 }); // 日曜
  let date = addDays(start, 6); // 土曜から戻っていく

  while (isWeekend(date) || isHoliday(date)) {
    date = subDays(date, 1);
  }

  return date;
};

/**
 * 今月の最終平日（土日・祝日を除く）を取得
 */
export const getLastBusinessDayOfMonth = (baseDate = new Date()) => {
  let date = lastDayOfMonth(baseDate);

  while (isWeekend(date) || isHoliday(date)) {
    date = subDays(date, 1);
  }

  return date;
};

/**
 * 期限超過判定 (Today > due_date)
 * 時間は考慮せず日付のみで比較する
 */
export const isOverdue = (dueDate, today = new Date()) => {
  const d = new Date(dueDate);
  d.setHours(0, 0, 0, 0);
  const t = new Date(today);
  t.setHours(0, 0, 0, 0);
  return t > d;
};

/**
 * 日付を YYYY-MM-DD 形式でフォーマット
 */
export const formatToSimpleDate = (date) => {
  return format(date, 'yyyy-MM-dd');
};

/**
 * 表示用の日付フォーマット (M/d)
 */
export const formatDisplayDate = (date) => {
  return format(date, 'M/d');
};
