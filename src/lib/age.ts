export function getAge(birthDate: string, now: Date = new Date()) {
  const [year, month, day] = birthDate.split("-").map(Number);
  const hadBirthday =
    now.getMonth() + 1 > month || (now.getMonth() + 1 === month && now.getDate() >= day);

  return now.getFullYear() - year - (hadBirthday ? 0 : 1);
}

export function pluralYears(count: number) {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) {
    return "год";
  }

  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return "года";
  }

  return "лет";
}

export function formatBirthDate(birthDate: string) {
  const [year, month, day] = birthDate.split("-");
  return `${day}.${month}.${year}`;
}
