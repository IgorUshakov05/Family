import dayjs from "dayjs";

// Расчитать сколько дней осталось до следующего платежа
export async function calculateDayForNextPay(date: Date): Promise<number> {
  const now = dayjs();

  const daysLeft = dayjs(date).diff(now, "day");

  return daysLeft;
}
